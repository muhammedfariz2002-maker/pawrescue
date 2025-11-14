from rest_framework import serializers
from .models import AbondonedPetReport, RescuedPet, Testimonial, ContactMessage, TeamMember
from django.contrib.auth.models import User

class AbondonedPetReportSerializer(serializers.ModelSerializer):
    class Meta:
        model = AbondonedPetReport
        fields = '__all__'

class RescuedPetSerializer(serializers.ModelSerializer):
    class Meta:
        model = RescuedPet
        fields = '__all__'

class TestimonialSerializer(serializers.ModelSerializer):
    class Meta:
        model = Testimonial
        fields = '__all__'

class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = '__all__'

class TeamMemberSerializer(serializers.ModelSerializer):
    class Meta:
        model = TeamMember
        fields = '__all__'

class UserSignupSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ('username', 'email', 'password')

    def create(self, validated_data):
        user = User(
            username=validated_data['username'],
            email=validated_data['email']
        )
        user.set_password(validated_data['password'])
        user.is_active = False  # admin approval
        user.save()
        return user
