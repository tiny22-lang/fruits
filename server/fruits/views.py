from rest_framework import viewsets
from fruits.models import Fruit
from fruits.serializers import FruitSerializers

# Create your views here.

class fruitView(viewsets.ModelViewSet):
    queryset = Fruit.objects.all()
    serializer_class = FruitSerializers