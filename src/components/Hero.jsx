import { motion, useReducedMotion } from "motion/react";
import Button from "./Button";
import { profile } from "../data";

const ease = [0.22, 1, 0.36, 1];
// The request travels through the stack: database up to the interface.
const STACK = ["MongoDB", "Express.js", "Node.js", "React"];
const RING = "FULL STACK DEVELOPER • MERN • DATABASE TO UI • FULL STACK • REACT • NODE • ";

export default function Hero() {
  const still = useReducedMotion();
  const fullName = profile.name.join(" ");

  const rise = (delay, y = 24) => ({
    initial: still ? false : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease, delay },
  });

  return (
    <section id="home" className="relative isolate overflow-hidden bg-evergreen text-mist">
      {/* Faint grid that fades out toward the edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(currentColor_1px,transparent_1px),linear-gradient(90deg,currentColor_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_70%_45%,black,transparent_70%)]"
      />
      {/* Soft mint glow behind the portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/4 -z-10 size-[38rem] rounded-full bg-mint/15 blur-3xl"
      />

      <div className="shell grid min-h-svh items-center gap-10 pt-24 pb-10 md:grid-cols-[1.15fr_1fr] md:gap-6">
        {/* ---------- Text ---------- */}
        <div className="order-2 md:order-1">
          <motion.p
            {...rise(0.1)}
            className="inline-flex items-center gap-2 rounded-full border border-mist/20 bg-mist/5 px-3 py-1.5 text-sm"
          >
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-mint motion-reduce:hidden" />
              <span className="relative size-2 rounded-full bg-mint" />
            </span>
            {fullName} · {profile.role}
          </motion.p>

          <motion.h1
            {...rise(0.2)}
            className="display mt-5 text-[min(11vw,4.75rem)] leading-[1.04] md:text-[min(5.4vw,12svh,5.5rem)]"
          >
            I build{" "}
            <span className="relative inline-block whitespace-nowrap italic text-mint">
              complete
              <svg
                aria-hidden="true"
                viewBox="0 0 300 20"
                preserveAspectRatio="none"
                className="absolute -bottom-[0.12em] left-0 h-[0.22em] w-full"
              >
                <motion.path
                  d="M3 14 C 70 4, 150 4, 297 10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  initial={still ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, ease, delay: 0.9 }}
                />
              </svg>
            </span>
            <br />
            web applications.
          </motion.h1>

          <motion.p {...rise(0.4)} className="mt-6 max-w-[44ch] text-mist/75 md:text-lg md:leading-relaxed">
            From database design to a polished user interface, I take an idea all the way to a working product.
          </motion.p>

          {/* Stack as a pipeline: data flows from left to right */}
          <motion.ol {...rise(0.55)} className="mt-6 flex flex-wrap items-center gap-x-1.5 gap-y-2 text-sm" aria-label="Tech stack">
            {STACK.map((tech, i) => (
              <li key={tech} className="flex items-center gap-1.5">
                <span className="rounded-lg border border-mint/30 bg-mint/10 px-2.5 py-1 font-medium text-mint">
                  {tech}
                </span>
                {i < STACK.length - 1 && (
                  <span aria-hidden="true" className="text-mist/40">→</span>
                )}
              </li>
            ))}
          </motion.ol>

          <motion.div
            {...rise(0.7)}
            className="mt-8 flex gap-3 *:px-3 *:whitespace-nowrap max-sm:*:flex-1 max-sm:*:last:flex-[1.35] sm:*:px-7"
          >
            <Button tone="mint" href="#work">See my work</Button>
            <Button tone="lineMist" href="/resume.pdf" download="Vishal-Barde-Resume.pdf">
              Download resume
            </Button>
          </motion.div>
        </div>

        {/* ---------- Portrait with rotating ring ---------- */}
        <motion.div
          {...rise(0.3, 40)}
          className="relative order-1 mx-auto aspect-square w-[min(72vw,22rem)] md:order-2 md:w-[min(38vw,70svh,30rem)]"
        >
          {/* Rotating text ring */}
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 200 200"
            className="absolute inset-0 size-full text-mist/60"
            animate={still ? undefined : { rotate: 360 }}
            transition={{ duration: 28, ease: "linear", repeat: Infinity }}
          >
            <defs>
              <path id="hero-ring" d="M100,100 m-92,0 a92,92 0 1,1 184,0 a92,92 0 1,1 -184,0" />
            </defs>
            {/* textLength = circumference (2π × 92), so the text fits the circle exactly once */}
            <text className="fill-current text-[9px] font-medium" textLength="578" lengthAdjust="spacing">
              <textPath href="#hero-ring" textLength="578" lengthAdjust="spacing">
                {RING}
              </textPath>
            </text>
          </motion.svg>

          {/* Portrait disc */}
          <div className="absolute inset-[11%] overflow-hidden rounded-full bg-mint ring-1 ring-mist/20">
            <img
              src="/vishal-profile.webp"
              alt={`Portrait of ${fullName}`}
              width="1500"
              height="1500"
              fetchPriority="high"
              className="absolute bottom-0 left-1/2 h-auto w-[96%] max-w-none -translate-x-1/2"
            />
          </div>

          {/* Floating code card */}
          <motion.div
            {...rise(1, 16)}
            className="absolute bottom-[6%] -left-[4%] rounded-xl border border-mist/15 bg-evergreen/85 px-3.5 py-2.5 font-mono text-xs shadow-2xl backdrop-blur md:text-sm"
          >
            <span className="text-mist/50">const</span> stack <span className="text-mist/50">=</span>{" "}
            <span className="text-mint">"MERN"</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
