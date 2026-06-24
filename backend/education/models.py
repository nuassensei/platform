from django.db import models


class Course(models.Model):
    title = models.CharField(max_length=120)
    subject = models.CharField(max_length=80)
    progress = models.PositiveIntegerField(default=0)
    total_lessons = models.PositiveIntegerField(default=0)

    def __str__(self) -> str:
        return self.title


class Lesson(models.Model):
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name="lessons")
    title = models.CharField(max_length=120)
    scheduled_at = models.DateTimeField()
    duration_minutes = models.PositiveIntegerField(default=45)
    teacher = models.CharField(max_length=80)

    def __str__(self) -> str:
        return self.title


class Assignment(models.Model):
    lesson = models.ForeignKey(Lesson, on_delete=models.CASCADE, related_name="assignments")
    title = models.CharField(max_length=120)
    due_date = models.DateField()
    is_completed = models.BooleanField(default=False)

    def __str__(self) -> str:
        return self.title


class StudentApplication(models.Model):
    full_name = models.CharField(max_length=120)
    email = models.EmailField()
    grade = models.CharField(max_length=20)
    goal = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:
        return self.full_name
