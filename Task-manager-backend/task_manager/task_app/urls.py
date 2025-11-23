from django.urls import path, include
from rest_framework.routers import DefaultRouter
from task_app import views
from .views import SignUpView,LoginView

from .views import TaskViewSet, TasksDueTodayCountView


router = DefaultRouter()
router.register('tasks', views.TaskViewSet, basename='task')

urlpatterns = [
    path('', include(router.urls)),
    path('signup/', SignUpView.as_view(), name='signup'),
    path('login/', LoginView.as_view(), name='signup'),
    path('tasks_due_today_count/', TasksDueTodayCountView.as_view(), name='tasks_due_today_count'),
]
