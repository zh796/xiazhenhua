import React from "react";

function LearnedCourses({ courses }) {
  if (courses.length === 0) return <div>暂无已学习课程</div>;
  return (
    <div className="course-list">
      {courses.map(course => (
        <div className="card" key={course.id}>
          <h3>{course.title}</h3>
          <p>{course.desc}</p>
          <span style={{color: '#388e3c'}}>已学习</span>
        </div>
      ))}
    </div>
  );
}

export default LearnedCourses;
