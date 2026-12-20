import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Heading from "./Heading";
import { steps } from "../data";

function Step({ step, number }) {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "start 0.5"] });
  const stretch = useTransform(scrollYProgress, [0, 1], ["75%", "112%"]);
  const fill = useTransform(scrollYProgress, [0.85, 1], [0, 1]);

  return (
    <li ref={ref} className="relative pb-20 pl-16 last:pb-0 sm:pl-24 lg:pb-28">
      <span className="absolute top-0 left-0 grid size-11 place-items-center overflow-hidden rounded-full bg-mist font-medium ring-1 ring-evergreen/30 ring-inset">
        <motion.span
          aria-hidden="true"
          style={{ scale: still ? 1 : fill }}
          className="absolute inset-0 rounded-full bg-lilac"
        />
        <span className="relative">{number}</span>
      </span>
      <motion.h3
        style={{ fontStretch: still ? "112%" : stretch }}
        className="display text-4xl sm:text-5xl lg:text-6xl"
      >
        {step.title}
      </motion.h3>
      <p className="mt-4 max-w-[40ch] text-lg leading-relaxed text-evergreen/80">{step.desc}</p>
    </li>
  );
}

export default function Process() {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.5", "end 0.65"] });

  return (
    <section id="process" className="shell grid gap-14 py-28 lg:grid-cols-2 lg:gap-20 lg:py-40">
      <div>
        <Heading className="lg:sticky lg:top-32">How I work</Heading>
      </div>
      <div ref={ref} className="relative">
        {/* The line draws itself from step to step */}
        <div aria-hidden="true" className="absolute top-2 bottom-24 left-[1.3125rem] w-0.5 bg-evergreen/15">
          <motion.div
            style={{ scaleY: still ? 1 : scrollYProgress }}
            className="h-full w-full origin-top bg-evergreen"
          />
        </div>
        <ol>
          {steps.map((step, i) => (
            <Step key={step.title} step={step} number={i + 1} />
          ))}
        </ol>
      </div>
    </section>
  );
}
