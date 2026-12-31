import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, MapPin } from "lucide-react";
import { jobs } from "../data";

export const Experience = () => {
  const [expanded, setExpanded] = useState<number[]>([]);
  const reduceMotion = useReducedMotion();

  const toggleExperience = (index: number) => {
    setExpanded((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index],
    );
  };

  return (
    <section id="Experience" className="records">
      <div>
        <small>02 / Career</small>
        <h2>Experience</h2>
      </div>

      <div>
        {jobs.map(
          (
            {
              duration,
              position,
              company,
              location,
              responsibilities,
            },
            index,
          ) => {
            const isExpanded = expanded.includes(index);
            const remaining = responsibilities.length - 3;

            return (
              <article key={company} className="experience-item">
                <i>{duration}</i>

                <h3>{position}</h3>

                <strong>{company}</strong>

                <div className="experience-location">
                  <MapPin size={16} aria-hidden="true" />
                  {location}
                </div>

                <ul className="experience-list">
                  {responsibilities.slice(0, 3).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div id={`responsibilities-${index}`}>
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: reduceMotion ? 0 : 0.3,
                          ease: "easeInOut",
                        }}
                        className="overflow-hidden"
                      >
                        <ul className="experience-list extra-list">
                          {responsibilities.slice(3).map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {remaining > 0 && (
                  <button
                    type="button"
                    className="experience-toggle"
                    onClick={() => toggleExperience(index)}
                    aria-expanded={isExpanded}
                    aria-controls={`responsibilities-${index}`}
                  >
                    {isExpanded
                      ? "Show less"
                      : `Show ${remaining} more responsibilities`}

                    <ChevronDown
                      size={17}
                      aria-hidden="true"
                      className={isExpanded ? "rotate-180" : ""}
                    />
                  </button>
                )}
              </article>
            );
          },
        )}
      </div>
    </section>
  );
};