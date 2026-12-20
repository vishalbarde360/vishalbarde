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
    <section id="home" className="relative overflow-hidden bg-evergreen text-mist">
      <div className="shell flex min-h-svh flex-col-reverse items-center justify-center gap-5 pt-22 pb-6 sm:gap-8 md:flex-row md:justify-between md:gap-10 md:pt-24 md:pb-10">
        <div className="w-full md:w-auto">
          <h1
            aria-label={HEADLINE.join(" ")}
            className="display text-[min(10.6vw,4.5rem)] leading-[1.06] md:text-[min(4.9vw,11svh,5rem)]"
          >
            {HEADLINE.map((line, i) => (
              <motion.span key={line} aria-hidden="true" className="block whitespace-nowrap" {...rise(0.15 + i * 0.15)}>
                {/* The padding keeps the tails of p and g inside the painted area */}
                <span className="glass-text -mb-[0.2em] inline-block pb-[0.2em]" style={{ "--sheen-delay": `${1.2 + i * 0.25}s` }}>
                  {line}
                </span>
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="mt-4 max-w-[42ch] leading-normal md:mt-6 md:text-lg md:leading-relaxed"
            {...rise(0.65)}
          >
            <span className="glass-text block" style={{ "--sheen-delay": "2.1s" }}>
              {profile.role}, working with React, Node.js, Express.js and MongoDB, from database design to a
              polished user interface.
            </span>
          </motion.p>

          <motion.div className="mt-5 flex gap-3 *:px-3 *:whitespace-nowrap max-sm:*:flex-1 max-sm:*:last:flex-[1.35] sm:*:px-7 md:mt-8" {...rise(0.8)}>
            <Button tone="mint" href="#work">See my work</Button>
            <Button tone="lineMist" href="/resume.pdf" download="Vishal-Barde-Resume.pdf">
              Download resume
            </Button>
          </motion.div>
        </div>

        {/* Portrait in an arch. On phones it takes whatever height the text leaves free. */}
        <motion.div
          className="relative aspect-[1/1.12] h-[clamp(11rem,calc(100svh-28.5rem),26rem)] max-w-full shrink-0 overflow-hidden rounded-[50%_50%_1.5rem_1.5rem/44.6%_44.6%_1.5rem_1.5rem] bg-mint md:mr-[min(3vw,3rem)] md:h-auto md:w-[min(36vw,68svh,32rem)]"
          {...rise(0.3)}
        >
          <img
            src="/vishal-profile.webp"
            alt="Portrait of Vishal Barde"
            width="1500"
            height="1500"
            fetchPriority="high"
            className="absolute bottom-0 left-[-7%] h-auto w-[112%] max-w-none"
          />
        </motion.div>
      </div>
    </section>
  );
}
