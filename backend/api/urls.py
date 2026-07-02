from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    CustomerInquiryViewSet, ServiceViewSet, PortfolioProjectViewSet,
    BlogPostViewSet, EventViewSet, TestimonialViewSet, ChatProxyView, GalleryPhotoViewSet
)

router = DefaultRouter()
router.register(r'inquiries', CustomerInquiryViewSet, basename='inquiry')
router.register(r'services', ServiceViewSet, basename='service')
router.register(r'portfolio', PortfolioProjectViewSet, basename='portfolio')
router.register(r'blog', BlogPostViewSet, basename='blog')
router.register(r'events', EventViewSet, basename='event')
router.register(r'testimonials', TestimonialViewSet, basename='testimonial')
router.register(r'gallery', GalleryPhotoViewSet, basename='gallery')

urlpatterns = [
    path('chat/', ChatProxyView.as_view(), name='chat-proxy'),
    path('', include(router.urls)),
]
