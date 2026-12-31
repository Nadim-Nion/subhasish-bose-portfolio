import { CVModal } from "./CVModal";
import { photos } from "../data";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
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
        <CVModal />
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
