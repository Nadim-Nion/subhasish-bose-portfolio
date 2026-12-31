import type { Job } from "../types";

export const RecordsExperience = ({
  title,
  label,
  rows,
}: {
  title: string;
  label: string;
  rows: Job[];
}) => (
  <section id={title} className="records">
    <div>
      <small>{label}</small>
      <h2>{title}</h2>
    </div>

    <div>
      <span className="rail" aria-hidden="true" />
      <span className="sr-only">{title}</span>

      {rows.map(
        ({
          duration,
          position,
          company,
          location,
          responsibilities,
        }) => (
          <article
            key={`${company}-${duration}`}
            className="experience-item"
          >
            <i>{duration}</i>

            <h3>{position}</h3>

            <strong>{company}</strong>

            <div className="experience-location">
              {location}
            </div>

            <ul className="experience-list">
              {responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ),
      )}
    </div>
  </section>
);
