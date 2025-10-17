from django.urls import path
from .views import student_list, delete_student

urlpatterns = [
    path('students/', student_list),
    path('students/<int:pk>/delete/', delete_student),
]
