from django.db import models

# Create your models here.

class Fruit(models.Model):
    image = models.ImageField(upload_to='uploads/images', blank=False, null=False)
    name = models.CharField(max_length=50, blank=False, null=False)
    price = models.DecimalField(max_digits=6, decimal_places=2, blank=False, null=False)
    category = models.CharField(max_length=50, blank=True, null=True)