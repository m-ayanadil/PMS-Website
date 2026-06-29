import random


from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.core.mail import send_mail
from django.contrib.auth.models import User

from .models import OTP
from .serializers import RegisterSerializer , OTPSerializer


@api_view(['POST'])
def registerApiView(request):
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        user.is_active = False
        user.save()

        otp = str(random.randint(100000 , 999999))
        OTP.objects.create(
            user=user,
            otp=otp,
        )

        send_mail(
            subject='OTP Verification',
            message=f'Yout OTP is {otp}',
            from_email='m.ayan@iak.ngo',
            recipient_list=[user.email],
            fail_silently=False
        )

        return Response({'message':'OTP Sent Successfully'},status=status.HTTP_201_CREATED)
    return Response(serializer.errors , status=status.HTTP_400_BAD_REQUEST)




@api_view(['POST'])
def OTPVerificationAPIView(request):
    serializer = OTPSerializer(data=request.data)
    if serializer.is_valid():
        email = serializer.validated_data['email']
        otp = serializer.validated_data['otp']

        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            return Response({'error':'User not found.'},status=status.HTTP_404_NOT_FOUND)
        
        try:
            otp_obj = OTP.objects.get(user=user)
        except OTP.DoesNotExist:
            return Response({'error':'OTP not found.'},status=status.HTTP_404_NOT_FOUND)
        
        if otp_obj.otp != otp:
            return Response({'error':'Invalid OTP'},status=status.HTTP_400_BAD_REQUEST)
        
        user.is_active = True
        user.save()

        otp_obj.is_verify = True
        otp_obj.save()

        return Response({'message':'OTP Verification Successfully.'},status=status.HTTP_200_OK)
    
    return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)