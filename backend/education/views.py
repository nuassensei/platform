import json
from datetime import date, timedelta

from django.http import JsonResponse
from django.utils import timezone
from django.utils.decorators import method_decorator
from django.views import View
from django.views.decorators.csrf import csrf_exempt

from .models import Assignment, Course, Lesson, StudentApplication


def seed_demo_data() -> None:
    if Course.objects.exists():
        return

    courses = [
        Course.objects.create(
            title="Mathematics Sprint",
            subject="Algebra",
            progress=72,
            total_lessons=18,
        ),
        Course.objects.create(
            title="English for Exams",
            subject="English",
            progress=54,
            total_lessons=16,
        ),
        Course.objects.create(
            title="Python Basics",
            subject="Programming",
            progress=38,
            total_lessons=12,
        ),
    ]

    now = timezone.now()
    lessons = [
        Lesson.objects.create(
            course=courses[0],
            title="Quadratic Equations",
            scheduled_at=now + timedelta(days=1, hours=2),
            duration_minutes=60,
            teacher="Aruzhan S.",
        ),
        Lesson.objects.create(
            course=courses[1],
            title="Reading Practice",
            scheduled_at=now + timedelta(days=2, hours=1),
            duration_minutes=50,
            teacher="Madi K.",
        ),
        Lesson.objects.create(
            course=courses[2],
            title="Functions and Loops",
            scheduled_at=now + timedelta(days=3, hours=3),
            duration_minutes=70,
            teacher="Ainur B.",
        ),
    ]

    Assignment.objects.create(
        lesson=lessons[0],
        title="Solve 10 equation tasks",
        due_date=date.today() + timedelta(days=2),
        is_completed=False,
    )
    Assignment.objects.create(
        lesson=lessons[1],
        title="Write a short essay",
        due_date=date.today() + timedelta(days=3),
        is_completed=True,
    )
    Assignment.objects.create(
        lesson=lessons[2],
        title="Build a number guessing game",
        due_date=date.today() + timedelta(days=5),
        is_completed=False,
    )


class OverviewView(View):
    def get(self, request):
        seed_demo_data()

        courses = list(Course.objects.all().order_by("id"))
        lessons = list(Lesson.objects.select_related("course").order_by("scheduled_at")[:3])
        assignments = list(
            Assignment.objects.select_related("lesson", "lesson__course").order_by("due_date")[:4]
        )

        data = {
            "student": {
                "name": "Aruzhan",
                "track": "Middle school growth path",
                "streak_days": 9,
            },
            "stats": {
                "courses": len(courses),
                "lessons_this_week": Lesson.objects.count(),
                "homework_done": Assignment.objects.filter(is_completed=True).count(),
            },
            "courses": [
                {
                    "id": course.id,
                    "title": course.title,
                    "subject": course.subject,
                    "progress": course.progress,
                    "totalLessons": course.total_lessons,
                }
                for course in courses
            ],
            "lessons": [
                {
                    "id": lesson.id,
                    "title": lesson.title,
                    "course": lesson.course.title,
                    "teacher": lesson.teacher,
                    "scheduledAt": lesson.scheduled_at.isoformat(),
                    "durationMinutes": lesson.duration_minutes,
                }
                for lesson in lessons
            ],
            "assignments": [
                {
                    "id": assignment.id,
                    "title": assignment.title,
                    "course": assignment.lesson.course.title,
                    "dueDate": assignment.due_date.isoformat(),
                    "isCompleted": assignment.is_completed,
                }
                for assignment in assignments
            ],
        }
        return JsonResponse(data)


@method_decorator(csrf_exempt, name="dispatch")
class ApplicationCreateView(View):
    def post(self, request):
        try:
            payload = json.loads(request.body.decode("utf-8"))
        except json.JSONDecodeError:
            return JsonResponse({"error": "Invalid JSON"}, status=400)

        required_fields = ["fullName", "email", "grade", "goal"]
        missing_fields = [field for field in required_fields if not payload.get(field)]
        if missing_fields:
            return JsonResponse(
                {"error": f"Missing fields: {', '.join(missing_fields)}"},
                status=400,
            )

        application = StudentApplication.objects.create(
            full_name=payload["fullName"].strip(),
            email=payload["email"].strip(),
            grade=payload["grade"].strip(),
            goal=payload["goal"].strip(),
        )

        return JsonResponse(
            {
                "message": "Application submitted successfully",
                "applicationId": application.id,
            },
            status=201,
        )
