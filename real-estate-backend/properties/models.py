from django.db import models
from django.contrib.auth.models import User

# Create your models here.

class Property(models.Model):
    PROPERTY_TYPES = [
        ('House', 'House'),
        ('Apartment', 'Apartment'),
        ('Condo', 'Condo'),
        ('Villa', 'Villa'),
    ]
    
    STATUS_CHOICES = [
        ('For Sale', 'For Sale'),
        ('For Rent', 'For Rent'),
        ('Sold', 'Sold'),
        ('Rented', 'Rented'),
    ]
    
    title = models.CharField(max_length=200)
    description = models.TextField()
    price = models.DecimalField(max_digits=12, decimal_places=2)
    address = models.CharField(max_length=255)
    location = models.CharField(max_length=100, default='Unknown Location')
    property_type = models.CharField(max_length=20, choices=PROPERTY_TYPES, default='House')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='For Sale')
    images = models.JSONField(default=list, blank=True)  # Store image URLs as JSON array
    features = models.JSONField(default=list, blank=True)  # Store features as JSON array
    agent_name = models.CharField(max_length=100, default='Unknown Agent')
    agent_phone = models.CharField(max_length=20, default='N/A')
    agent_email = models.EmailField(default='agent@example.com')
    coordinates_lat = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True)
    coordinates_lng = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True)
    listed_date = models.DateTimeField(auto_now_add=True)
    
    # Owner information
    owner = models.ForeignKey(User, on_delete=models.CASCADE, related_name='owned_properties', null=True, blank=True)
    is_available = models.BooleanField(default=True)
    
    def __str__(self):
        return self.title

    class Meta:
        verbose_name_plural = "Properties"
        ordering = ['-listed_date']

class PropertyRequest(models.Model):
    REQUEST_TYPES = [
        ('BUY', 'Want to Buy'),
        ('RENT', 'Want to Rent'),
        ('SELL', 'Want to Sell'),
    ]
    
    STATUS_CHOICES = [
        ('PENDING', 'Pending'),
        ('IN_PROGRESS', 'In Progress'),
        ('COMPLETED', 'Completed'),
        ('CANCELLED', 'Cancelled'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='property_requests')
    request_type = models.CharField(max_length=10, choices=REQUEST_TYPES)
    property_type = models.CharField(max_length=20, choices=Property.PROPERTY_TYPES)
    location = models.CharField(max_length=100)
    min_price = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    max_price = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    bedrooms = models.IntegerField(null=True, blank=True)
    bathrooms = models.IntegerField(null=True, blank=True)
    description = models.TextField(blank=True)
    contact_agent_name = models.CharField(max_length=100, blank=True)
    contact_agent_phone = models.CharField(max_length=20, blank=True)
    contact_agent_email = models.EmailField(blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='PENDING')
    created_date = models.DateTimeField(auto_now_add=True)
    updated_date = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"{self.user.username} - {self.request_type} - {self.property_type} in {self.location}"
    
    class Meta:
        ordering = ['-created_date']

class PropertyTransaction(models.Model):
    TRANSACTION_TYPES = [
        ('SALE', 'Sale'),
        ('RENT', 'Rent'),
        ('PURCHASE', 'Purchase'),
    ]
    
    STATUS_CHOICES = [
        ('PENDING', 'Pending'),
        ('COMPLETED', 'Completed'),
        ('CANCELLED', 'Cancelled'),
    ]
    
    property = models.ForeignKey(Property, on_delete=models.CASCADE, related_name='transactions')
    buyer = models.ForeignKey(User, on_delete=models.CASCADE, related_name='purchases', null=True, blank=True)
    seller = models.ForeignKey(User, on_delete=models.CASCADE, related_name='sales', null=True, blank=True)
    transaction_type = models.CharField(max_length=10, choices=TRANSACTION_TYPES)
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='PENDING')
    transaction_date = models.DateTimeField(auto_now_add=True)
    notes = models.TextField(blank=True)
    
    def __str__(self):
        return f"{self.transaction_type} - {self.property.title} - {self.amount}"
    
    class Meta:
        ordering = ['-transaction_date']

class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    phone = models.CharField(max_length=20, blank=True)
    address = models.TextField(blank=True)
    is_agent = models.BooleanField(default=False)
    agent_license = models.CharField(max_length=50, blank=True)
    bio = models.TextField(blank=True)
    
    def __str__(self):
        return f"{self.user.username}'s Profile"
