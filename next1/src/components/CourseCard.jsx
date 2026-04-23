function CourseCard({ id, title, desc, onLearn, onDelete }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{desc}</p>
      <button onClick={() => onLearn(title, id)}>学习</button>
      <button onClick={() => onDelete(id)}>删除</button>
    </div>
  );
}
export default CourseCard;
