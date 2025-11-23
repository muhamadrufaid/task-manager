from django.db import models
from django.contrib.auth.models import User


class Task(models.Model):
    CATEGORY_CHOICES = [
        ('work', 'Work'),
        ('food', 'Food'),
        ('music', 'Music'),
        ('health', 'Health'),
        ('task', 'Task'),
        ('others', 'Others'),
    ]

    user = models.ForeignKey(User, related_name='tasks', on_delete=models.CASCADE)
    title = models.CharField(max_length=200)
    description = models.TextField(null=True, blank=True)
    due_date = models.DateField()
    category = models.CharField(
        max_length=10, 
        choices=CATEGORY_CHOICES,
        default='task', 
    )
    completed = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True) 
    updated_at = models.DateTimeField(auto_now=True)   

    def __str__(self):
        return self.title
