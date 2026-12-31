import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, GraduationCap, Globe2 } from "lucide-react";
import { photos } from "../data";
import { CVModal } from "./CVModal";
export const Hero = () => {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 950], [0, 52]);
  const enter = (delay: number) => ({
    initial: reduce ? (false as const) : { opacity: 0, y: 26 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
  });
  return (
    <section className="hero">
      <div className="wrap intro">
        <div>
          <motion.div className="badge" {...enter(0)}>
            Subhasish Bose
          </motion.div>
          <h1>
            <motion.span {...enter(0.1)}>I design how</motion.span>
            <br />
            <motion.em {...enter(0.22)}>
              people
              <svg viewBox="0 0 202 20" aria-hidden>
                <path pathLength="1" d="M3 16 Q90 0 199 12" />
              </svg>
            </motion.em>{" "}
            <motion.span {...enter(0.3)}>use</motion.span>
            <br />
            <motion.span {...enter(0.4)}>technology.</motion.span>
          </h1>
          <motion.p {...enter(0.55)}>
            From industrial controls in the UK to learning platforms in
            Bangladesh, I design the ways people interact with machines and
            software.
          </motion.p>
          <motion.div {...enter(0.7)} className="actions flex flex-wrap gap-3">
            <a href="#Work">
              Explore the portfolio <ArrowRight size={17} />
            </a>
            <CVModal />
          </motion.div>
        </div>
        <motion.div {...enter(0.35)}>
          <motion.figure style={reduce ? undefined : { y }}>
            <div className="arch">
              <img
                fetchPriority="high"
                src={photos[0][0]}
                alt="Subhasish Bose in the university library"
              />
            </div>
            <span className="chip">
              <GraduationCap />
              <span>
                <b>MSc</b>Project Management
              </span>
            </span>
            <span className="chip second">
              <Globe2 />
              <span>
                <b>3 countries</b>Work experience
              </span>
            </span>
            <figcaption>Electrical Engineer · UX/UI Designer</figcaption>
          </motion.figure>
        </motion.div>
      </div>
    </section>
  );
};
