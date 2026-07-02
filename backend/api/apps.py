import json
from datetime import timedelta
from django.apps import AppConfig


class ApiConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'api'

    def ready(self):
        from django.contrib import admin as dj_admin
        from django.contrib.admin import AdminSite

        _original_index = AdminSite.index

        def patched_index(self_site, request, extra_context=None):
            extra_context = extra_context or {}
            try:
                from django.db.models import Count
                from django.db.models.functions import TruncDate
                from django.utils import timezone
                from .models import CustomerInquiry, Service, PortfolioProject

                today = timezone.localdate()
                now   = timezone.now()
                qs    = CustomerInquiry.objects.all()

                # KPIs
                extra_context['total_inquiries'] = qs.count()
                extra_context['week_inquiries']  = qs.filter(
                    created_at__gte=now - timedelta(days=7)).count()
                extra_context['month_inquiries'] = qs.filter(
                    created_at__month=now.month,
                    created_at__year=now.year).count()
                extra_context['country_count']   = (
                    qs.exclude(country__isnull=True).exclude(country='')
                      .values('country').distinct().count()
                )
                extra_context['service_count']   = Service.objects.count()
                extra_context['portfolio_count'] = PortfolioProject.objects.count()

                # Daily bar — last 14 days
                start14  = today - timedelta(days=13)
                counts14 = (
                    qs.filter(created_at__date__gte=start14)
                      .annotate(day=TruncDate('created_at'))
                      .values('day').annotate(n=Count('id')).order_by('day')
                )
                day_map14 = {item['day']: item['n'] for item in counts14}
                dl, dd = [], []
                for i in range(14):
                    d = start14 + timedelta(days=i)
                    dl.append(d.strftime('%b %d'))
                    dd.append(day_map14.get(d, 0))
                extra_context['daily_labels'] = json.dumps(dl)
                extra_context['daily_data']   = json.dumps(dd)

                # Monthly line — last 30 days
                start30  = today - timedelta(days=29)
                counts30 = (
                    qs.filter(created_at__date__gte=start30)
                      .annotate(day=TruncDate('created_at'))
                      .values('day').annotate(n=Count('id')).order_by('day')
                )
                day_map30 = {item['day']: item['n'] for item in counts30}
                ml, md = [], []
                for i in range(30):
                    d = start30 + timedelta(days=i)
                    ml.append(d.strftime('%b %d'))
                    md.append(day_map30.get(d, 0))
                extra_context['month_labels'] = json.dumps(ml)
                extra_context['month_data']   = json.dumps(md)

                # Country donut — top 7
                cq = (
                    qs.exclude(country__isnull=True).exclude(country='')
                      .values('country').annotate(n=Count('id')).order_by('-n')[:7]
                )
                extra_context['country_labels'] = json.dumps([c['country'] for c in cq])
                extra_context['country_data']   = json.dumps([c['n']       for c in cq])

                # Job title donut — top 6
                tq = (
                    qs.exclude(job_title__isnull=True).exclude(job_title='')
                      .values('job_title').annotate(n=Count('id')).order_by('-n')[:6]
                )
                extra_context['title_labels'] = json.dumps([t['job_title'] for t in tq])
                extra_context['title_data']   = json.dumps([t['n']         for t in tq])

                # Company horizontal bar — top 8
                coq = (
                    qs.exclude(company_name__isnull=True).exclude(company_name='')
                      .values('company_name').annotate(n=Count('id')).order_by('-n')[:8]
                )
                extra_context['company_labels'] = json.dumps([c['company_name'] for c in coq])
                extra_context['company_data']   = json.dumps([c['n']            for c in coq])

                # Recent inquiries
                extra_context['recent_inquiries'] = qs.order_by('-created_at')[:6]

            except Exception:
                pass  # Never break the admin if analytics fail

            return _original_index(self_site, request, extra_context=extra_context)

        AdminSite.index = patched_index
