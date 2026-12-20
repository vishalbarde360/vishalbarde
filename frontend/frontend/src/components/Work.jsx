import { useRef, useSyncExternalStore } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Heading from "./Heading";
import { profile, projects } from "../data";

const tones = [
  "bg-evergreen text-mist",
  "bg-lilac text-evergreen",
  "bg-mist text-evergreen ring-1 ring-inset ring-evergreen/25",
];

const SHEETS = "(min-width: 64rem) and (min-height: 640px)";

function useSheets() {
  return useSyncExternalStore(
    (notify) => {
      const query = window.matchMedia(SHEETS);
      query.addEventListener("change", notify);
      return () => query.removeEventListener("change", notify);
    },
    () => window.matchMedia(SHEETS).matches
  );
}

function Project({ project, index, total, progress }) {
  const still = useReducedMotion();
  const sheets = useSheets();
  const start = index / total;
  const depth = total - 1 - index;
  // Each sheet shrinks slightly as later ones land on top of it.
  const scale = useTransform(progress, [start, 1], [1, 1 - depth * 0.025]);

  return (
    <li
      className="mb-6 tall:sticky"
      style={{ top: `calc(5.5rem + ${index * 10}px)` }}
    >
      <motion.article
        style={{ scale: still || !sheets ? 1 : scale }}
        className={`grid origin-top gap-8 overflow-hidden rounded-3xl p-5 sm:p-8 lg:h-[min(36rem,calc(100svh-11rem))] lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-12 lg:p-10 ${tones[index % tones.length]}`}
      >
        <div className="order-2 flex flex-col lg:order-1">
          <h3 className="display text-3xl text-balance sm:text-4xl lg:text-[clamp(2rem,3.1vw,3rem)]">
            {project.name}
          </h3>
          <p className="mt-4 max-w-[42ch] leading-relaxed opacity-85 lg:text-lg">{project.desc}</p>

          <div className="mt-6 lg:mt-auto">
            <p className="text-[0.9375rem] leading-relaxed opacity-85">{project.stack.join(", ")}</p>
            <p className="mt-5 flex flex-wrap gap-x-7 gap-y-3 text-lg font-medium">
              <a className="ink-link" href={project.live} target="_blank" rel="noopener noreferrer">
                Open live site<span className="sr-only">: {project.name}</span>
              </a>
              {project.github && (
                <a className="ink-link" href={project.github} target="_blank" rel="noopener noreferrer">
                  Read the code<span className="sr-only">: {project.name}</span>
                </a>
              )}
            </p>
          </div>
        </div>

        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
          className="group order-1 block aspect-[2/1] self-center overflow-hidden rounded-xl lg:order-2"
        >
          <img
            src={project.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-[1.2s] ease-settle group-hover:scale-105"
          />
        </a>
      </motion.article>
    </li>
  );
}

export default function Work() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section id="work" className="shell pt-28 pb-20 lg:pt-40">
      <Heading>Selected work</Heading>
      <p className="mt-6 mb-12 max-w-[52ch] text-lg leading-relaxed text-evergreen/80 lg:mb-16">
        Six full stack applications, all running live. More on{" "}
        <a className="ink-link font-medium text-evergreen" href={profile.github} target="_blank" rel="noopener noreferrer">
          my GitHub
        </a>
        .
      </p>

      <ol ref={ref}>
        {projects.map((project, i) => (
          <Project
            key={project.name}
            project={project}
            index={i}
            total={projects.length}
            progress={scrollYProgress}
          />
        ))}
      </ol>
    </section>
  );
}
