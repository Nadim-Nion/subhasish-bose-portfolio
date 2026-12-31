import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useState } from "react";
export const Progress = () => {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v > 0.07 !== visible) setVisible(v > 0.07);
  });
  return (
    <a
      aria-label="Back to top"
      href="#top"
      className="progress"
      hidden={!visible}
    >
      <svg viewBox="0 0 50 50">
        <motion.circle
          cx="25"
          cy="25"
          r="23"
          style={{ pathLength: scrollYProgress }}
        />
      </svg>
      <ArrowUp size={20} />
    </a>
  );
};
