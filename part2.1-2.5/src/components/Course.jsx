const Header = ({ course }) => {
  console.log("Header toimii");
  return <div>{course.name}</div>;
};

const Content = ({ course }) => {
  return (
    <div>
      {course.parts.map((x) => (
        <Part key={x.id} part={x.name} exercise={x.exercises} />
      ))}
    </div>
  );
};

const Part = ({ part, exercise }) => {
  console.log("Part toimii");
  return (
    <p>
      {part} {exercise}
    </p>
  );
};

const Total = ({ course }) => {
  /* 
  const total = course.parts.reduce((sum, part) => {
    console.log("Show reduce", sum, part);
    return sum + part.exercises;
  }, 0);
  */
  return (
    <p>
      Number of exercises{" "}
      {course.parts.reduce((sum, parts) => sum + parts.exercises, 0)}
    </p>
  );
};

const Course = ({ course }) => {
  const allCourses = course.map((x) => (
    <div key={x.id}>
      <h1>
        <Header course={x} />
      </h1>
      <Content course={x} />
      <Total course={x} />
    </div>
  ));
  return <div>{allCourses}</div>;
};

export default Course;
