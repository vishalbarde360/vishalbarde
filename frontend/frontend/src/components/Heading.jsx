import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/* Section heading that stretches from narrow to wide as it scrolls into view. */
export default function Heading({ children, className = "" }) {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 1", "start 0.5"],
  });
  const stretch = useTransform(scrollYProgress, [0, 1], ["75%", "116%"]);

  return (
    <motion.h2
      ref={ref}
      style={{ fontStretch: still ? "116%" : stretch }}
      className={`display text-[clamp(2.375rem,6.2vw,5.75rem)] ${className}`}
    >
      {children}
    </motion.h2>
  );
}
