import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export const start = () => {
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion:no-preference)", () => {
    gsap.utils
      .toArray<HTMLElement>(
        "h2,.records article,.projects,#Gallery .grid,footer .flex",
      )
      .forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 30,
          duration: 0.85,
          ease: "expo.out",
          clearProps: "opacity,transform",
          scrollTrigger: { trigger: el, start: "top 94%", once: true },
        });
      });
    gsap.utils
      .toArray<HTMLElement>(".rail")
      .forEach((el) =>
        gsap.from(el, {
          scaleY: 0,
          transformOrigin: "top",
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement,
            start: "top 82%",
            end: "bottom 76%",
            scrub: 0.35,
          },
        }),
      );
    gsap.utils
      .toArray<HTMLElement>("[data-count]")
      .forEach((el) =>
        gsap.from(el, {
          innerText: 0,
          snap: { innerText: 1 },
          duration: 1,
          scrollTrigger: { trigger: el, start: "top 93%", once: true },
        }),
      );
  });
  return () => media.revert();
};
