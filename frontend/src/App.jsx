import { useEffect, useState } from "react";

const fallbackData = {
  student: {
    name: "Aruzhan",
    track: "Middle school growth path",
    streak_days: 9,
  },
  stats: {
    courses: 3,
    lessons_this_week: 3,
    homework_done: 1,
  },
  courses: [
    { id: 1, title: "Mathematics Sprint", subject: "Algebra", progress: 72, totalLessons: 18 },
    { id: 2, title: "English for Exams", subject: "English", progress: 54, totalLessons: 16 },
    { id: 3, title: "Python Basics", subject: "Programming", progress: 38, totalLessons: 12 },
  ],
  lessons: [
    {
      id: 1,
      title: "Quadratic Equations",
      course: "Mathematics Sprint",
      teacher: "Aruzhan S.",
      scheduledAt: new Date().toISOString(),
      durationMinutes: 60,
    },
    {
      id: 2,
      title: "Reading Practice",
      course: "English for Exams",
      teacher: "Madi K.",
      scheduledAt: new Date(Date.now() + 86400000).toISOString(),
      durationMinutes: 50,
    },
  ],
  assignments: [
    { id: 1, title: "Solve 10 equation tasks", course: "Mathematics Sprint", dueDate: "2026-06-26", isCompleted: false },
    { id: 2, title: "Write a short essay", course: "English for Exams", dueDate: "2026-06-27", isCompleted: true },
  ],
};

const initialForm = {
  fullName: "",
  email: "",
  grade: "",
  goal: "",
};

function formatLessonDate(value) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export default function App() {
  const [overview, setOverview] = useState(fallbackData);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("");

  useEffect(() => {
    async function loadOverview() {
      try {
        const response = await fetch("http://127.0.0.1:8000/api/overview/");
        if (!response.ok) {
          throw new Error("API unavailable");
        }
        const data = await response.json();
        setOverview(data);
      } catch {
        setOverview(fallbackData);
      } finally {
        setLoading(false);
      }
    }

    loadOverview();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("Sending...");

    try {
      const response = await fetch("http://127.0.0.1:8000/api/applications/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Submission failed");
      }

      setForm(initialForm);
      setStatus("Application sent successfully.");
    } catch (error) {
      setStatus(error.message || "Could not submit the form.");
    }
  }

  return (
    <div className="page-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">BI Education demo platform</p>
          <h1>Student dashboard for lessons, homework and registration</h1>
          <p className="hero-copy">
            A compact EdTech MVP built with React and Django to reflect real internship tasks:
            personal account, classes, homework and adaptive interface work.
          </p>
        </div>
        <div className="hero-card">
          <span>Current student</span>
          <strong>{overview.student.name}</strong>
          <p>{overview.student.track}</p>
          <div className="streak-pill">{overview.student.streak_days} day learning streak</div>
        </div>
      </header>

      <section className="stats-grid">
        <article className="stat-card">
          <span>Courses</span>
          <strong>{overview.stats.courses}</strong>
        </article>
        <article className="stat-card">
          <span>Lessons this week</span>
          <strong>{overview.stats.lessons_this_week}</strong>
        </article>
        <article className="stat-card">
          <span>Homework done</span>
          <strong>{overview.stats.homework_done}</strong>
        </article>
      </section>

      <main className="content-grid">
        <section className="panel">
          <div className="panel-heading">
            <h2>Courses</h2>
            <span>{loading ? "Loading..." : "Live overview"}</span>
          </div>
          <div className="course-list">
            {overview.courses.map((course) => (
              <article className="course-card" key={course.id}>
                <div className="course-head">
                  <div>
                    <h3>{course.title}</h3>
                    <p>{course.subject}</p>
                  </div>
                  <strong>{course.progress}%</strong>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${course.progress}%` }} />
                </div>
                <small>{course.totalLessons} lessons in track</small>
              </article>
            ))}
          </div>
        </section>

        <section className="panel">
          <div className="panel-heading">
            <h2>Upcoming lessons</h2>
            <span>Nearest sessions</span>
          </div>
          <div className="lesson-list">
            {overview.lessons.map((lesson) => (
              <article className="lesson-card" key={lesson.id}>
                <h3>{lesson.title}</h3>
                <p>{lesson.course}</p>
                <div className="lesson-meta">
                  <span>{lesson.teacher}</span>
                  <span>{formatLessonDate(lesson.scheduledAt)}</span>
                  <span>{lesson.durationMinutes} min</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="panel">
          <div className="panel-heading">
            <h2>Homework</h2>
            <span>Assignments</span>
          </div>
          <div className="assignment-list">
            {overview.assignments.map((assignment) => (
              <article className="assignment-card" key={assignment.id}>
                <div>
                  <h3>{assignment.title}</h3>
                  <p>{assignment.course}</p>
                </div>
                <div className="assignment-side">
                  <span>{assignment.dueDate}</span>
                  <strong className={assignment.isCompleted ? "done" : "todo"}>
                    {assignment.isCompleted ? "Done" : "In progress"}
                  </strong>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="panel form-panel">
          <div className="panel-heading">
            <h2>Registration form</h2>
            <span>Lead capture</span>
          </div>
          <form className="application-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Full name"
              value={form.fullName}
              onChange={(event) => setForm({ ...form, fullName: event.target.value })}
            />
            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
            />
            <input
              type="text"
              placeholder="Grade"
              value={form.grade}
              onChange={(event) => setForm({ ...form, grade: event.target.value })}
            />
            <textarea
              rows="5"
              placeholder="Why do you want to study here?"
              value={form.goal}
              onChange={(event) => setForm({ ...form, goal: event.target.value })}
            />
            <button type="submit">Send application</button>
            {status ? <p className="form-status">{status}</p> : null}
          </form>
        </section>
      </main>
    </div>
  );
}
