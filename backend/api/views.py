from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticatedOrReadOnly, AllowAny
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import (
    CustomerInquiry, Service, PortfolioProject, 
    Testimonial, BlogPost, Event, AboutUs, GalleryPhoto
)
from .serializers import (
    CustomerInquirySerializer, ServiceSerializer, PortfolioProjectSerializer, 
    TestimonialSerializer, BlogPostSerializer, EventSerializer, AboutUsSerializer, GalleryPhotoSerializer
)

class CustomerInquiryViewSet(viewsets.ModelViewSet):
    queryset = CustomerInquiry.objects.all().order_by('-created_at')
    serializer_class = CustomerInquirySerializer
    
    def get_permissions(self):
        if self.request.method == 'POST':
            return [AllowAny()]
        return [IsAuthenticatedOrReadOnly()]

class ServiceViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Service.objects.all()
    serializer_class = ServiceSerializer
    
    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['request'] = self.request
        return context

class PortfolioProjectViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = PortfolioProject.objects.all()
    serializer_class = PortfolioProjectSerializer
    
    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['request'] = self.request
        return context

class TestimonialViewSet(viewsets.ModelViewSet):
    serializer_class = TestimonialSerializer

    def get_queryset(self):
        # Public GET only sees approved; authenticated admins see all
        if self.request.method == 'GET' and not self.request.user.is_authenticated:
            return Testimonial.objects.filter(is_approved=True)
        return Testimonial.objects.all()

    def get_permissions(self):
        if self.request.method == 'POST':
            return [AllowAny()]
        return [IsAuthenticatedOrReadOnly()]

    def perform_create(self, serializer):
        # Always save new submissions as unapproved
        serializer.save(is_approved=False)

    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['request'] = self.request
        return context

class BlogPostViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = BlogPost.objects.all()
    serializer_class = BlogPostSerializer
    
    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['request'] = self.request
        return context

class EventViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Event.objects.all()
    serializer_class = EventSerializer
    
    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['request'] = self.request
        return context

class AboutUsViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = AboutUs.objects.all()
    serializer_class = AboutUsSerializer
    
    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['request'] = self.request
        return context

class GalleryPhotoViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = GalleryPhoto.objects.all()
    serializer_class = GalleryPhotoSerializer
    
    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['request'] = self.request
        return context

class ChatProxyView(APIView):
    permission_classes = [AllowAny]

    def post(self, request, *args, **kwargs):
        from .chatbot import build_knowledge_base, get_reply

        messages = request.data.get('messages', [])
        if not isinstance(messages, list):
            return Response({'detail': 'messages must be a list.'}, status=400)

        user_message = ''
        for item in reversed(messages):
            if not item.get('isBot'):
                user_message = item.get('text', '').strip()
                break

        if not user_message:
            return Response({
                'reply': 'Please type your question about AI Solutions — services, projects, events, pricing, or anything else!'
            })

        # All messages except the last user one become history for Gemini
        history = messages[:-1] if messages else []

        try:
            kb = build_knowledge_base()
            reply = get_reply(user_message, kb, conversation_history=history)
        except Exception:
            reply = 'Sorry, I had trouble fetching information. Please try again or contact us directly at hello@ai-solutions.co.uk'

        return Response({'reply': reply})
