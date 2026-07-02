from django.db import models

class CustomerInquiry(models.Model):
    full_name = models.CharField(max_length=255)
    email = models.EmailField()
    phone_number = models.CharField(max_length=20, blank=True, null=True)
    company_name = models.CharField(max_length=255, blank=True, null=True)
    country = models.CharField(max_length=100, blank=True, null=True)
    job_title = models.CharField(max_length=100, blank=True, null=True)
    job_details = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.full_name} - {self.company_name}"

class Service(models.Model):
    title = models.CharField(max_length=255)
    description = models.TextField()
    icon_name = models.CharField(max_length=100, blank=True, null=True, help_text="Lucide icon name, e.g., Bot, Globe")
    image = models.ImageField(upload_to='services/', blank=True, null=True)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.title

class PortfolioProject(models.Model):
    title = models.CharField(max_length=255)
    description = models.TextField()
    image = models.ImageField(upload_to='portfolio/', blank=True, null=True)
    video_url = models.URLField(blank=True, null=True)
    project_link = models.URLField(blank=True, null=True)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.title

class Testimonial(models.Model):
    client_name = models.CharField(max_length=255)
    company = models.CharField(max_length=255, blank=True, null=True)
    review_text = models.TextField()
    rating = models.IntegerField(default=5)
    client_photo = models.ImageField(upload_to='testimonials/', blank=True, null=True)
    order = models.IntegerField(default=0)
    is_approved = models.BooleanField(default=False)
    submitted_at = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        ordering = ['order', '-submitted_at']

    def __str__(self):
        status = "✓" if self.is_approved else "⏳"
        return f"{status} {self.client_name} - {self.company or 'No Company'}"

class BlogPost(models.Model):
    title = models.CharField(max_length=255)
    content = models.TextField()
    cover_image = models.ImageField(upload_to='blog/', blank=True, null=True)
    article_url = models.URLField(blank=True, null=True, help_text="Link to the full article (e.g., Medium post)")
    published_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-published_at']

    def __str__(self):
        return self.title

class Event(models.Model):
    title = models.CharField(max_length=255)
    description = models.TextField()
    image = models.ImageField(upload_to='events/', blank=True, null=True)
    event_date = models.DateTimeField()
    location = models.CharField(max_length=255)
    category = models.CharField(max_length=100, blank=True, null=True)
    attendees = models.CharField(max_length=50, blank=True, null=True)

    class Meta:
        ordering = ['event_date']

    def __str__(self):
        return self.title

class AboutUs(models.Model):
    title = models.CharField(max_length=255, default="About Us")
    description = models.TextField()
    hero_image = models.ImageField(upload_to='about/', blank=True, null=True)
    team_photo = models.ImageField(upload_to='about/', blank=True, null=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title

class GalleryPhoto(models.Model):
    title = models.CharField(max_length=255)
    description = models.TextField(blank=True, null=True)
    image = models.ImageField(upload_to='gallery/')
    order = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['order', '-created_at']

    def __str__(self):
        return self.title
