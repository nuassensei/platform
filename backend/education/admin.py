from django.contrib import admin

from .models import Assignment, Course, Lesson, StudentApplication


admin.site.register(Course)
admin.site.register(Lesson)
admin.site.register(Assignment)
admin.site.register(StudentApplication)
