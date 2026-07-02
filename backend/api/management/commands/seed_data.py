"""
Management command to seed the database with rich demo data.
Images are downloaded from Pexels and saved to the media directory.
Usage: python manage.py seed_data
"""
import os
import io
import urllib.request
from datetime import datetime, timedelta, timezone
from django.core.management.base import BaseCommand
from django.core.files.base import ContentFile
from api.models import (
    Service, PortfolioProject, BlogPost, Event,
    Testimonial, AboutUs, GalleryPhoto
)

PEXELS_KEY = "8x3FnHdxEIlyn4RqhWwcAkwtQ1MrxVmcJPeOmlAapIf2keL3WSJ0Fyuk"


def fetch_image(url, filename):
    """Download an image from a URL and return a ContentFile."""
    try:
        req = urllib.request.Request(url, headers={
            "Authorization": PEXELS_KEY,
            "User-Agent": "Mozilla/5.0"
        })
        with urllib.request.urlopen(req, timeout=15) as resp:
            data = resp.read()
        ext = "jpg" if "jpeg" in url or "jpg" in url else "png"
        return ContentFile(data, name=f"{filename}.{ext}")
    except Exception as e:
        print(f"  [warn] Could not download {url}: {e}")
        return None


class Command(BaseCommand):
    help = "Seed database with demo content using Pexels images"

    def handle(self, *args, **kwargs):
        self.stdout.write(self.style.MIGRATE_HEADING("Seeding database..."))
        self.seed_about()
        self.seed_services()
        self.seed_portfolio()
        self.seed_blog()
        self.seed_events()
        self.seed_testimonials()
        self.seed_gallery()
        self.stdout.write(self.style.SUCCESS("\nâœ“ All data seeded successfully!"))

    # â”€â”€ About â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    def seed_about(self):
        self.stdout.write("  â†’ About Us...")
        if AboutUs.objects.exists():
            self.stdout.write("    already exists, skipping.")
            return
        about = AboutUs(
            title="About OSAID AI-Solutions",
            description=(
                "OSAID AI-Solutions is a specialist technology company dedicated to making artificial "
                "intelligence accessible and impactful for businesses of every size. Founded in Sunderland, "
                "United Kingdom, we operate globally with one belief: great technology must create real human value.\n\n"
                "Our team combines deep expertise in machine learning, software engineering, and business strategy "
                "to deliver solutions that don't just work â€” they transform. From rapid AI prototyping to "
                "enterprise-scale automation, we are your trusted partner for the intelligent future."
            ),
        )
        img = fetch_image(
            "https://images.pexels.com/photos/7984727/pexels-photo-7984727.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
            "about_hero"
        )
        if img:
            about.hero_image.save(img.name, img, save=False)
        about.save()
        self.stdout.write(self.style.SUCCESS("    âœ“ About Us created"))

    # â”€â”€ Services â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    def seed_services(self):
        self.stdout.write("  â†’ Services...")
        if Service.objects.exists():
            self.stdout.write("    already exists, skipping.")
            return

        services = [
            {
                "title": "AI Automation",
                "description": (
                    "Deploy intelligent agents that handle complex workflows, eliminate repetitive tasks, "
                    "and operate around the clock without interruption.\n\n"
                    "Our automation solutions integrate seamlessly into your existing systems, learning from "
                    "your data to make smarter decisions over time. From document processing to customer "
                    "support automation, we build agents that scale with your business.\n\n"
                    "Key capabilities: process orchestration, intelligent decision trees, RPA integration, "
                    "natural language understanding, and real-time monitoring dashboards."
                ),
                "icon_name": "Bot",
                "order": 1,
                "img_url": "https://images.pexels.com/photos/32778341/pexels-photo-32778341.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "service_automation",
            },
            {
                "title": "Web Development",
                "description": (
                    "Modern, performant web applications built with cutting-edge stacks â€” designed for scale, "
                    "security, and exceptional user experience.\n\n"
                    "We specialise in React and Next.js frontends paired with Django or Node.js backends, "
                    "deployed on cloud infrastructure that grows with your traffic. Every product we build "
                    "is responsive, accessible, and optimised for performance.\n\n"
                    "Our stack: React, Next.js, TypeScript, Django REST, PostgreSQL, Redis, AWS/GCP, CI/CD pipelines."
                ),
                "icon_name": "Code2",
                "order": 2,
                "img_url": "https://images.pexels.com/photos/256502/pexels-photo-256502.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "service_webdev",
            },
            {
                "title": "Machine Learning & AI",
                "description": (
                    "From custom model training to production-ready ML pipelines, we turn your data into "
                    "competitive intelligence.\n\n"
                    "Whether you need a recommendation engine, predictive analytics system, computer vision "
                    "solution, or a fine-tuned large language model, our ML engineers bring academic rigour "
                    "and production experience to every engagement.\n\n"
                    "Expertise areas: deep learning, NLP, computer vision, time-series forecasting, "
                    "reinforcement learning, and model serving at scale."
                ),
                "icon_name": "Cpu",
                "order": 3,
                "img_url": "https://images.pexels.com/photos/17483874/pexels-photo-17483874.png?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "service_ml",
            },
            {
                "title": "Data Engineering",
                "description": (
                    "Transform raw, siloed data into reliable, structured pipelines that power your AI models "
                    "and business intelligence dashboards.\n\n"
                    "We design end-to-end data architectures â€” from ingestion and transformation to storage "
                    "and visualisation. Our data engineers ensure your data is clean, consistent, and ready "
                    "for analysis at any scale.\n\n"
                    "Technologies: Apache Spark, dbt, Airflow, Snowflake, BigQuery, Kafka, and more."
                ),
                "icon_name": "Database",
                "order": 4,
                "img_url": "https://images.pexels.com/photos/97080/pexels-photo-97080.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "service_data",
            },
            {
                "title": "AI Strategy Consulting",
                "description": (
                    "Not sure where AI fits in your business? Our consultants help you identify the highest-value "
                    "AI opportunities and build a clear, actionable roadmap.\n\n"
                    "We conduct AI readiness assessments, evaluate your data maturity, benchmark against "
                    "competitors, and design implementation plans that align technology with business outcomes.\n\n"
                    "Deliverables: AI opportunity matrix, technical roadmap, ROI projections, vendor evaluation, "
                    "and team upskilling plans."
                ),
                "icon_name": "LineChart",
                "order": 5,
                "img_url": "https://images.pexels.com/photos/30945515/pexels-photo-30945515.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "service_consulting",
            },
            {
                "title": "AI Security & Compliance",
                "description": (
                    "Ensure your AI systems are robust, explainable, and compliant with emerging regulations "
                    "and ethical standards before they reach production.\n\n"
                    "We audit models for bias, assess security vulnerabilities in AI pipelines, and help you "
                    "navigate the EU AI Act, GDPR, and sector-specific compliance requirements.\n\n"
                    "Services: model auditing, adversarial testing, explainability reports, bias detection, "
                    "privacy-preserving ML, and compliance documentation."
                ),
                "icon_name": "Shield",
                "order": 6,
                "img_url": "https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "service_security",
            },
        ]

        for s in services:
            svc = Service(
                title=s["title"],
                description=s["description"],
                icon_name=s["icon_name"],
                order=s["order"],
            )
            img = fetch_image(s["img_url"], s["img_name"])
            if img:
                svc.image.save(img.name, img, save=False)
            svc.save()
            self.stdout.write(f"    âœ“ {s['title']}")

    # â”€â”€ Portfolio â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    def seed_portfolio(self):
        self.stdout.write("  â†’ Portfolio...")
        if PortfolioProject.objects.exists():
            self.stdout.write("    already exists, skipping.")
            return

        projects = [
            {
                "title": "IntelliChat â€” Enterprise AI Chatbot",
                "description": (
                    "A production-grade conversational AI platform built for a leading UK retail chain. "
                    "The system handles over 50,000 customer interactions daily, resolving 78% of queries "
                    "without human escalation.\n\n"
                    "Built with a fine-tuned LLM on proprietary product data, integrated with the client's "
                    "CRM and inventory systems. Features include multi-language support, sentiment analysis, "
                    "and a real-time analytics dashboard for support managers.\n\n"
                    "Tech: Python, FastAPI, OpenAI fine-tuning, React, PostgreSQL, Redis, AWS ECS."
                ),
                "img_url": "https://images.pexels.com/photos/16027824/pexels-photo-16027824.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "portfolio_chatbot",
                "order": 1,
            },
            {
                "title": "NeuralDocs â€” LLM Document Intelligence",
                "description": (
                    "An AI-powered document processing platform for a global law firm, reducing contract "
                    "review time by 85%. The system extracts key clauses, flags risks, and generates "
                    "plain-English summaries of complex legal documents.\n\n"
                    "Trained on 500,000+ legal documents with expert-labelled annotations. Integrates "
                    "with Microsoft 365 and the client's document management system.\n\n"
                    "Tech: Python, Hugging Face Transformers, Django, React, Azure OpenAI, CosmosDB."
                ),
                "img_url": "https://images.pexels.com/photos/18069695/pexels-photo-18069695.png?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "portfolio_llm",
                "order": 2,
            },
            {
                "title": "FlowBoard â€” SaaS Project Management",
                "description": (
                    "A modern project management SaaS built from the ground up for a tech startup. "
                    "Features real-time collaboration, AI-powered task prioritisation, and predictive "
                    "sprint planning based on historical velocity data.\n\n"
                    "Scaled to 12,000 active users within 6 months of launch. Built with performance "
                    "as a first-class concern â€” sub-100ms API responses under load.\n\n"
                    "Tech: Next.js, TypeScript, Django REST, WebSockets, PostgreSQL, Elasticsearch, k8s."
                ),
                "img_url": "https://images.pexels.com/photos/16023919/pexels-photo-16023919.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "portfolio_webapp",
                "order": 3,
            },
            {
                "title": "SmartGrid â€” IoT Energy Management",
                "description": (
                    "An IoT platform for a UK energy company that monitors and optimises energy consumption "
                    "across 3,000 commercial buildings. ML models predict demand spikes and automatically "
                    "adjust systems to reduce waste and cost.\n\n"
                    "Achieved 23% average energy reduction across the client's portfolio. Real-time "
                    "telemetry from 150,000+ sensors processed through a stream processing pipeline.\n\n"
                    "Tech: Python, Kafka, InfluxDB, Grafana, TensorFlow, React Native, AWS IoT Core."
                ),
                "img_url": "https://images.pexels.com/photos/19089175/pexels-photo-19089175.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "portfolio_iot",
                "order": 4,
            },
            {
                "title": "InsightPulse â€” Real-Time Analytics Platform",
                "description": (
                    "A business intelligence platform for a multinational FMCG company, consolidating "
                    "data from 15+ sources into a single source of truth. Executives now make decisions "
                    "with live data instead of week-old reports.\n\n"
                    "Custom visualisations, automated anomaly alerts, and AI-generated narrative summaries "
                    "of key metrics. Reduced reporting cycle from 5 days to real-time.\n\n"
                    "Tech: dbt, Snowflake, Airflow, Metabase, Python, Django, React, Chart.js."
                ),
                "img_url": "https://images.pexels.com/photos/97080/pexels-photo-97080.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "portfolio_analytics",
                "order": 5,
            },
        ]

        for p in projects:
            proj = PortfolioProject(
                title=p["title"],
                description=p["description"],
                order=p["order"],
            )
            img = fetch_image(p["img_url"], p["img_name"])
            if img:
                proj.image.save(img.name, img, save=False)
            proj.save()
            self.stdout.write(f"    âœ“ {p['title']}")

    # â”€â”€ Blog â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    def seed_blog(self):
        self.stdout.write("  â†’ Blog...")
        if BlogPost.objects.exists():
            self.stdout.write("    already exists, skipping.")
            return

        now = datetime.now(timezone.utc)
        posts = [
            {
                "title": "The Future of Enterprise AI: From Pilot to Production",
                "content": (
                    "Most enterprise AI projects fail not because of bad models, but because of poor "
                    "production strategy. In this article, we explore the five critical steps that separate "
                    "successful AI deployments from expensive experiments that never leave the lab.\n\n"
                    "The first challenge is data readiness. Companies often underestimate the time required "
                    "to clean, label, and structure their data. A model is only as good as the data it "
                    "trains on â€” and in enterprise environments, data is often siloed, inconsistent, and "
                    "undocumented.\n\n"
                    "The second challenge is infrastructure. Running a proof-of-concept on a laptop is "
                    "very different from serving predictions to millions of users. We discuss architecture "
                    "patterns for scalable model serving, including batch inference, real-time APIs, and "
                    "edge deployment.\n\n"
                    "Finally, we cover the often-overlooked human side of AI adoption: change management, "
                    "user trust, and building feedback loops that allow models to improve over time."
                ),
                "img_url": "https://images.pexels.com/photos/8728285/pexels-photo-8728285.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "blog_ai_future",
                "days_ago": 2,
            },
            {
                "title": "Large Language Models: A Practical Guide for Business Leaders",
                "content": (
                    "ChatGPT changed the world's perception of AI overnight. But for business leaders "
                    "trying to cut through the hype, the key question is simple: where can LLMs create "
                    "real, measurable value in my organisation?\n\n"
                    "This guide covers the four highest-ROI applications of LLMs in enterprise settings: "
                    "internal knowledge management, customer support automation, content generation at scale, "
                    "and document intelligence.\n\n"
                    "We also address the practical concerns that keep CIOs up at night â€” data privacy, "
                    "hallucination risks, compliance, and vendor lock-in. Understanding these trade-offs "
                    "is essential for making informed build-vs-buy decisions.\n\n"
                    "The article closes with a framework for evaluating LLM vendors and a checklist for "
                    "running a low-risk pilot before committing to a full deployment."
                ),
                "img_url": "https://images.pexels.com/photos/18069695/pexels-photo-18069695.png?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "blog_llm",
                "days_ago": 9,
            },
            {
                "title": "Automating Business Processes with AI: Where to Start",
                "content": (
                    "Not all business processes are equal candidates for AI automation. The best starting "
                    "points share three characteristics: they are high-volume, rule-based, and prone to "
                    "human error. In this post, we walk through how to identify and prioritise automation "
                    "opportunities in your organisation.\n\n"
                    "We introduce the Automation Opportunity Matrix â€” a simple 2x2 framework that plots "
                    "tasks by complexity and volume to quickly identify quick wins versus longer-term "
                    "strategic automations.\n\n"
                    "Case studies covered include invoice processing (90% cost reduction), employee "
                    "onboarding automation (from 3 days to 4 hours), and automated compliance reporting "
                    "(from weekly to real-time). Each case study includes implementation timeline, "
                    "technology stack, and lessons learned."
                ),
                "img_url": "https://images.pexels.com/photos/4384781/pexels-photo-4384781.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "blog_automation",
                "days_ago": 16,
            },
            {
                "title": "Building AI-Ready Data Infrastructure in 2025",
                "content": (
                    "You can't build great AI on top of poor data. Yet most organisations trying to adopt "
                    "machine learning discover that their biggest bottleneck isn't algorithms â€” it's data "
                    "infrastructure. This post is a practical guide to building the data foundations that "
                    "modern AI requires.\n\n"
                    "We cover the modern data stack: how tools like dbt, Snowflake, and Airflow work "
                    "together to create reliable, testable data pipelines. We explain why data quality "
                    "monitoring matters more than most teams realise, and how to implement it without "
                    "massive overhead.\n\n"
                    "The article also addresses real-time versus batch processing trade-offs, data "
                    "governance for AI use cases, and how to build a feature store that makes your ML "
                    "team significantly more productive."
                ),
                "img_url": "https://images.pexels.com/photos/29614944/pexels-photo-29614944.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "blog_data_infra",
                "days_ago": 23,
            },
            {
                "title": "The EU AI Act: What Your Business Needs to Know",
                "content": (
                    "The EU AI Act is the world's first comprehensive AI regulation â€” and it will affect "
                    "any company that develops or deploys AI systems affecting EU citizens. With fines of "
                    "up to â‚¬30 million or 6% of global turnover, the stakes are high.\n\n"
                    "This article breaks down the risk-based classification system at the heart of the Act: "
                    "prohibited AI practices, high-risk systems requiring conformity assessments, and "
                    "limited/minimal risk systems. We explain which category your AI applications likely "
                    "fall into and what compliance obligations that creates.\n\n"
                    "We also cover the practical steps businesses should take now: conducting an AI "
                    "inventory, appointing an AI compliance officer, establishing human oversight "
                    "mechanisms, and preparing technical documentation. The Act comes into full effect "
                    "in 2026 â€” the time to prepare is now."
                ),
                "img_url": "https://images.pexels.com/photos/8728285/pexels-photo-8728285.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "blog_ai_act",
                "days_ago": 30,
            },
        ]

        for p in posts:
            post = BlogPost(
                title=p["title"],
                content=p["content"],
                published_at=now - timedelta(days=p["days_ago"]),
            )
            img = fetch_image(p["img_url"], p["img_name"])
            if img:
                post.cover_image.save(img.name, img, save=False)
            post.save()
            self.stdout.write(f"    âœ“ {p['title'][:55]}...")

    # â”€â”€ Events â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    def seed_events(self):
        self.stdout.write("  â†’ Events...")
        if Event.objects.exists():
            self.stdout.write("    already exists, skipping.")
            return

        now = datetime.now(timezone.utc)
        events = [
            {
                "title": "OSAID AI Summit 2027",
                "description": (
                    "The flagship annual conference bringing together AI researchers, engineers, and business "
                    "leaders to explore the state of the art in artificial intelligence.\n\n"
                    "This year's summit features keynote presentations from leading AI labs, panel discussions "
                    "on responsible AI deployment, hands-on workshops, and a startup showcase. Topics include "
                    "generative AI in enterprise, AI governance, multimodal models, and the future of work.\n\n"
                    "Networking sessions, exhibition floor with 50+ technology vendors, and a gala dinner "
                    "on the final evening. CPD accreditation available for qualified professionals."
                ),
                "location": "ExCeL London, Royal Docks, London E16 1XL",
                "category": "Conference",
                "attendees": "500+",
                "img_url": "https://images.pexels.com/photos/34506066/pexels-photo-34506066.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "event_summit",
                "days_from_now": 45,
            },
            {
                "title": "Full-Stack AI Development Workshop",
                "description": (
                    "An intensive two-day hands-on workshop for developers who want to build and deploy "
                    "AI-powered applications from scratch.\n\n"
                    "Participants will build a complete AI application â€” from data pipeline to trained model "
                    "to production API â€” using modern tools including Python, FastAPI, React, and cloud "
                    "deployment on AWS. No prior ML experience required, but solid programming skills are "
                    "expected.\n\n"
                    "Maximum 30 participants to ensure a high-quality learning experience. Laptops required. "
                    "All materials, lunch, and refreshments provided. Certificate of completion awarded."
                ),
                "location": "The Spark, St Peter's Campus, Sunderland SR6 0DD",
                "category": "Workshop",
                "attendees": "30",
                "img_url": "https://images.pexels.com/photos/7988758/pexels-photo-7988758.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "event_workshop",
                "days_from_now": 18,
            },
            {
                "title": "AI in Healthcare: Opportunities & Ethics",
                "description": (
                    "A free online webinar exploring how artificial intelligence is transforming clinical "
                    "practice, hospital operations, and drug discovery â€” and the ethical frameworks needed "
                    "to guide responsible adoption.\n\n"
                    "Speakers include NHS clinicians, health informatics researchers, and AI ethicists. "
                    "Topics covered: AI-assisted diagnostics, predictive patient deterioration, automated "
                    "administrative workflows, and data governance in healthcare settings.\n\n"
                    "Live Q&A session follows the presentations. Recording available to all registrants. "
                    "CME/CPD points available for healthcare professionals."
                ),
                "location": "Online â€” Zoom Webinar",
                "category": "Webinar",
                "attendees": "300+",
                "img_url": "https://images.pexels.com/photos/7013900/pexels-photo-7013900.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "event_webinar",
                "days_from_now": 7,
            },
            {
                "title": "OSAID Hackathon â€” Build for Good",
                "description": (
                    "A 48-hour hackathon challenging teams to build AI solutions that address real social "
                    "and environmental challenges. Open to developers, designers, and domain experts.\n\n"
                    "Problem statements will be released at the opening ceremony across four tracks: "
                    "climate & sustainability, healthcare access, education equity, and financial inclusion. "
                    "Teams of 2-5 people compete for a total prize pool of Â£10,000.\n\n"
                    "Mentorship from OSAID engineers throughout the event, cloud credits from AWS and GCP, "
                    "and access to curated datasets. Judged on technical execution, impact potential, "
                    "and presentation quality."
                ),
                "location": "University of Sunderland, City Campus, Sunderland SR1 3SD",
                "category": "Hackathon",
                "attendees": "120",
                "img_url": "https://images.pexels.com/photos/1181260/pexels-photo-1181260.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "event_hackathon",
                "days_from_now": -30,
            },
            {
                "title": "AI Leaders Networking Evening",
                "description": (
                    "An exclusive evening networking event for senior executives and decision-makers "
                    "exploring AI adoption at an organisational level.\n\n"
                    "Informal setting with structured roundtable discussions on key topics: AI ROI "
                    "measurement, managing AI talent, vendor selection, and board-level AI governance. "
                    "Hosted at a private venue in central London with a drinks reception and dinner.\n\n"
                    "Limited to 40 senior professionals to ensure meaningful conversations. Invitation "
                    "only â€” apply via the registration form. Complimentary for qualified senior executives."
                ),
                "location": "The Ivy City Garden, 1-5 America Square, London EC3N 2LU",
                "category": "Networking",
                "attendees": "40",
                "img_url": "https://images.pexels.com/photos/8554435/pexels-photo-8554435.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "event_networking",
                "days_from_now": -60,
            },
        ]

        for e in events:
            event = Event(
                title=e["title"],
                description=e["description"],
                location=e["location"],
                category=e["category"],
                attendees=e["attendees"],
                event_date=now + timedelta(days=e["days_from_now"]),
            )
            img = fetch_image(e["img_url"], e["img_name"])
            if img:
                event.image.save(img.name, img, save=False)
            event.save()
            self.stdout.write(f"    âœ“ {e['title']}")

    # â”€â”€ Testimonials â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    def seed_testimonials(self):
        self.stdout.write("  â†’ Testimonials...")
        if Testimonial.objects.exists():
            self.stdout.write("    already exists, skipping.")
            return

        testimonials = [
            {
                "client_name": "Sarah Mitchell",
                "company": "CTO, RetailMax UK",
                "review_text": (
                    "OSAID transformed our customer support operation entirely. The AI chatbot they built "
                    "handles 80% of our queries automatically â€” and customers actually prefer it because "
                    "it's faster and available 24/7. The team's technical depth and professionalism is "
                    "unlike anything we've experienced with other vendors."
                ),
                "rating": 5,
                "order": 1,
                "img_url": "https://images.pexels.com/photos/27086922/pexels-photo-27086922.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "testimonial_sarah",
            },
            {
                "client_name": "James Okafor",
                "company": "Head of Digital, NorthStar Finance",
                "review_text": (
                    "We came to OSAID with a vague idea of 'doing something with AI' and they helped us "
                    "identify three specific, high-value opportunities we hadn't considered. Six months "
                    "later, two of those are live and generating measurable ROI. Their consulting approach "
                    "is rigorous, honest, and refreshingly free of jargon."
                ),
                "rating": 5,
                "order": 2,
                "img_url": "https://images.pexels.com/photos/26820703/pexels-photo-26820703.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "testimonial_james",
            },
            {
                "client_name": "Priya Sharma",
                "company": "VP Engineering, MediTech Solutions",
                "review_text": (
                    "The document intelligence platform OSAID built for our legal team is genuinely "
                    "game-changing. Contract review that used to take three lawyers two days now takes "
                    "one junior analyst twenty minutes. The model's accuracy exceeded our expectations "
                    "and the team was incredibly responsive throughout."
                ),
                "rating": 5,
                "order": 3,
                "img_url": "https://images.pexels.com/photos/20348402/pexels-photo-20348402.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "testimonial_priya",
            },
            {
                "client_name": "David Chen",
                "company": "Founder & CEO, LogiFlow",
                "review_text": (
                    "As a startup, we needed an AI partner who could move fast without cutting corners. "
                    "OSAID delivered our MVP in 8 weeks and it was production-quality from day one. "
                    "They bring genuine passion to the work â€” you can tell they care about the outcome, "
                    "not just the invoice."
                ),
                "rating": 5,
                "order": 4,
                "img_url": "https://images.pexels.com/photos/26820703/pexels-photo-26820703.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "testimonial_david",
            },
            {
                "client_name": "Emma Thompson",
                "company": "Director of Innovation, GreenEnergy Corp",
                "review_text": (
                    "OSAID's IoT and ML work on our SmartGrid platform delivered results that frankly "
                    "surprised even our own board. A 23% reduction in energy waste across 3,000 buildings "
                    "is a huge number â€” both financially and for our sustainability commitments. "
                    "World-class team, world-class results."
                ),
                "rating": 5,
                "order": 5,
                "img_url": "https://images.pexels.com/photos/27086922/pexels-photo-27086922.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "testimonial_emma",
            },
        ]

        for t in testimonials:
            test = Testimonial(
                client_name=t["client_name"],
                company=t["company"],
                review_text=t["review_text"],
                rating=t["rating"],
                order=t["order"],
            )
            img = fetch_image(t["img_url"], t["img_name"])
            if img:
                test.client_photo.save(img.name, img, save=False)
            test.save()
            self.stdout.write(f"    âœ“ {t['client_name']}")

    # â”€â”€ Gallery â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    def seed_gallery(self):
        self.stdout.write("  â†’ Gallery...")
        if GalleryPhoto.objects.exists():
            self.stdout.write("    already exists, skipping.")
            return

        photos = [
            {
                "title": "OSAID AI Summit 2026",
                "description": "Over 500 AI professionals gathered at our flagship annual summit in London.",
                "img_url": "https://images.pexels.com/photos/34506066/pexels-photo-34506066.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "gallery_summit",
                "order": 1,
            },
            {
                "title": "AI Development Workshop",
                "description": "Hands-on learning at our full-stack AI workshop in Sunderland.",
                "img_url": "https://images.pexels.com/photos/7988758/pexels-photo-7988758.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "gallery_workshop",
                "order": 2,
            },
            {
                "title": "Team Collaboration Session",
                "description": "Our engineers working through a complex ML architecture design.",
                "img_url": "https://images.pexels.com/photos/1181260/pexels-photo-1181260.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "gallery_team",
                "order": 3,
            },
            {
                "title": "AI Research & Development",
                "description": "State-of-the-art neural network visualisation from our R&D lab.",
                "img_url": "https://images.pexels.com/photos/17483874/pexels-photo-17483874.png?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "gallery_research",
                "order": 4,
            },
            {
                "title": "Client Success Presentation",
                "description": "Presenting InsightPulse analytics results to our client's executive team.",
                "img_url": "https://images.pexels.com/photos/8728285/pexels-photo-8728285.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
                "img_name": "gallery_presentation",
                "order": 5,
            },
        ]

        for p in photos:
            photo = GalleryPhoto(
                title=p["title"],
                description=p["description"],
                order=p["order"],
            )
            img = fetch_image(p["img_url"], p["img_name"])
            if img:
                photo.image.save(img.name, img, save=False)
            photo.save()
            self.stdout.write(f"    âœ“ {p['title']}")
