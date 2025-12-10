from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import permissions
from django.db.models import Sum
from django.contrib.auth import get_user_model
from bookings.models import Booking
from packages.models import TourPackage
from payments.models import Payment

User = get_user_model()

class AdminDashboardView(APIView):
    permission_classes = [permissions.IsAdminUser]

    def get(self, request):
        total_revenue = Payment.objects.filter(status='Completed').aggregate(Sum('amount'))['amount__sum'] or 0
        total_bookings = Booking.objects.count()
        total_users = User.objects.count()
        active_packages = TourPackage.objects.count()

        return Response({
            'total_revenue': total_revenue,
            'total_bookings': total_bookings,
            'total_users': total_users,
            'active_packages': active_packages
        })
