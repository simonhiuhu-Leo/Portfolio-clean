import { useState } from "react";

import Navbar from "./Navbar";

import "./App.css";

function App() {
  const [projects, setProjects] = useState([
    { id: 1, title: "Portfolio Website", description: "Built with React" },
    { id: 2, title: "Todo App", description: "Task manager app" },
    { id: 3, title: "Weather App", description: "Check current weather" },
  ]);

  const addProject = (title, description) => {
    setProjects([...projects, { 
      id: Date.now(), 
      title, 
      description 
    }]);
  };

  return (
    <div>
      <Navbar />

      <div>
        <h1>My Projects </h1>
        

        {/* Project List - props demo */}
        <div>
          {projects.map((project) => (
            <div key={project.id}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <hr />
            </div>
          ))}
        </div>

        {/* Add Form - state + events */}
        <div>
          <h2>Add Project</h2>
          <input 
            type="text" 
            placeholder="Project title" 
            id="title" 
            onChange={(e) => {/* state would go here */}}
          />
          <br />
          <textarea 
            placeholder="Description" 
            id="desc"
          />
          <br />
          <button 
            type="button" 
            onClick={() => {
              const title = document.getElementById('title').value;
              const desc = document.getElementById('desc').value;
              if (title) addProject(title, desc);
            }}
          >Add Project</button>
        </div>
      </div>
    </div>
  );
}

export default App;
