import React, { useContext } from "react";
import CourseCard from "./CourseCard";
import { UserContext } from "../context/UserContext";
import { useFetchCourses } from "../hooks/useFetchCourses";

export default function CoursesPage() {
  // Fetch courses from custom hook or fallback to demo data
  const fetchedCourses = useFetchCourses();
  const courses = fetchedCourses.length ? fetchedCourses : [
    {
      id: "1",
      title: "React Basics",
      price: 499,
      instructor: "John Doe",
      lessons: [{ id: "101", title: "Introduction to React" }]
    },
    {
      id: "2",
      title: "Advanced React",
      price: 999,
      instructor: "",
      lessons: [{ id: "201", title: "Hooks in Depth" }, { id: "202", title: "Context API" }]
    }
  ];

  const { enrolledCourses, enroll } = useContext(UserContext);

  return (
    <>
      {courses.map((course) => (
        <React.Fragment key={course.id}>
          <CourseCard
            course={course}
            enrolled={enrolledCourses.includes(course.id)}
            onEnroll={enroll}
          />
          <ul>
            {course.lessons?.map((lesson) => (
              <li key={lesson.id}>{lesson.title}</li>
            ))}
          </ul>
        </React.Fragment>
      ))}
    </>
  );
}
