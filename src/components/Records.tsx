export const Records = ({
  title,
  label,
  rows,
}: {
  title: string;
  label: string;
  rows: string[][];
}) => (
  <section id={title} className="records">
    <div>
      <small>{label}</small>
      <h2>{title}</h2>
    </div>
    <div>
      {rows.map(([date, name, place, body]) => (
        <article key={name}>
          <i>{date}</i>
          <h3>{name}</h3>
          <strong>{place}</strong>
          <p>{body}</p>
        </article>
      ))}
    </div>
  </section>
);
