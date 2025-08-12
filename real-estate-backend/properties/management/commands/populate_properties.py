from django.core.management.base import BaseCommand
from properties.models import Property

class Command(BaseCommand):
    help = 'Populate database with sample properties'

    def handle(self, *args, **options):
        properties_data = [
            {
                'title': 'Modern Family House',
                'description': 'A beautiful modern family house in the heart of Los Angeles. Spacious, bright, and close to all amenities.',
                'price': 1200000,
                'address': '123 Main St',
                'location': 'Los Angeles, CA',
                'property_type': 'House',
                'status': 'For Sale',
                'images': [
                    'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
                    'https://images.unsplash.com/photo-1460518451285-97b6aa326961',
                    'https://images.unsplash.com/photo-1507089947368-19c1da9775ae',
                ],
                'features': ['4 Bedrooms', '3 Bathrooms', '2 Garages', 'Swimming Pool', 'Large Garden'],
                'agent_name': 'Jane Doe',
                'agent_phone': '555-123-4567',
                'agent_email': 'jane@example.com',
                'coordinates_lat': 34.0522,
                'coordinates_lng': -118.2437,
            },
            {
                'title': 'Luxury Downtown Apartment',
                'description': 'Experience luxury living in this downtown apartment with stunning city views and top-notch amenities.',
                'price': 950000,
                'address': '456 Downtown Ave',
                'location': 'New York, NY',
                'property_type': 'Apartment',
                'status': 'For Sale',
                'images': [
                    'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd',
                    'https://images.unsplash.com/photo-1465101046530-73398c7f28ca',
                ],
                'features': ['2 Bedrooms', '2 Bathrooms', 'Gym Access', '24/7 Security'],
                'agent_name': 'John Smith',
                'agent_phone': '555-987-6543',
                'agent_email': 'john@example.com',
                'coordinates_lat': 40.7128,
                'coordinates_lng': -74.006,
            },
            {
                'title': 'Cozy Suburban Condo',
                'description': 'A cozy condo in a quiet suburban neighborhood, perfect for small families or couples.',
                'price': 450000,
                'address': '789 Suburban Dr',
                'location': 'Austin, TX',
                'property_type': 'Condo',
                'status': 'For Rent',
                'images': [
                    'https://images.unsplash.com/photo-1523217582562-09d0def993a6',
                    'https://images.unsplash.com/photo-1507089947368-19c1da9775ae',
                ],
                'features': ['3 Bedrooms', '2 Bathrooms', 'Balcony', 'Pet Friendly'],
                'agent_name': 'Alice Johnson',
                'agent_phone': '555-222-3333',
                'agent_email': 'alice@example.com',
                'coordinates_lat': 30.2672,
                'coordinates_lng': -97.7431,
            },
        ]

        for data in properties_data:
            Property.objects.get_or_create(
                title=data['title'],
                defaults=data
            )

        self.stdout.write(
            self.style.SUCCESS(f'Successfully populated {len(properties_data)} properties')
        ) 