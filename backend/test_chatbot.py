# -*- coding: utf-8 -*-
import os, sys, django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
django.setup()

from api.chatbot import build_knowledge_base, get_reply
kb = build_knowledge_base()

TESTS = [
    # ── GREETINGS
    ("hi",                          "aria"),
    ("hello",                       "aria"),
    ("hey there",                   "aria"),
    ("good morning",                "aria"),
    ("good evening",                "aria"),
    # ── HUMAN CONVERSATION
    ("how are you",                 "doing great"),
    ("how r u",                     "doing great"),
    ("how is it going",             "doing great"),
    ("you okay",                    "doing great"),
    ("what are you up to",          "doing great"),
    ("what is your name",           "aria"),
    ("who are you",                 "aria"),
    ("your name",                   "aria"),
    ("are you a bot",               "aria"),
    ("are you human",               "not a human"),
    ("am i talking to a bot",       "aria"),
    ("is this ai",                  "aria"),
    ("who am i talking to",         "aria"),
    ("you are awesome",             "glad"),
    ("you're great",                "glad"),
    ("good bot",                    "glad"),
    ("i like you",                  "glad"),
    ("tell me a joke",              "deep learning"),
    ("what is ai",                  "artificial intelligence"),
    ("what is machine learning",    "machine learning"),
    ("what is an llm",              "language model"),
    ("how does ai work",            "artificial intelligence"),
    ("who made you",                "osaid"),
    ("who built you",               "osaid"),
    ("who created you",             "osaid"),
    ("can you help me",             "services"),
    ("i need help",                 "services"),
    ("what can you do",             "services"),
    ("are you there",               "ready"),
    ("is anyone there",             "ready"),
    ("nice to meet you",            "nice to meet you too"),
    # ── GOODBYE
    ("bye",                         "goodbye"),
    ("goodbye",                     "goodbye"),
    ("see you later",               "goodbye"),
    ("take care",                   "goodbye"),
    # ── THANKS
    ("thank you",                   "welcome"),
    ("thanks",                      "welcome"),
    ("cheers",                      "welcome"),
    # ── ABOUT COMPANY
    ("about ai solutions",          "osaid"),
    ("what do you do",              "specialist"),
    ("company history",             "osaid"),
    # ── INQUIRY
    ("how do I submit an inquiry",  "contact"),
    ("enquiries",                   "contact"),
    ("how can i sent enquiries",    "contact"),
    ("send an enquiry",             "contact"),
    ("inquiry form",                "contact"),
    # ── CONTACT
    ("contact details",             "email"),
    ("phone number",                "phone"),
    ("get in touch",                "email"),
    ("how to reach you",            "email"),
    ("hire you",                    "contact"),
    # ── LOCATION
    ("where are you located",       "sunderland"),
    ("are you in the UK",           "sunderland"),
    ("do you operate globally",     "global"),
    # ── PRICING
    ("how much does it cost",       "pricing"),
    ("get a quote",                 "quote"),
    ("affordable options",          "startup"),
    ("your fees",                   "pricing"),
    # ── TESTIMONIALS
    ("what do clients say",         "clients"),
    ("client feedback",             "clients"),
    ("show me testimonials",        "testimonial"),
    ("are your clients happy",      "clients"),
    # ── SERVICES
    ("what services do you offer",  "core services"),
    ("what can you help me with",   "services"),
    ("can you build a chatbot",     "chatbot"),
    ("AI security compliance",      "compliant"),
    ("AI strategy consulting",      "consultant"),
    ("machine learning services",   "model"),
    ("data engineering",            "pipeline"),
    ("web development",             "web"),
    ("I need a website",            "web"),
    ("automation",                  "automat"),
    ("predictive analytics",        "model"),
    # ── PORTFOLIO
    ("show me your portfolio",      "projects"),
    ("tell me about IntelliChat",   "intellichat"),
    ("NeuralDocs",                  "neuraldocs"),
    ("SmartGrid project",           "smartgrid"),
    ("InsightPulse",                "insightpulse"),
    ("document intelligence",       "neuraldocs"),
    # ── EVENTS
    ("any upcoming events",         "upcoming"),
    ("do you have workshops",       "workshop"),
    ("do you offer training",       "event"),
    ("hackathon",                   "hackathon"),
    # ── BLOG
    ("show me blog articles",       "articles"),
    ("latest news",                 "articles"),
    # ── TECHNOLOGY
    ("what is your tech stack",     "python"),
    ("do you use React",            "react"),
    ("do you use AWS",              "aws"),
    ("what database do you use",    "postgresql"),
    # ── GALLERY
    ("show me your gallery",        "gallery"),
    ("event photos",                "gallery"),
    # ── FALLBACK
    ("what is the weather",         "ai solutions"),
    ("do you sell pizza",           "ai solutions"),
]

passed = failed = 0
failures = []

for question, expect in TESTS:
    reply = get_reply(question, kb)
    ok = expect.lower() in reply.lower()
    if ok:
        passed += 1
    else:
        failed += 1
        safe = reply[:100].encode('ascii','replace').decode('ascii')
        failures.append(f"  Q: {question!r}\n    expect: {expect!r}\n    got: {safe!r}")

print(f"\nRESULTS: {passed} passed, {failed} failed / {len(TESTS)} total\n")
if failures:
    print("FAILURES:")
    for f in failures:
        print(f)
else:
    print("ALL TESTS PASS!")
