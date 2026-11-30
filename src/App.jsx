import { useState } from "react";
import Header from "./components/Header";
import ProjectForm from "./components/ProjectForm";
import SearchBar from "./components/SearchBar";
import ProjectList from "./components/ProjectList";

export default function App() {
  const [projects, setProjects] = useState([
    { id: 1, title: "Project 1", description: "Description of the project" },
    { id: 2, title: "Project 2", description: "Description of the project" },
    { id: 3, title: "Project 3", description: "Description of the project" },
  ]);
  const [search, setSearch] = useState("");

  // Add a new project with a unique id
  const addProject = (project) =>
    setProjects([...projects, { ...project, id: Date.now() }]);

  // Case-insensitive filter by title
  const filtered = projects.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <Header />
      <ProjectForm onAddProject={addProject} />
      <section className="card">
        <SearchBar search={search} onSearch={setSearch} />
        <ProjectList projects={filtered} />
      </section>
    </div>
  );
}