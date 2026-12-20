import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { navLinks, profile } from "../data";

const ease = [0.22, 1, 0.36, 1];

function useActiveSection() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ["#home", ...navLinks.map((l) => l.href)].forEach((href) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return active;
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="shell flex h-20 items-center justify-between">
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="relative z-10 flex h-11 items-center rounded-full bg-mist px-5 ring-1 ring-evergreen/10 font-semibold tracking-tight text-evergreen"
        >
          {profile.name.join(" ")}
        </a>

        <nav aria-label="Main" className="hidden rounded-full bg-mist p-1 ring-1 ring-evergreen/10 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? "true" : undefined}
              className="relative px-4 py-2 text-[0.9375rem] font-medium text-evergreen"
            >
              {active === link.href && (
                <motion.span
                  layoutId="nav-pill"
                  transition={{ duration: 0.6, ease }}
                  className="absolute inset-0 rounded-full bg-lilac"
                />
              )}
              <span className="relative">{link.label}</span>
            </a>
          ))}
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="relative z-10 h-11 rounded-full bg-mist px-5 ring-1 ring-evergreen/10 font-medium text-evergreen md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease }}
            className="fixed inset-0 flex flex-col justify-between overflow-y-auto bg-evergreen px-5 pt-28 pb-10 text-mist md:hidden"
          >
            <ul className="space-y-3">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ fontStretch: "75%", opacity: 0 }}
                  animate={{ fontStretch: "116%", opacity: 1 }}
                  transition={{ duration: 0.8, ease, delay: 0.15 + i * 0.05 }}
                  className="display text-5xl"
                >
                  <a href={link.href} onClick={() => setOpen(false)}>
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-10 space-y-2 text-mist/80">
              <a className="block" href={`mailto:${profile.email}`}>{profile.email}</a>
              <a className="block" href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
