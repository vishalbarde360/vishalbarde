import { motion, useReducedMotion } from "motion/react";
import Button from "./Button";
import { profile } from "../data";

const ease = [0.22, 1, 0.36, 1];
const HEADLINE = [`I’m ${profile.name.join(" ")}.`, "I build complete", "web applications."];

export default function Hero() {
  const still = useReducedMotion();

  // Simple fade and rise, one line after another.
  const rise = (delay) => ({
    initial: still ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease, delay },
  });

  return (
    <section id="home" className="relative overflow-hidden bg-lilac text-evergreen">
      <div className="shell flex min-h-svh flex-col items-center justify-between gap-12 pt-28 pb-14 lg:flex-row lg:gap-10 lg:pt-24 lg:pb-10">
        <div className="w-full lg:w-auto lg:shrink-0">
          <h1
            aria-label={HEADLINE.join(" ")}
            className="display text-[min(10.6vw,4.5rem)] leading-[1.06] lg:text-[min(4.9vw,11svh,5rem)]"
          >
            {HEADLINE.map((line, i) => (
              <motion.span key={line} aria-hidden="true" className="block whitespace-nowrap" {...rise(0.15 + i * 0.15)}>
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="mt-6 max-w-[42ch] text-lg leading-relaxed text-evergreen/85"
            {...rise(0.65)}
          >
            {profile.role}, working with React, Node.js, Express.js and MongoDB, from database design to a
            polished user interface.
          </motion.p>

          <motion.div className="mt-8 flex flex-wrap gap-3" {...rise(0.8)}>
            <Button href="#work" style={{ "--wash": "var(--color-mist)" }}>See my work</Button>
            <Button tone="line" href="/resume.pdf" download="Vishal-Barde-Resume.pdf">
              Download resume
            </Button>
          </motion.div>
        </div>

        {/* Portrait in a disc, with the head rising out of the top */}
        <motion.div
          className="relative aspect-[1/1.17] w-[min(84vw,28rem)] shrink-0 lg:mr-[min(4vw,3rem)] lg:w-[min(39vw,70svh,36rem)]"
          {...rise(0.3)}
        >
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 aspect-square rounded-full bg-mist" />
          <div className="absolute inset-x-0 bottom-0 aspect-[1/1.3] overflow-hidden rounded-b-[50%_38.46%]">
            <img
              src="/vishal-profile.webp"
              alt="Portrait of Vishal Barde"
              width="500"
              height="500"
              fetchPriority="high"
              className="absolute bottom-0 left-[-14%] h-auto w-[124%] max-w-none"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
