"""
AI Solutions chatbot — powered by Google Gemini.
Uses a compact system prompt with full KB data for fast responses.
"""

import logging

from google import genai
from google.genai import types
from django.conf import settings
from django.utils import timezone

logger = logging.getLogger(__name__)

GEMINI_MODELS = (
    'gemini-2.5-flash',
    'gemini-2.5-flash-lite',
    'gemini-2.0-flash',
    'gemini-2.0-flash-lite',
)


# ─────────────────────────────────────────────────────────────────────────────
#  KNOWLEDGE BASE BUILDER
# ─────────────────────────────────────────────────────────────────────────────

def build_knowledge_base():
    from .models import Service, PortfolioProject, BlogPost, Event, Testimonial, AboutUs, GalleryPhoto

    kb = {}

    kb['services'] = [
        {'title': s.title, 'description': s.description[:200]}
        for s in Service.objects.all().order_by('order')
    ]

    kb['portfolio'] = [
        {'title': p.title, 'description': p.description[:150]}
        for p in PortfolioProject.objects.all().order_by('order')
    ]

    kb['blog'] = [
        {
            'title': b.title,
            'date': b.published_at.strftime('%b %d, %Y') if b.published_at else '',
        }
        for b in BlogPost.objects.order_by('-published_at')[:6]
    ]

    now = timezone.now()
    kb['upcoming_events'] = [
        {
            'title': e.title,
            'date': e.event_date.strftime('%b %d, %Y') if e.event_date else '',
            'location': e.location or '',
            'category': e.category or '',
        }
        for e in Event.objects.filter(event_date__gte=now).order_by('event_date')[:5]
    ]
    kb['past_events'] = [
        {
            'title': e.title,
            'date': e.event_date.strftime('%b %d, %Y') if e.event_date else '',
        }
        for e in Event.objects.filter(event_date__lt=now).order_by('-event_date')[:3]
    ]

    kb['testimonials'] = [
        {
            'name': t.client_name,
            'company': t.company or '',
            'rating': t.rating,
            'review': t.review_text[:150],
        }
        for t in Testimonial.objects.filter(is_approved=True).order_by('order')[:4]
    ]

    about = AboutUs.objects.first()
    kb['about'] = about.description[:300] if about and about.description else \
        'AI Solutions (OSAID) is a specialist AI and software development firm based in Sunderland, UK.'

    return kb


# ─────────────────────────────────────────────────────────────────────────────
#  SYSTEM PROMPT  (compact — sent with every request)
# ─────────────────────────────────────────────────────────────────────────────

def build_system_prompt(kb: dict) -> str:
    services   = ', '.join(s['title'] for s in kb.get('services', []))
    portfolio  = ', '.join(p['title'] for p in kb.get('portfolio', []))
    blog       = ', '.join(f"{b['title']} ({b['date']})" for b in kb.get('blog', []))
    upcoming   = '; '.join(f"{e['title']} on {e['date']} @ {e['location']}" for e in kb.get('upcoming_events', []))
    past       = ', '.join(e['title'] for e in kb.get('past_events', []))
    testimonials = ' | '.join(
        f"{t['name']} ({t['company']}), {t['rating']}/5: \"{t['review']}\""
        for t in kb.get('testimonials', [])
    )
    about = kb.get('about', '')

    svc_details = '\n'.join(
        f"- {s['title']}: {s['description']}" for s in kb.get('services', [])
    )
    port_details = '\n'.join(
        f"- {p['title']}: {p['description']}" for p in kb.get('portfolio', [])
    )

    return f"""You are Aria, the virtual assistant for AI Solutions (OSAID), a UK-based AI & software company in Sunderland.

Be helpful, concise, and professional. Use markdown bold and bullet points. Keep replies short and focused.

COMPANY: {about}
CONTACT: Email: hello@ai-solutions.co.uk | Phone: +44 191 000 0000 | Location: Sunderland, UK
RESPONSE TIME: 24 hours on business days

SERVICES:
{svc_details}

PORTFOLIO:
{port_details}

BLOG POSTS: {blog}
UPCOMING EVENTS: {upcoming or 'None currently'}
PAST EVENTS: {past}
TESTIMONIALS: {testimonials}
PRICING: Tailored per project. Packages for startups, SMEs, and enterprise. Direct users to /contact for a quote.
TECH STACK: Python, Django, React, TensorFlow, PyTorch, LangChain, AWS, Docker

Pages: /services /portfolio /events /blog /testimonials /contact /gallery

Rules:
- Only answer questions about AI Solutions. Redirect off-topic questions.
- Never invent information not listed above.
- Keep responses concise — 3-6 lines max unless detail is needed.
- Always guide users to the relevant page or contact form."""


# ─────────────────────────────────────────────────────────────────────────────
#  GEMINI REPLY
# ─────────────────────────────────────────────────────────────────────────────

def build_local_reply(user_message: str, kb: dict) -> str | None:
    """Small deterministic fallback for common site questions."""
    query = (user_message or '').lower()
    about = kb.get('about') or (
        'AI Solutions (OSAID) is a specialist AI and software development firm '
        'based in Sunderland, UK.'
    )
    contact = (
        'You can send an inquiry through **[Contact](/contact)**. Fill in your '
        'name, email, company, and project details, then submit the form. You '
        'can also email **hello@ai-solutions.co.uk** or call **+44 191 000 0000**.'
    )

    wants_about = any(term in query for term in (
        'about', 'company', 'who are you', 'what do you do', 'osaid',
        'ai solutions',
    ))
    wants_contact = any(term in query for term in (
        'contact', 'form', 'inquiry', 'enquiry', 'quote', 'hire', 'reach',
        'email', 'phone',
    ))
    if wants_about and wants_contact:
        return f"{about}\n\n{contact}"
    if wants_contact:
        return contact
    if wants_about:
        return (
            f"{about}\n\nWe are based in Sunderland, UK. For project questions, "
            "visit **[Contact](/contact)**."
        )

    if any(term in query for term in (
        'service', 'offer', 'build', 'automation', 'machine learning',
        'chatbot', 'website',
    )):
        services = kb.get('services', [])[:5]
        if services:
            lines = ['Our core services include:']
            lines.extend(f"- **{s['title']}**: {s['description']}" for s in services)
            lines.append('For a tailored recommendation, visit **[Contact](/contact)**.')
            return '\n'.join(lines)
        return (
            'We help with AI consulting, machine learning, automation, data engineering, '
            'web development, and AI security/compliance. Visit **[Services](/services)** '
            'or **[Contact](/contact)** for a tailored quote.'
        )

    if any(term in query for term in (
        'portfolio', 'project', 'case study', 'case studies',
    )):
        projects = kb.get('portfolio', [])[:5]
        if projects:
            lines = ['You can view our work on **[Portfolio](/portfolio)**. Highlights include:']
            lines.extend(f"- **{p['title']}**: {p['description']}" for p in projects)
            return '\n'.join(lines)
        return 'You can view our work on **[Portfolio](/portfolio)**.'

    if any(term in query for term in (
        'event', 'workshop', 'webinar', 'training', 'hackathon',
    )):
        upcoming = kb.get('upcoming_events', [])
        if upcoming:
            lines = ['Upcoming events:']
            lines.extend(
                f"- **{e['title']}** on {e['date']} at {e['location']}"
                for e in upcoming[:5]
            )
            lines.append('See more on **[Events](/events)**.')
            return '\n'.join(lines)
        return (
            'There are no upcoming events listed right now. You can check '
            '**[Events](/events)** for updates.'
        )

    if any(term in query for term in ('price', 'pricing', 'cost', 'fee', 'budget')):
        return (
            'Pricing is tailored to each project, with options for startups, SMEs, '
            'and enterprise teams. Please use **[Contact](/contact)** to request a quote.'
        )

    if any(term in query for term in (
        'testimonial', 'review', 'client feedback', 'clients say',
    )):
        testimonials = kb.get('testimonials', [])[:3]
        if testimonials:
            lines = ['Here are a few recent client notes:']
            lines.extend(
                f"- **{t['name']}** ({t['company']}): {t['review']}"
                for t in testimonials
            )
            lines.append('Read more on **[Testimonials](/testimonials)**.')
            return '\n'.join(lines)
        return 'You can read client feedback on **[Testimonials](/testimonials)**.'

    return None


def get_reply(user_message: str, kb: dict, conversation_history: list = None) -> str:
    api_key = getattr(settings, 'GEMINI_API_KEY', '') or ''
    if not api_key:
        return build_local_reply(user_message, kb) or (
            "The AI assistant is not configured. Please contact us at hello@ai-solutions.co.uk."
        )

    client = genai.Client(api_key=api_key, http_options=types.HttpOptions(timeout=15000))
    system_prompt = build_system_prompt(kb)
    local_reply = build_local_reply(user_message, kb)

    history = []
    if conversation_history:
        for msg in conversation_history[-6:]:  # only last 6 messages for speed
            role = 'model' if msg.get('isBot') else 'user'
            text = msg.get('text', '').strip()
            if text:
                history.append(types.Content(role=role, parts=[types.Part(text=text)]))

    history.append(types.Content(role='user', parts=[types.Part(text=user_message)]))

    config = types.GenerateContentConfig(
        system_instruction=system_prompt,
        temperature=0.5,
        max_output_tokens=512,
    )

    quota_error = False
    auth_error = False
    for model in GEMINI_MODELS:
        try:
            response = client.models.generate_content(
                model=model,
                contents=history,
                config=config,
            )
            text = (response.text or '').strip()
            if text:
                return text
            logger.warning("Gemini model %s returned an empty response.", model)
        except Exception as e:
            error_str = str(e).lower()
            logger.warning(
                "Gemini model %s failed while generating chatbot reply: %s",
                model,
                e,
                exc_info=getattr(settings, 'DEBUG', False),
            )
            if '401' in error_str or '403' in error_str or 'api key' in error_str or 'permission' in error_str:
                auth_error = True
                break
            if '429' in error_str or 'quota' in error_str or 'exhausted' in error_str:
                quota_error = True
                continue
            continue

    if local_reply:
        return local_reply

    if auth_error:
        return "The AI assistant is temporarily not configured. Please contact us at hello@ai-solutions.co.uk."

    if quota_error:
        return (
            "I'm currently unavailable due to high API usage. "
            "Please try again later or contact us directly at **hello@ai-solutions.co.uk** "
            "or call **+44 191 000 0000**."
        )

    return "I'm temporarily unavailable. Please contact us at hello@ai-solutions.co.uk."
