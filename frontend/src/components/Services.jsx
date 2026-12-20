import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import Heading from "./Heading";
import StackDrawing from "./StackDrawing";
import { services } from "../data";

const ease = [0.22, 1, 0.36, 1];

export default function Services() {
  const [active, setActive] = useState(0);
  const drawing = useRef(null);
  const open = useInView(drawing, { once: true, amount: 0.5 });

  return (
    <section id="services" className="bg-evergreen text-mist">
      <div className="shell py-28 lg:py-40">
        <Heading>
          Every layer of
          <br />
          the application
        </Heading>

        <div className="mt-12 grid items-center gap-10 lg:mt-4 lg:grid-cols-2 lg:gap-20">
          <div ref={drawing} className="mx-auto w-full max-w-xs sm:max-w-sm lg:max-w-none">
            <StackDrawing lit={services[active].layers} open={open} />
          </div>

          <ul className="border-t border-mist/25">
            {services.map((service, i) => {
              const isActive = i === active;
              return (
                <li key={service.title} className="border-b border-mist/25">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={`service-${i}`}
                      onClick={() => setActive(i)}
                      onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                      className={`w-full py-6 text-left text-2xl font-medium tracking-tight transition-[color,font-stretch] duration-500 ease-settle sm:text-3xl ${
                        isActive ? "text-lilac [font-stretch:112%]" : "[font-stretch:88%]"
                      }`}
                    >
                      {service.title}
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        id={`service-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease }}
                        className="overflow-hidden"
                      >
                        <div className="pb-7">
                          <p className="max-w-[46ch] text-lg leading-relaxed">{service.desc}</p>
                          <p className="mt-3 text-mist/75">{service.tools.join(", ")}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
