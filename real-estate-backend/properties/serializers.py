from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Property, PropertyTransaction, UserProfile, PropertyRequest

class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserProfile
        fields = ['phone', 'address', 'is_agent', 'agent_license', 'bio']

class UserSerializer(serializers.ModelSerializer):
    profile = UserProfileSerializer(read_only=True)
    
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name', 'profile']
        read_only_fields = ['id']

class PropertySerializer(serializers.ModelSerializer):
    owner = UserSerializer(read_only=True)
    
    class Meta:
        model = Property
        fields = [
            'id', 'title', 'description', 'price', 'address', 'location',
            'property_type', 'status', 'images', 'features', 'agent_name',
            'agent_phone', 'agent_email', 'coordinates_lat', 'coordinates_lng',
            'listed_date', 'owner', 'is_available'
        ]
        read_only_fields = ['id', 'listed_date', 'owner']

class PropertyRequestSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    
    class Meta:
        model = PropertyRequest
        fields = [
            'id', 'user', 'request_type', 'property_type', 'location',
            'min_price', 'max_price', 'bedrooms', 'bathrooms', 'description',
            'contact_agent_name', 'contact_agent_phone', 'contact_agent_email',
            'status', 'created_date', 'updated_date'
        ]
        read_only_fields = ['id', 'user', 'created_date', 'updated_date']

class CreatePropertyRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model = PropertyRequest
        fields = [
            'request_type', 'property_type', 'location', 'min_price', 'max_price',
            'bedrooms', 'bathrooms', 'description', 'contact_agent_name',
            'contact_agent_phone', 'contact_agent_email'
        ]

class PropertyTransactionSerializer(serializers.ModelSerializer):
    property = PropertySerializer(read_only=True)
    buyer = UserSerializer(read_only=True)
    seller = UserSerializer(read_only=True)
    
    class Meta:
        model = PropertyTransaction
        fields = [
            'id', 'property', 'buyer', 'seller', 'transaction_type',
            'amount', 'status', 'transaction_date', 'notes'
        ]
        read_only_fields = ['id', 'transaction_date']

class CreatePropertySerializer(serializers.ModelSerializer):
    class Meta:
        model = Property
        fields = [
            'title', 'description', 'price', 'address', 'location',
            'property_type', 'status', 'images', 'features', 'agent_name',
            'agent_phone', 'agent_email', 'coordinates_lat', 'coordinates_lng'
        ]

class CreateTransactionSerializer(serializers.ModelSerializer):
    class Meta:
        model = PropertyTransaction
        fields = ['property', 'transaction_type', 'amount', 'notes'] 