export default function ProductCard({ icon, title, description, onEnquire }) {
  return (
    <article className="card">
      <div className="placeholder" aria-hidden="true">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <button className="btn" type="button" onClick={() => onEnquire(title)}>Enquire <span aria-hidden="true">↗</span></button>
    </article>
  );
}
