from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from django.db import IntegrityError

class Command(BaseCommand):
    help = 'Setup development environment with default superuser'

    def handle(self, *args, **options):
        # Create superuser if it doesn't exist
        try:
            if not User.objects.filter(username='admin').exists():
                User.objects.create_superuser(
                    username='admin',
                    email='admin@example.com',
                    password='admin123'
                )
                self.stdout.write(
                    self.style.SUCCESS('Created superuser: admin/admin123')
                )
            else:
                self.stdout.write(
                    self.style.WARNING('Superuser already exists')
                )
        except IntegrityError:
            self.stdout.write(
                self.style.ERROR('Error creating superuser')
            )

        self.stdout.write(
            self.style.SUCCESS('Development setup complete!')
        )
        self.stdout.write('You can now access:')
        self.stdout.write('- Home: http://localhost:8000/')
        self.stdout.write('- Admin: http://localhost:8000/admin/ (admin/admin123)')
        self.stdout.write('- API: http://localhost:8000/api/')
        self.stdout.write('- Login: http://localhost:8000/accounts/login/')
