from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (AbondonedPetReportViewSet, RescuedPetViewSet,
                    TestimonialViewSet, ContactMessageViewSet,
                    TeamMemberViewSet, UserSignupViewSet)
router = DefaultRouter()
router.register(r'abandoned-pet-reports', AbondonedPetReportViewSet)
router.register(r'rescued-pets', RescuedPetViewSet)
router.register(r'testimonials', TestimonialViewSet)
router.register(r'contact-messages', ContactMessageViewSet)
router.register(r'team-members', TeamMemberViewSet)
router.register(r'user-signup', UserSignupViewSet)
urlpatterns = [
    path('', include(router.urls)),
]