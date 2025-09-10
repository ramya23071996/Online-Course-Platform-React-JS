import React from "react";

function CourseCard({
  course: { id, title, price, instructor = "No instructor assigned" },
  enrolled,
  onEnroll,
}) {
  return (
    <div style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
      <h3>{title}</h3>
      <p>Price: ₹{price}</p>
      <p>Instructor: {instructor}</p>
      {!enrolled && <button onClick={() => onEnroll(id)}>Enroll Now</button>}
      {enrolled && <p>Enrolled</p>}
    </div>
  );
}

CourseCard.defaultProps = {
  course: { instructor: "No instructor assigned" },
};

export default CourseCard;
