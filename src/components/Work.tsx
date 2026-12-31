import { work } from "../data";
import { Plus } from "lucide-react";
export const Work = () => (
  <section id="Work">
    <small>01 / Practice</small>
    <h2>Selected work</h2>
    {work.map(([tag, title, body], i) => (
      <details key={tag} open={!i}>
        <summary>
          <i>{tag}</i>
          <h3>{title}</h3>
          <Plus />
        </summary>
        <p>{body}</p>
      </details>
    ))}
  </section>
);
