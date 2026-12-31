import { useState } from "react";
export const Ticker = ({ footer = false }) => {
  const [paused, toggle] = useState(false);
  return (
    <button
      className={footer ? "strip footer-strip" : "strip"}
      aria-label={
        (paused ? "Resume " : "Pause ") +
        (footer ? "footer ticker" : "scrolling skills")
      }
      aria-pressed={paused}
      onClick={() => toggle(!paused)}
    >
      <span aria-hidden>
        {[0, 1].map((i) => (
          <span key={i}>
            {Array.from({ length: 3 }, (_, n) => (
              <i key={n}>
                {footer
                  ? "Let’s connect　 ✳　 Subhasish Bose　 ✳　 Engineering & Design　 ✳　 "
                  : "Electrical Engineering　 ✳　 UX/UI Design　 ✳　 Project Management　 ✳　 Renewable Energy　 ✳　 Automation　 ✳　 "}
              </i>
            ))}
          </span>
        ))}
      </span>
    </button>
  );
};
