import { useState } from "react";

export default function ProjectForm({ onAddProject }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Add the project, then clear the form
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddProject({ title: title.trim(), description: description.trim() });
    setTitle("");
    setDescription("");
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Add Project</h2>
      <label htmlFor="title">Title</label>
      <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <label htmlFor="desc">Description</label>
      <textarea id="desc" rows="3" value={description}
        onChange={(e) => setDescription(e.target.value)} />
      <button type="submit">Add</button>
    </form>
  );
}