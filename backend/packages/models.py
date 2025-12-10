from django.db import models

class TourPackage(models.Model):
    title = models.CharField(max_length=255)
    description = models.TextField()
    country = models.CharField(max_length=100)
    city = models.CharField(max_length=100)
    duration_days = models.PositiveIntegerField()
    price_per_person = models.DecimalField(max_digits=10, decimal_places=2)
    itinerary = models.JSONField(default=list)
    inclusions = models.JSONField(default=list)
    exclusions = models.JSONField(default=list)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title

class PackageImage(models.Model):
    package = models.ForeignKey(TourPackage, related_name='images', on_delete=models.CASCADE)
    image = models.ImageField(upload_to='packages/')
    
    def __str__(self):
        return f"Image for {self.package.title}"
