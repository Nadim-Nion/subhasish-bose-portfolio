import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react";
import cv from "../assets/Subhasish-Bose-CV.pdf";
import { photos } from "../data";

export const Hero = () => (
  <section className="hero">
    <div>
      <small>Electrical engineer & UX/UI designer</small>
      <h1>
        Subhasish
        <br />
        <i>Bose</i>
      </h1>
      <p>
        From motor controls in the UK to learning platforms in Bangladesh, I
        design the ways people interact with machines and software.
      </p>
      <div className="flex flex-wrap items-center gap-6">
        <a className="primary" href="#Work">
          Explore work <ArrowDown size={18} />
        </a>
        <a className="line" href="#Experience">
          My experience <ArrowUpRight size={17} />
        </a>
        <a
          className="line"
          href={cv}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View CV PDF in a new tab"
        >
          View CV (PDF)
          <FileText size={17} aria-hidden="true" />
        </a>
      </div>
    </div>
    <motion.figure
      initial={useReducedMotion() ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65 }}
    >
      <img
        fetchPriority="high"
        src={photos[0][0]}
        alt="Subhasish Bose at a library desk"
      />
      <figcaption>
        Fig. 01 <span /> Birmingham City University, UK
      </figcaption>
    </motion.figure>
  </section>
);
