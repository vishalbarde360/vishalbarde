import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Button from "./Button";
import NameCopy from "./NameCopy";
import { useElasticName } from "../hooks/useElasticName";
import { profile, projects } from "../data";

const ease = [0.22, 1, 0.36, 1];

/* Shows each project once, then rests on the first. Hover or focus holds it. */
function WorkPreview() {
  const still = useReducedMotion();
  const [turn, setTurn] = useState(0);
  const [held, setHeld] = useState(false);
  const project = projects[turn % projects.length];

  useEffect(() => {
    if (still || held || turn >= projects.length) return;
    const timer = setTimeout(() => setTurn((t) => t + 1), turn === 0 ? 4200 : 2800);
    return () => clearTimeout(timer);
  }, [turn, held, still]);

  return (
    <a
      href={project.live}
      target="_blank"
      rel="noopener noreferrer"
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      className="group block"
    >
      <span className="relative block aspect-[2/1] overflow-hidden rounded-xl bg-mist/10">
        <AnimatePresence initial={false}>
          <motion.img
            key={project.name}
            src={project.image}
            alt=""
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(0% 0 0 0)" }}
            exit={{ opacity: 0.99 }}
            transition={{ duration: 0.9, ease }}
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
        </AnimatePresence>
      </span>
      <span className="mt-3 block">
        <span className="ink-link font-medium">
          <span className="sr-only">Open live site: </span>
          {project.name}
        </span>
      </span>
    </a>
  );
}

export default function Hero() {
  const stage = useRef(null);
  const still = useReducedMotion();
  useElasticName(stage);

  const { scrollYProgress } = useScroll({ target: stage, offset: ["start start", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const y = still ? 0 : drift;

  const enter = (delay) => ({
    initial: still ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, ease, delay },
  });

  return (
    <section id="home" className="hero relative overflow-hidden bg-evergreen text-mist">
      <h1 className="sr-only">{profile.name.join(" ")}</h1>

      <div ref={stage} className="hero-stage relative overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-0">
          <NameCopy className="text-mist" />
        </motion.div>

        {/* The same name again in green, visible only inside the lilac arch */}
        <div aria-hidden="true" className="hero-arch pointer-events-none absolute inset-0 bg-lilac">
          <motion.div style={{ y }} className="absolute inset-0">
            <NameCopy className="text-evergreen" />
          </motion.div>
        </div>

        <motion.img
          src="/vishal-profile.webp"
          alt="Portrait of Vishal Barde"
          width="500"
          height="500"
          fetchPriority="high"
          initial={still ? false : { y: "100%" }}
          animate={{ y: 0 }}
          transition={{ duration: 1.3, ease, delay: 0.35 }}
          className="hero-portrait pointer-events-none absolute bottom-0 h-auto"
        />
      </div>

      <div className="hero-sides px-5 pt-8 pb-16 sm:px-10">
        <motion.div {...enter(0.9)} className="hero-side-left">
          <p className="text-2xl leading-tight font-medium tracking-tight text-balance">{profile.role}</p>
          <p className="mt-3 max-w-[46ch] text-[1.0625rem] leading-relaxed text-mist/85">{profile.intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button tone="lilac" href="#work">See my work</Button>
            <Button tone="lineMist" href="/resume.pdf" download="Vishal-Barde-Resume.pdf">
              Download resume
            </Button>
          </div>
        </motion.div>

        <motion.div {...enter(1.05)} className="hero-side-right hidden">
          <WorkPreview />
        </motion.div>
      </div>
    </section>
  );
}
