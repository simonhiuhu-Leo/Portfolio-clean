import { useParams } from "react-router-dom";

function ProjectDetails({ projects }) {
  const { id } = useParams();

  const project = projects.find((p) => p.id === Number(id));

  if (!project) return <h2>Project not found</h2>;

  return (
    <div>
      <h2>{project.title}</h2>
      <p>{project.description}</p>
    </div>
  );
}

export default ProjectDetails;