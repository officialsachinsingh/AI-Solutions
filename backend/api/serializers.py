from rest_framework import serializers
from .models import (
    CustomerInquiry, Service, PortfolioProject, 
    Testimonial, BlogPost, Event, AboutUs, GalleryPhoto
)

class CustomerInquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomerInquiry
        fields = '__all__'

class ServiceSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()
    
    class Meta:
        model = Service
        fields = '__all__'
    
    def get_image_url(self, obj):
        if obj.image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image.url)
            return obj.image.url
        return None

class PortfolioProjectSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()
    
    class Meta:
        model = PortfolioProject
        fields = '__all__'
    
    def get_image_url(self, obj):
        if obj.image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image.url)
            return obj.image.url
        return None

class TestimonialSerializer(serializers.ModelSerializer):
    client_photo_url = serializers.SerializerMethodField()
    
    class Meta:
        model = Testimonial
        fields = '__all__'
    
    def get_client_photo_url(self, obj):
        if obj.client_photo:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.client_photo.url)
            return obj.client_photo.url
        return None

class BlogPostSerializer(serializers.ModelSerializer):
    cover_image_url = serializers.SerializerMethodField()
    
    class Meta:
        model = BlogPost
        fields = ('id', 'title', 'content', 'cover_image', 'cover_image_url', 'article_url', 'published_at')
    
    def get_cover_image_url(self, obj):
        if obj.cover_image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.cover_image.url)
            return obj.cover_image.url
        return None

class EventSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()
    
    class Meta:
        model = Event
        fields = '__all__'
    
    def get_image_url(self, obj):
        if obj.image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image.url)
            return obj.image.url
        return None

class AboutUsSerializer(serializers.ModelSerializer):
    hero_image_url = serializers.SerializerMethodField()
    team_photo_url = serializers.SerializerMethodField()
    
    class Meta:
        model = AboutUs
        fields = '__all__'
    
    def get_hero_image_url(self, obj):
        if obj.hero_image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.hero_image.url)
            return obj.hero_image.url
        return None
    
    def get_team_photo_url(self, obj):
        if obj.team_photo:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.team_photo.url)
            return obj.team_photo.url
        return None

class GalleryPhotoSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()
    
    class Meta:
        model = GalleryPhoto
        fields = '__all__'
    
    def get_image_url(self, obj):
        if obj.image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image.url)
            return obj.image.url
        return None
