import { useState, useEffect } from "react";

export function useFetchCourses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    // Simulate fetching from mock API
    fetch("/api/courses")
      .then((res) => res.json())
      .then(setCourses)
      .catch(() => setCourses([]));
  }, []);

  return courses;
}
