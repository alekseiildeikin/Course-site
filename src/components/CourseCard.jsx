function CourseCard({ title, description, duration, price, category, instructor }) {
  return (
    <article className="course-card">
      <span className="CourseCategory">{category}</span>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="CourseDetails">
        <p>Duration: {duration}</p>
        <p>Instructor: {instructor}</p>
        <p className="CoursePrice">{price}</p>
      </div>
    </article>
  );
}

export default CourseCard;