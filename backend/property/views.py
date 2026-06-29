from rest_framework.decorators import api_view , permission_classes
from rest_framework.permissions import IsAuthenticated , AllowAny
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404
from django.db.models import Q
from .models import Property
from .serializers import PropertySerializer


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def PropertyCreate(request):
    serializer = PropertySerializer(data=request.data)
    if serializer.is_valid():
        serializer.save(owner=request.user)
        return Response({'message':'Property Created.','property':serializer.data},status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)



@api_view(['GET'])
@permission_classes([AllowAny])
def PropertyList(request):
    search = request.GET.get('search')

    properties = Property.objects.all()

    if search:
        properties = properties.filter(
            Q(title__icontains=search) |
            Q(address__icontains=search) |
            Q(city__icontains=search) |
            Q(bedrooms__icontains=search)
        )

    serializer = PropertySerializer( properties , many=True )
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([AllowAny])
def PropertyDetail(request , id):
    property_obj = get_object_or_404(Property , id=id)
    serializer = PropertySerializer(property_obj)
    return Response(serializer.data)

    
@api_view(['PUT','PATCH'])
@permission_classes([IsAuthenticated])
def PropertyUpdate(request , id):
    property_obj = get_object_or_404(Property , id=id)

    if property_obj.owner != request.user:
        return Response({'error':'You Are Not Allowed To Update This Property'},status=status.HTTP_403_FORBIDDEN)

    serializer = PropertySerializer(property_obj , data=request.data , partial=True )
    if serializer.is_valid():
        serializer.save()
        return Response({'message':'Property Updated Successfully.'}, status=status.HTTP_200_OK)
    return Response(serializer.errors , status=status.HTTP_400_BAD_REQUEST )
    

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def PropertyDelete(request , id):
    property_obj = get_object_or_404(Property , id=id)

    if property_obj.owner != request.user:
        return Response({'error':'You Are Not Allowed To Delete This Property'},status=status.HTTP_403_FORBIDDEN)

    property_obj.delete()
    return Response({'message':'Delete Successful.'}, status=status.HTTP_204_NO_CONTENT)