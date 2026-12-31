import { work } from "../data";
import { Cpu, PanelsTopLeft, Sun } from "lucide-react";
export const Work = () => (
  <section id="Work">
    <small>01 / Practice</small>
    <h2>
      Selected <em>work</em>
    </h2>
    <div className="projects">
      {work.map(([tag, title, body], i) => {
        const Icon = [Cpu, PanelsTopLeft, Sun][i];
        return (
          <article
            key={tag}
            onPointerMove={(e) => {
              if (
                e.pointerType !== "mouse" ||
                matchMedia("(prefers-reduced-motion: reduce)").matches
              )
                return;
              const el = e.currentTarget,
                box = el.getBoundingClientRect();
              el.style.transform =
                "perspective(950px) rotateX(" +
                (0.5 - (e.clientY - box.top) / box.height) * 7 +
                "deg) rotateY(" +
                ((e.clientX - box.left) / box.width - 0.5) * 7 +
                "deg)";
            }}
            onPointerLeave={(e) => (e.currentTarget.style.transform = "")}
          >
            <Icon />
            <small>{tag}</small>
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        );
      })}
    </div>
  </section>
);
