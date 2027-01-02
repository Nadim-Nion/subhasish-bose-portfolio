import { PointerHalo } from "./components/PointerHalo";
import { lazy, Suspense, useEffect } from "react";
import { Hero } from "./components/Hero";
import { Header } from "./components/Header";
import { Highlights } from "./components/Highlights";
import { Work } from "./components/Work";
import { Records } from "./components/Records";
import { Progress } from "./components/Progress";
import { Footer } from "./components/Footer";
import { jobs, degrees } from "./data";
import { RecordsExperience } from "./components/RecordsExperience";
import { Certificates } from "./components/Certificates";
const Gallery = lazy(() => import("./components/Gallery"));
export const App = () => {
  useEffect(() => {
    let live = true,
      cleanup = () => {};
    if (!matchMedia("(prefers-reduced-motion:reduce)").matches)
      import("./reveals").then(({ start }) => {
        if (live) cleanup = start();
      });
    return () => {
      live = false;
      cleanup();
    };
  }, []);
  return (
    <div id="top">
      <Header />
      <main>
        <Hero />
        <Highlights />
        <div className="wrap">
          <Work />
          <div className="histories">
            <RecordsExperience title="Experience" label="02 / Career" rows={jobs} />
            <Records title="Education" label="03 / Academics" rows={degrees} />
          </div>
          <Certificates />
          <Suspense fallback={<div id="Gallery" />}>
            <Gallery />
          </Suspense>
        </div>
      </main>
      <Footer />
      <Progress />
      <PointerHalo />
    </div>
  );
};
