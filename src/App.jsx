import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./Navbar";
import Home from "./Home";
import AddProject from "./AddProject";
import ProjectDetails from "./assets/ProjectDetails";

import "./App.css";

function App() {
  const [projects, setProjects] = useState([
    { id: 1, title: "Portfolio Website", description: "Built with React" },
    { id: 2, title: "Todo App", description: "Task manager app" },
    { id: 3, title: "Weather App", description: "Check current weather" },
  ]);

  const addProject = (project) => {
    setProjects([...projects, { ...project, id: Date.now() }]);
  };

  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home projects={projects} />} />
        <Route path="/add" element={<AddProject addProject={addProject} />} />
        <Route
          path="/project/:id"
          element={<ProjectDetails projects={projects} />}
        />
      </Routes>
    </Router>
  );
}

export default App;