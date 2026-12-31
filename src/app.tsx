import { lazy, Suspense, useEffect } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Work } from "./components/Work";
import { Records } from "./components/Records";
import { Footer } from "./components/Footer";
import {  degrees } from "./data";
import { Experience } from "./components/Experience";
const Gallery = lazy(() => import("./components/Gallery"));
export const App = () => {
  useEffect(() => {
    let cleanup = () => {},
      live = true;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    if (!media.matches)
      import("gsap").then(({ gsap }) => {
        if (!live) return;
        const observer = new IntersectionObserver((entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              if (!media.matches)
                gsap.from(e.target, {
                  y: 16,
                  opacity: 0.35,
                  duration: 0.5,
                  clearProps: "all",
                });
              observer.unobserve(e.target);
            }
          }),
        );
        document
          .querySelectorAll("article,h2")
          .forEach((el) => observer.observe(el));
        cleanup = () => observer.disconnect();
      });
    return () => {
      live = false;
      cleanup();
    };
  }, []);
  return (
    <div id="top">
      <Header />
      <main className="wrap">
        <Hero />
        <Work />
        {/* <Records title="Experience" label="02 / Career" rows={jobs} /> */}
        <Experience />
        <Records title="Education" label="03 / Academics" rows={degrees} />
        <Suspense fallback={<div id="Gallery" />}>
          <Gallery />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};
