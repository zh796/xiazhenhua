import CourseCard from "./CourseCard";

function CourseList({ courses, onLearn, onDelete }) {
  if (courses.length === 0) return <div>暂无课程</div>;
  return (
    <div className="course-list">
      {courses.map(course => (
        <CourseCard
          key={course.id}
          id={course.id}
          title={course.title}
          desc={course.desc}
          onLearn={onLearn}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
export default CourseList;
