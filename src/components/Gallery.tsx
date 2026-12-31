import { useState, useRef } from "react";
import { photos } from "../data";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
export default () => {
  const [i, set] = useState(0),
    ref = useRef<HTMLDialogElement>(null);
  const move = (d: number) =>
    set((n) => (n + d + photos.length) % photos.length);
  return (
    <section id="Gallery">
      <small>04 / Gallery</small>
      <h2>In the field & on campus</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {photos.map(([src, alt, city], n) => (
          <button
            key={src}
            onClick={() => {
              set(n);
              ref.current?.showModal();
            }}
          >
            <div className="overflow-hidden">
              <img loading="lazy" src={src} alt={alt} />
            </div>
            <figcaption>
              Fig. 0{n + 1}
              <span />
              {city}
            </figcaption>
          </button>
        ))}
      </div>
      <dialog
        ref={ref}
        aria-label="Photo viewer"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        <button
          className="float-right"
          aria-label="Close"
          onClick={() => ref.current?.close()}
        >
          <X />
        </button>
        <img src={photos[i][0]} alt={photos[i][1]} />
        <div className="flex items-center justify-between text-center">
          <button aria-label="Previous" onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          <div aria-live="polite">
            {i + 1}/8 · {photos[i][1]}
          </div>
          <button aria-label="Next" onClick={() => move(1)}>
            <ArrowRight />
          </button>
        </div>
      </dialog>
    </section>
  );
};
