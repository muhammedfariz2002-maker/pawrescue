from rest_framework import viewsets, status
from rest_framework.response import Response
from .models import AbondonedPetReport, RescuedPet, Testimonial, ContactMessage, TeamMember
from .serializer import (AbondonedPetReportSerializer, RescuedPetSerializer,
                         TestimonialSerializer, ContactMessageSerializer,
                            TeamMemberSerializer, UserSignupSerializer)
from django.contrib.auth.models import User


class AbondonedPetReportViewSet(viewsets.ModelViewSet):
    queryset = AbondonedPetReport.objects.all()
    serializer_class = AbondonedPetReportSerializer

class RescuedPetViewSet(viewsets.ModelViewSet):
    queryset = RescuedPet.objects.all()
    serializer_class = RescuedPetSerializer

class TestimonialViewSet(viewsets.ModelViewSet):
    queryset = Testimonial.objects.all()
    serializer_class = TestimonialSerializer

class ContactMessageViewSet(viewsets.ModelViewSet):
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer

class TeamMemberViewSet(viewsets.ModelViewSet):
    queryset = TeamMember.objects.all()
    serializer_class = TeamMemberSerializer


class UserSignupViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSignupSerializer

    def create(self, request):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response({"detail": "User created successfully, pending admin approval."}, status=status.HTTP_201_CREATED)
