from rest_framework import serializers
from fruits.models import Fruit

class FruitSerializers(serializers.ModelSerializer):
    class Meta:
        model = Fruit
        fields = '__all__'