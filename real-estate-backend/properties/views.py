from django.shortcuts import render
from rest_framework import viewsets, filters, status, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from django.contrib.auth.models import User
from django.shortcuts import get_object_or_404
from .models import Property, PropertyTransaction, UserProfile, PropertyRequest
from .serializers import (
    PropertySerializer, PropertyTransactionSerializer, UserSerializer,
    CreatePropertySerializer, CreateTransactionSerializer, UserProfileSerializer,
    PropertyRequestSerializer, CreatePropertyRequestSerializer
)
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.contrib.auth import authenticate
from rest_framework.authtoken.models import Token
from rest_framework.views import APIView
from rest_framework.authtoken.views import ObtainAuthToken

# Create your views here.

class PropertyViewSet(viewsets.ModelViewSet):
    queryset = Property.objects.all()
    serializer_class = PropertySerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['title', 'description', 'address', 'agent_name']
    ordering_fields = ['price', 'listed_date']
    ordering = ['-listed_date']
    permission_classes = [AllowAny]

    def get_serializer_class(self):
        if self.action == 'create':
            return CreatePropertySerializer
        return PropertySerializer

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)

    @action(detail=True, methods=['post'], permission_classes=[IsAuthenticated])
    def buy_property(self, request, pk=None):
        property_obj = self.get_object()
        user = request.user
        
        if property_obj.owner == user:
            return Response({'error': 'You cannot buy your own property'}, status=status.HTTP_400_BAD_REQUEST)
        
        if not property_obj.is_available:
            return Response({'error': 'Property is not available for purchase'}, status=status.HTTP_400_BAD_REQUEST)
        
        # Create transaction
        transaction = PropertyTransaction.objects.create(
            property=property_obj,
            buyer=user,
            seller=property_obj.owner,
            transaction_type='Purchase',
            amount=property_obj.price
        )
        
        # Update property status
        property_obj.status = 'Sold'
        property_obj.is_available = False
        property_obj.save()
        
        return Response({
            'message': 'Property purchased successfully',
            'transaction_id': transaction.id
        })

    @action(detail=True, methods=['post'])
    def sell_property(self, request, pk=None):
        property_obj = self.get_object()
        user = request.user
        
        if property_obj.owner != user:
            return Response({'error': 'You can only sell your own properties'}, status=status.HTTP_403_FORBIDDEN)
        
        # Update property status
        property_obj.status = 'For Sale'
        property_obj.is_available = True
        property_obj.save()
        
        return Response({'message': 'Property listed for sale successfully'}, status=status.HTTP_200_OK)

    @action(detail=False, methods=['get'])
    def my_properties(self, request):
        properties = Property.objects.filter(owner=request.user)
        serializer = self.get_serializer(properties, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def available_properties(self, request):
        properties = Property.objects.filter(is_available=True, status__in=['For Sale', 'For Rent'])
        serializer = self.get_serializer(properties, many=True)
        return Response(serializer.data)

class PropertyRequestViewSet(viewsets.ModelViewSet):
    queryset = PropertyRequest.objects.all()
    serializer_class = PropertyRequestSerializer
    permission_classes = [IsAuthenticated]

    def get_serializer_class(self):
        if self.action == 'create':
            return CreatePropertyRequestSerializer
        return PropertyRequestSerializer

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    def get_queryset(self):
        return PropertyRequest.objects.filter(user=self.request.user)

    @action(detail=True, methods=['post'])
    def convert_to_property(self, request, pk=None):
        """Convert a property request to an actual property listing"""
        property_request = self.get_object()
        user = request.user
        
        if property_request.user != user:
            return Response({'error': 'You can only convert your own requests'}, status=status.HTTP_403_FORBIDDEN)
        
        # Create property from request
        property_data = {
            'title': f"{property_request.property_type} in {property_request.location}",
            'description': property_request.description or f"Looking for {property_request.property_type} in {property_request.location}",
            'price': property_request.max_price or 0,
            'address': property_request.location,
            'location': property_request.location,
            'property_type': property_request.property_type,
            'status': 'For Sale' if property_request.request_type == 'BUY' else 'For Rent',
            'agent_name': property_request.contact_agent_name,
            'agent_phone': property_request.contact_agent_phone,
            'agent_email': property_request.contact_agent_email,
            'features': []
        }
        
        if property_request.bedrooms:
            property_data['features'].append(f"{property_request.bedrooms} Bedrooms")
        if property_request.bathrooms:
            property_data['features'].append(f"{property_request.bathrooms} Bathrooms")
        
        # Create the property
        property_obj = Property.objects.create(
            owner=user,
            **property_data
        )
        
        # Update request status
        property_request.status = 'COMPLETED'
        property_request.save()
        
        return Response({
            'message': 'Property created successfully from request',
            'property_id': property_obj.id,
            'property': PropertySerializer(property_obj).data
        }, status=status.HTTP_201_CREATED)

    @action(detail=False, methods=['get'])
    def my_requests(self, request):
        requests = PropertyRequest.objects.filter(user=request.user)
        serializer = self.get_serializer(requests, many=True)
        return Response(serializer.data)

class PropertyTransactionViewSet(viewsets.ModelViewSet):
    queryset = PropertyTransaction.objects.all()
    serializer_class = PropertyTransactionSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        return PropertyTransaction.objects.filter(buyer=user) | PropertyTransaction.objects.filter(seller=user)

    @action(detail=True, methods=['post'])
    def complete_transaction(self, request, pk=None):
        transaction = self.get_object()
        user = request.user
        
        if transaction.seller != user and transaction.buyer != user:
            return Response({'error': 'You are not authorized to complete this transaction'}, status=status.HTTP_403_FORBIDDEN)
        
        if transaction.status != 'PENDING':
            return Response({'error': 'Transaction is not pending'}, status=status.HTTP_400_BAD_REQUEST)
        
        # Complete the transaction
        transaction.status = 'COMPLETED'
        transaction.save()
        
        # Update property ownership and status
        property_obj = transaction.property
        property_obj.owner = transaction.buyer
        property_obj.status = 'Sold'
        property_obj.is_available = False
        property_obj.save()
        
        return Response({'message': 'Transaction completed successfully'}, status=status.HTTP_200_OK)

    @action(detail=True, methods=['post'])
    def cancel_transaction(self, request, pk=None):
        transaction = self.get_object()
        user = request.user
        
        if transaction.seller != user and transaction.buyer != user:
            return Response({'error': 'You are not authorized to cancel this transaction'}, status=status.HTTP_403_FORBIDDEN)
        
        transaction.status = 'CANCELLED'
        transaction.save()
        
        return Response({'message': 'Transaction cancelled successfully'}, status=status.HTTP_200_OK)

class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]

    @action(detail=False, methods=['get'])
    def me(self, request):
        serializer = self.get_serializer(request.user)
        return Response(serializer.data)

    @action(detail=False, methods=['put'])
    def update_profile(self, request):
        user = request.user
        profile_data = request.data.get('profile', {})
        
        profile, created = UserProfile.objects.get_or_create(user=user)
        serializer = UserProfileSerializer(profile, data=profile_data, partial=True)
        
        if serializer.is_valid():
            serializer.save()
            return Response({'message': 'Profile updated successfully'}, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

# Authentication views
class RegisterView(APIView):
    permission_classes = [AllowAny]
    
    def post(self, request):
        username = request.data.get('username')
        email = request.data.get('email')
        password = request.data.get('password')
        
        if not username or not password:
            return Response({
                'error': 'Username and password are required'
            }, status=status.HTTP_400_BAD_REQUEST)
        
        if User.objects.filter(username=username).exists():
            return Response({
                'error': 'Username already exists'
            }, status=status.HTTP_400_BAD_REQUEST)
        
        if email and User.objects.filter(email=email).exists():
            return Response({
                'error': 'Email already exists'
            }, status=status.HTTP_400_BAD_REQUEST)
        
        user = User.objects.create_user(
            username=username,
            email=email,
            password=password
        )
        
        # Create user profile
        UserProfile.objects.create(user=user)
        
        # Generate token
        token, created = Token.objects.get_or_create(user=user)
        
        return Response({
            'token': token.key,
            'user_id': user.id,
            'username': user.username
        }, status=status.HTTP_201_CREATED)

class LoginView(ObtainAuthToken):
    def post(self, request, *args, **kwargs):
        serializer = self.serializer_class(data=request.data,
                                           context={'request': request})
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data['user']
        token, created = Token.objects.get_or_create(user=user)
        return Response({
            'token': token.key,
            'user_id': user.id,
            'username': user.username
        })

class UserView(APIView):
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        return Response({
            'id': request.user.id,
            'username': request.user.username,
            'email': request.user.email,
            'first_name': request.user.first_name,
            'last_name': request.user.last_name
        })
