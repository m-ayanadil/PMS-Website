from django.urls import path
from .views import registerApiView , OTPVerificationAPIView


urlpatterns = [
    path('register/' , registerApiView ),
    path('verify-otp/' , OTPVerificationAPIView),
]