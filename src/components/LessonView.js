import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

export default function LessonView() {
  const { courseId, lessonId } = useParams();
  const [lesson, setLesson] = useState(null);

  useEffect(() => {
    fetch(`/api/courses/${courseId}/lessons/${lessonId}`)
      .then((res) => res.json())
      .then(setLesson)
      .catch(() => setLesson(null));
  }, [courseId, lessonId]);

  if (!lesson) return <div>Loading lesson...</div>;

  return (
    <div>
      <h2>{lesson.title}</h2>
      <div dangerouslySetInnerHTML={{ __html: lesson.content }} />
      <Link to={`/courses/${courseId}`}>Back to Course</Link>
    </div>
  );
}
