from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model

User = get_user_model()

class Command(BaseCommand):
    help = "Creates or resets the 'root' superuser with password 'root'"

    def handle(self, *args, **options):
        username = 'root'
        email = 'root@example.com'
        password = 'root'

        # Delete existing 'root' user if exists
        User.objects.filter(username=username).delete()

        # Create new superuser
        User.objects.create_superuser(username=username, email=email, password=password)
        self.stdout.write(self.style.SUCCESS(f"Superuser '{username}' created with password '{password}'")) 