import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

export default function CourseDetail() {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    // Fetch course details from mock API
    fetch(`/api/courses/${courseId}`)
      .then((res) => res.json())
      .then(setCourse)
      .catch(() => setCourse(null));
  }, [courseId]);

  if (!course) return <div>Loading course details...</div>;

  return (
    <div>
      <h2>{course.title}</h2>
      <p>Instructor: {course.instructor || "No instructor assigned"}</p>
      <p>Price: ₹{course.price}</p>
      <h3>Lessons</h3>
      <ul>
        {course.lessons?.map((lesson) => (
          <li key={lesson.id}>
            <Link to={`/courses/${courseId}/lessons/${lesson.id}`}>{lesson.title}</Link>
          </li>
        ))}
      </ul>
      <Link to="/courses">Back to Courses</Link>
    </div>
  );
}
