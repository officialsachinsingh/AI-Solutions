import json
from datetime import timedelta
from django.contrib import admin
from django.db.models import Count
from django.db.models.functions import TruncDate
from django.utils import timezone
from .models import (
    CustomerInquiry, Service, PortfolioProject,
    Testimonial, BlogPost, Event, AboutUs, GalleryPhoto
)


# ── CustomerInquiry ───────────────────────────────────────────────────────────

@admin.register(CustomerInquiry)
class CustomerInquiryAdmin(admin.ModelAdmin):
    list_display  = ('full_name', 'email', 'company_name', 'country', 'job_title', 'created_at')
    search_fields = ('full_name', 'email', 'company_name')
    list_filter   = ('created_at', 'country')
    change_list_template = 'admin/customer_inquiry_change_list.html'

    def changelist_view(self, request, extra_context=None):
        extra_context = extra_context or {}
        today      = timezone.localdate()
        start_date = today - timedelta(days=7)
        queryset   = self.get_queryset(request).filter(created_at__date__gte=start_date)
        counts = (
            queryset
            .annotate(day=TruncDate('created_at'))
            .values('day').annotate(count=Count('id')).order_by('day')
        )
        date_map = {item['day']: item['count'] for item in counts}
        labels, data = [], []
        for i in range(8):
            day = start_date + timedelta(days=i)
            labels.append(day.strftime('%b %d'))
            data.append(date_map.get(day, 0))

        extra_context['chart_labels']     = json.dumps(labels)
        extra_context['chart_data']       = json.dumps(data)
        extra_context['total_inquiries']  = self.get_queryset(request).count()
        extra_context['recent_inquiries'] = self.get_queryset(request).order_by('-created_at')[:5]
        return super().changelist_view(request, extra_context=extra_context)


# ── Other models ──────────────────────────────────────────────────────────────

@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display  = ('title', 'order')
    list_editable = ('order',)


@admin.register(PortfolioProject)
class PortfolioProjectAdmin(admin.ModelAdmin):
    list_display  = ('title', 'order')
    list_editable = ('order',)
    search_fields = ('title', 'description')


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display  = ('client_name', 'company', 'rating', 'approval_status', 'submitted_at')
    list_filter   = ('is_approved',)
    search_fields = ('client_name', 'company', 'review_text')
    readonly_fields = ('submitted_at',)
    actions = ('approve_testimonials', 'reject_testimonials')

    @admin.display(description='Status', ordering='is_approved')
    def approval_status(self, obj):
        if obj.is_approved:
            return '✅ Approved'
        return '⏳ Pending'

    @admin.action(description='✅ Approve selected reviews')
    def approve_testimonials(self, request, queryset):
        updated = queryset.update(is_approved=True)
        self.message_user(request, f'{updated} testimonial(s) approved and now visible on the website.')

    @admin.action(description='❌ Reject selected reviews')
    def reject_testimonials(self, request, queryset):
        updated = queryset.update(is_approved=False)
        self.message_user(request, f'{updated} testimonial(s) rejected and hidden from the website.')


@admin.register(BlogPost)
class BlogPostAdmin(admin.ModelAdmin):
    list_display    = ('title', 'published_at')
    fields          = ('title', 'content', 'cover_image', 'article_url', 'published_at')
    readonly_fields = ('published_at',)


@admin.register(Event)
class EventAdmin(admin.ModelAdmin):
    list_display  = ('title', 'event_date', 'location', 'category', 'attendees')
    search_fields = ('title', 'description', 'location', 'category')
    list_filter   = ('event_date', 'category')
    date_hierarchy = 'event_date'


@admin.register(AboutUs)
class AboutUsAdmin(admin.ModelAdmin):
    list_display = ('title', 'updated_at')


@admin.register(GalleryPhoto)
class GalleryPhotoAdmin(admin.ModelAdmin):
    list_display  = ('title', 'order', 'created_at')
    list_editable = ('order',)
    search_fields = ('title', 'description')
    list_filter   = ('created_at',)
