import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { about, education } from "../data";

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.25, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

export default function About() {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.6"] });
  const words = about.split(" ");

  return (
    <section id="about" className="bg-lilac">
      <div className="shell py-28 lg:py-40">
        <h2 className="sr-only">About</h2>
        {/* Words come into focus as you read down the page */}
        <p
          ref={ref}
          className="max-w-[30ch] text-[clamp(1.75rem,3.7vw,3.5rem)] leading-[1.18] font-medium tracking-[-0.025em] [font-stretch:104%]"
        >
          {still
            ? about
            : words.map((word, i) => (
                <Word
                  key={i}
                  progress={scrollYProgress}
                  range={[i / words.length, Math.min(1, (i + 4) / words.length)]}
                >
                  {word}
                </Word>
              ))}
        </p>

        <h3 className="mt-20 text-2xl font-medium tracking-tight lg:mt-28">Education</h3>
        <ul className="mt-6 border-t border-evergreen/30">
          {education.map((item) => (
            <li
              key={item.degree}
              className="grid gap-x-8 gap-y-1 border-b border-evergreen/30 py-6 sm:grid-cols-[1fr_2fr_1fr_auto] sm:items-baseline"
            >
              <span className="text-xl font-semibold tracking-tight">{item.degree}</span>
              <span>{item.place}</span>
              <span>{item.years}</span>
              <span className="sm:text-right">{item.score}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
