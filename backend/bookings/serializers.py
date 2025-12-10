from rest_framework import serializers
from .models import Booking

class BookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Booking
        fields = '__all__'
        read_only_fields = ('user', 'total_amount', 'status', 'created_at')

    def create(self, validated_data):
        user = self.context['request'].user
        package = validated_data['package']
        number_of_people = validated_data['number_of_people']
        total_amount = package.price_per_person * number_of_people
        
        booking = Booking.objects.create(
            user=user,
            total_amount=total_amount,
            **validated_data
        )
        return booking
