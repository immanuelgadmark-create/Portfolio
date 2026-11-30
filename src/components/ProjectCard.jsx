export default function ProjectCard({ title, description, image }) {
  return (
    <article className="project">
      <div className="thumb">{image && <img src={image} alt={title} />}</div>
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
}