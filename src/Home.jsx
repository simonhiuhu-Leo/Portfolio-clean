import { Link } from "react-router-dom";

function Home({ projects }) {
  return (
    <div>
      <h1>All Projects</h1>

      {projects.map((project) => (
        <div key={project.id}>
          <h3>{project.title}</h3>
          <p>{project.description}</p>

          <Link to={`/project/${project.id}`}>View Details</Link>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default Home;