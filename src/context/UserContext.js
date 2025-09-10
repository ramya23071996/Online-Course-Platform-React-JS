import React, { createContext, useState } from "react";

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [enrolledCourses, setEnrolledCourses] = useState([]);

  const enroll = (courseId) => {
    setEnrolledCourses([...enrolledCourses, courseId]);
  };

  return (
    <UserContext.Provider value={{ user, setUser, enrolledCourses, enroll }}>
      {children}
    </UserContext.Provider>
  );
}
