import React, { useContext, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useParams } from "react-router-dom";

import { UserProvider, UserContext } from "./context/UserContext";
import  CoursesPage  from "./components/CoursesPage";
import CourseDetail from "./components/CourseDetail";
import LessonView from "./components/LessonView";
import {Login} from "./components/Login";
import ProfilePage from "./components/ProfilePage";

function RequireAuth({ children }) {
  const { user } = useContext(UserContext);
  return user ? children : <Navigate to="/login" />;
}

function App() {
  const { user } = useContext(UserContext);

  useEffect(() => {
    document.title = user ? `Welcome, ${user.name}` : "Online Course Platform";
  }, [user]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<CoursesPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/courses/:courseId" element={<CourseDetail />} />
        <Route path="/courses/:courseId/lessons/:lessonId" element={<LessonView />} />
        <Route path="/profile" element={<RequireAuth><ProfilePage /></RequireAuth>} />
      </Routes>
    </Router>
  );
}

export default function Root() {
  return (
    <UserProvider>
      <App />
    </UserProvider>
  );
}
