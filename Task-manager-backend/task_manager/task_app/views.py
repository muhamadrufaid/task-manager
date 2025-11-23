from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from task_app.models import Task
from task_app.serializers import TaskSerializer
from rest_framework.response import Response
from rest_framework.views import APIView
from django.contrib.auth.models import User
from rest_framework.permissions import AllowAny
from rest_framework import status
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.decorators import action
from django.utils import timezone
from datetime import date


class SignUpView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')
        password_confirm = request.data.get('password_confirm')

        if password != password_confirm:
            return Response({"error": "Passwords do not match"}, status=status.HTTP_400_BAD_REQUEST)

        user = User.objects.create_user(username=username, password=password)
        return Response({"message": "User created successfully"}, status=status.HTTP_201_CREATED)

class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')

        user = authenticate(username=username, password=password)

        if user is not None:
            refresh = RefreshToken.for_user(user)
            return Response({
                'access': str(refresh.access_token),
                'refresh': str(refresh),
            })
        else:
            return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)

class TaskViewSet(viewsets.ModelViewSet):
    # Automatically generates CRUD functionality for the Task model
    queryset = Task.objects.all()
    serializer_class = TaskSerializer
    permission_classes = [IsAuthenticated]  # Only authenticated users can access this

    def get_queryset(self):
        """Filter tasks by the logged-in user"""
        return Task.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        """Automatically associate the task with the logged-in user"""
        serializer.save(user=self.request.user)

    @action(detail=True, methods=['patch'])
    def complete(self, request, pk=None):
        """Toggle the completion status of a task"""
        task = self.get_object()
        task.completed = not task.completed
        task.save()
        return Response({'status': 'success', 'completed': task.completed})
    

    def update(self, request, *args, **kwargs):
        """Override update method to handle partial updates except created_at and updated_at"""
        task = self.get_object()
        
        # Ensure 'created_at' and 'updated_at' are not included in the request
        request_data = request.data.copy()
        if 'created_at' in request_data:
            del request_data['created_at']
        if 'updated_at' in request_data:
            del request_data['updated_at']

        # Handle completed status separately
        if 'completed' in request_data:
            task.completed = request_data['completed']

        # Call the original update method with the filtered data
        return super().update(request, *args, **kwargs)
    
    # Custom method to delete a task
    @action(detail=True, methods=['delete'])
    def delete_task(self, request, pk=None):
        """Delete a task"""
        task = self.get_object()
        task.delete()
        return Response({"message": "Task deleted successfully"}, status=204)
    

class TasksDueTodayCountView(APIView):
    permission_classes = [IsAuthenticated]  # Ensure only authenticated users can access

    def get_queryset(self):
        """Filter tasks by the logged-in user"""
        return Task.objects.filter(user=self.request.user)

    def get(self, request):
        # Get today's date
        today = date.today()

        # Filter tasks where due_date is equal to today's date for the logged-in user
        task_count = Task.objects.filter(user=request.user, due_date=today).count()

        # Return the count of tasks
        return Response({"task_count": task_count})