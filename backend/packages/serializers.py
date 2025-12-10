from rest_framework import serializers
from .models import TourPackage, PackageImage

class PackageImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = PackageImage
        fields = ('id', 'image')

class TourPackageSerializer(serializers.ModelSerializer):
    images = PackageImageSerializer(many=True, read_only=True)
    uploaded_images = serializers.ListField(
        child=serializers.ImageField(allow_empty_file=False, use_url=False),
        write_only=True,
        required=False
    )

    class Meta:
        model = TourPackage
        fields = '__all__'

    def create(self, validated_data):
        uploaded_images = validated_data.pop('uploaded_images', [])
        package = TourPackage.objects.create(**validated_data)
        for image in uploaded_images:
            PackageImage.objects.create(package=package, image=image)
        return package
