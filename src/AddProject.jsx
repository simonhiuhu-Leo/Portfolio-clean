import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddProject({ addProject }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    addProject({ title, description });

    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Project</h2>

      <input
        type="text"
        placeholder="Title"
        onChange={(e) => setTitle(e.target.value)}
        value={title}
      />
      <br /><br />
      <textarea
        placeholder="Description"
        onChange={(e) => setDescription(e.target.value)}
        value={description}
      />
      <br /><br />
      <br /><br />

      <button type="submit">Add</button>
    </form>
  );
}

export default AddProject;