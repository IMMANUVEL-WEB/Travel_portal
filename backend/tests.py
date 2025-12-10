from django.test import TestCase
from django.contrib.auth import get_user_model
from rest_framework.test import APIClient
from rest_framework import status
from packages.models import TourPackage, PackageImage
from bookings.models import Booking
from reviews.models import Review
from payments.models import Payment
from decimal import Decimal

User = get_user_model()


class UserAuthenticationTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user_data = {
            'username': 'testuser',
            'email': 'test@example.com',
            'password': 'testpass123'
        }

    def test_user_registration(self):
        """Test user can register successfully"""
        response = self.client.post('/api/auth/register/', self.user_data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(User.objects.filter(email='test@example.com').exists())

    def test_user_login(self):
        """Test user can login and receive JWT tokens"""
        User.objects.create_user(**self.user_data)
        response = self.client.post('/api/auth/login/', {
            'email': 'test@example.com',
            'password': 'testpass123'
        })
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('access', response.data)
        self.assertIn('refresh', response.data)

    def test_get_current_user(self):
        """Test authenticated user can get their profile"""
        user = User.objects.create_user(**self.user_data)
        self.client.force_authenticate(user=user)
        response = self.client.get('/api/auth/me/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['email'], 'test@example.com')


class TourPackageTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.admin = User.objects.create_superuser(
            username='admin',
            email='admin@example.com',
            password='admin123'
        )
        self.customer = User.objects.create_user(
            username='customer',
            email='customer@example.com',
            password='customer123'
        )
        self.package_data = {
            'title': 'Paris Adventure',
            'description': 'Explore the city of lights',
            'country': 'France',
            'city': 'Paris',
            'duration_days': 5,
            'price_per_person': Decimal('999.99'),
            'itinerary': ['Day 1: Arrival', 'Day 2: Eiffel Tower'],
            'inclusions': ['Hotel', 'Breakfast'],
            'exclusions': ['Flights']
        }

    def test_list_packages_unauthenticated(self):
        """Test anyone can view packages"""
        TourPackage.objects.create(**self.package_data)
        response = self.client.get('/api/packages/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)

    def test_create_package_as_admin(self):
        """Test admin can create packages"""
        self.client.force_authenticate(user=self.admin)
        response = self.client.post('/api/packages/', self.package_data, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(TourPackage.objects.filter(title='Paris Adventure').exists())

    def test_create_package_as_customer_fails(self):
        """Test customer cannot create packages"""
        self.client.force_authenticate(user=self.customer)
        response = self.client.post('/api/packages/', self.package_data, format='json')
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_update_package_as_admin(self):
        """Test admin can update packages"""
        package = TourPackage.objects.create(**self.package_data)
        self.client.force_authenticate(user=self.admin)
        response = self.client.patch(
            f'/api/packages/{package.id}/',
            {'title': 'Updated Paris Adventure'},
            format='json'
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        package.refresh_from_db()
        self.assertEqual(package.title, 'Updated Paris Adventure')

    def test_delete_package_as_admin(self):
        """Test admin can delete packages"""
        package = TourPackage.objects.create(**self.package_data)
        self.client.force_authenticate(user=self.admin)
        response = self.client.delete(f'/api/packages/{package.id}/')
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)
        self.assertFalse(TourPackage.objects.filter(id=package.id).exists())


class BookingTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(
            username='testuser',
            email='test@example.com',
            password='testpass123'
        )
        self.package = TourPackage.objects.create(
            title='Test Package',
            description='Test Description',
            country='USA',
            city='New York',
            duration_days=3,
            price_per_person=Decimal('500.00'),
            itinerary=[],
            inclusions=[],
            exclusions=[]
        )

    def test_create_booking_authenticated(self):
        """Test authenticated user can create booking"""
        self.client.force_authenticate(user=self.user)
        booking_data = {
            'package': self.package.id,
            'travel_date': '2025-12-25',
            'number_of_people': 2
        }
        response = self.client.post('/api/bookings/', booking_data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['total_amount'], '1000.00')

    def test_create_booking_unauthenticated_fails(self):
        """Test unauthenticated user cannot create booking"""
        booking_data = {
            'package': self.package.id,
            'travel_date': '2025-12-25',
            'number_of_people': 2
        }
        response = self.client.post('/api/bookings/', booking_data)
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_list_user_bookings(self):
        """Test user can only see their own bookings"""
        self.client.force_authenticate(user=self.user)
        Booking.objects.create(
            user=self.user,
            package=self.package,
            travel_date='2025-12-25',
            number_of_people=2,
            total_amount=Decimal('1000.00')
        )
        response = self.client.get('/api/bookings/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)

    def test_cancel_booking(self):
        """Test user can cancel their booking"""
        self.client.force_authenticate(user=self.user)
        booking = Booking.objects.create(
            user=self.user,
            package=self.package,
            travel_date='2025-12-25',
            number_of_people=2,
            total_amount=Decimal('1000.00')
        )
        response = self.client.post(f'/api/bookings/{booking.id}/cancel/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        booking.refresh_from_db()
        self.assertEqual(booking.status, 'Cancelled')


class ReviewTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(
            username='testuser',
            email='test@example.com',
            password='testpass123'
        )
        self.package = TourPackage.objects.create(
            title='Test Package',
            description='Test Description',
            country='USA',
            city='New York',
            duration_days=3,
            price_per_person=Decimal('500.00'),
            itinerary=[],
            inclusions=[],
            exclusions=[]
        )

    def test_create_review_authenticated(self):
        """Test authenticated user can create review"""
        self.client.force_authenticate(user=self.user)
        review_data = {
            'package': self.package.id,
            'rating': 5,
            'review_text': 'Amazing experience!'
        }
        response = self.client.post('/api/reviews/', review_data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(Review.objects.filter(user=self.user).exists())

    def test_list_reviews_unauthenticated(self):
        """Test anyone can view reviews"""
        Review.objects.create(
            user=self.user,
            package=self.package,
            rating=5,
            review_text='Great!'
        )
        response = self.client.get('/api/reviews/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)


class PaymentTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(
            username='testuser',
            email='test@example.com',
            password='testpass123'
        )
        self.package = TourPackage.objects.create(
            title='Test Package',
            description='Test Description',
            country='USA',
            city='New York',
            duration_days=3,
            price_per_person=Decimal('500.00'),
            itinerary=[],
            inclusions=[],
            exclusions=[]
        )
        self.booking = Booking.objects.create(
            user=self.user,
            package=self.package,
            travel_date='2025-12-25',
            number_of_people=2,
            total_amount=Decimal('1000.00')
        )

    def test_create_payment(self):
        """Test user can make payment for their booking"""
        self.client.force_authenticate(user=self.user)
        payment_data = {
            'booking': self.booking.id,
            'amount': '1000.00'
        }
        response = self.client.post('/api/payments/', payment_data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.booking.refresh_from_db()
        self.assertEqual(self.booking.status, 'Paid')

    def test_payment_updates_booking_status(self):
        """Test payment updates booking status to Paid"""
        self.client.force_authenticate(user=self.user)
        payment_data = {
            'booking': self.booking.id,
            'amount': '1000.00'
        }
        self.client.post('/api/payments/', payment_data)
        self.booking.refresh_from_db()
        self.assertEqual(self.booking.status, 'Paid')
        self.assertTrue(Payment.objects.filter(booking=self.booking).exists())


class AdminDashboardTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.admin = User.objects.create_superuser(
            username='admin',
            email='admin@example.com',
            password='admin123'
        )
        self.customer = User.objects.create_user(
            username='customer',
            email='customer@example.com',
            password='customer123'
        )

    def test_admin_dashboard_access(self):
        """Test admin can access dashboard"""
        self.client.force_authenticate(user=self.admin)
        response = self.client.get('/api/admin/dashboard/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('total_revenue', response.data)
        self.assertIn('total_bookings', response.data)

    def test_customer_cannot_access_dashboard(self):
        """Test customer cannot access admin dashboard"""
        self.client.force_authenticate(user=self.customer)
        response = self.client.get('/api/admin/dashboard/')
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)
