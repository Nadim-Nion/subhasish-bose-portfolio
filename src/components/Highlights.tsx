import { jobs, degrees, work } from "../data";
import { Ticker } from "./Ticker";
export const Highlights = () => {
  return (
    <>
      <Ticker />
      <div className="stats wrap">
        {[
          [jobs.length, "Professional roles"],
          [degrees.length, "University degrees"],
          [work.length, "Areas of practice"],
        ].map(([count, label]) => (
          <div key={label}>
            <b data-count={count}>{count}</b>
            {label}
          </div>
        ))}
      </div>
    </>
  );
};
