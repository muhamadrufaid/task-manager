from rest_framework import serializers
from task_app.models import Task

class TaskSerializer(serializers.ModelSerializer):
    # You don't need to manually handle the category field as it's already a choice field in the model
    class Meta:
        model = Task
        fields = ['id', 'title', 'description', 'due_date', 'category', 'completed', 'created_at', 'updated_at']
        read_only_fields = ['created_at', 'updated_at']

