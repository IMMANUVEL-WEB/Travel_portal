from rest_framework import serializers
from .models import Review

class ReviewSerializer(serializers.ModelSerializer):
    user_email = serializers.ReadOnlyField(source='user.email')

    class Meta:
        model = Review
        fields = '__all__'
        read_only_fields = ('user', 'created_at')

    def create(self, validated_data):
        # User is already set by perform_create in the view
        review = Review.objects.create(**validated_data)
        return review
