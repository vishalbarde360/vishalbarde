import { AnimatePresence, motion } from "motion/react";
import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import Button from "./Button";
import Heading from "./Heading";
import { useContactForm } from "../hooks/useContactForm";
import { profile } from "../data";

const ease = [0.22, 1, 0.36, 1];

const field =
  "peer w-full border-b border-mist/40 bg-transparent py-3 text-lg text-mist transition-colors placeholder:text-mist/55 focus:border-lilac focus:outline-none disabled:opacity-60";

const inlineButton =
  "shrink-0 self-end border-b border-mist/40 py-3 text-lg font-medium text-lilac transition-colors hover:text-mist disabled:text-mist/55";

function Field({ label, children }) {
  return (
    <label className="relative block min-w-0 flex-1">
      <span className="block text-mist/80">{label}</span>
      {children}
      {/* Focus line grows from the left */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-lilac transition-transform duration-500 ease-settle peer-focus:scale-x-100"
      />
    </label>
  );
}

const Spinner = () => <LoaderCircle size={20} className="animate-spin" aria-label="Please wait" />;

const Reveal = ({ children }) => (
  <motion.div
    initial={{ height: 0, opacity: 0 }}
    animate={{ height: "auto", opacity: 1 }}
    exit={{ height: 0, opacity: 0 }}
    transition={{ duration: 0.5, ease }}
    className="overflow-hidden"
  >
    {children}
  </motion.div>
);

export default function Contact() {
  const f = useContactForm();

  return (
    <section id="contact" className="bg-evergreen text-mist">
      <div className="shell grid gap-16 py-28 lg:grid-cols-2 lg:gap-20 lg:py-40">
        <div className="flex flex-col">
          <Heading>
            Have a project
            <br />
            in mind?
          </Heading>
          <p className="mt-6 max-w-[40ch] text-lg leading-relaxed text-mist/80">
            I&rsquo;d love to hear about it. Send a message here, or reach me directly.
          </p>
          <address className="mt-10 flex flex-col items-start gap-3 text-lg not-italic lg:mt-auto">
            <a className="ink-link" href={`mailto:${profile.email}`}>{profile.email}</a>
            <a className="ink-link" href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
            <span className="text-mist/80">{profile.location}</span>
          </address>
        </div>

        <form onSubmit={f.submit} noValidate className="space-y-8 lg:pt-4">
          <Field label="Your name">
            <input
              className={field}
              type="text"
              name="name"
              autoComplete="name"
              value={f.form.name}
              onChange={f.change}
              disabled={f.busy === "submit"}
            />
          </Field>

          <div>
            <div className="flex gap-4">
              <Field label="Your email">
                <input
                  className={field}
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={f.form.email}
                  onChange={f.change}
                  disabled={f.otpVerified || f.busy !== ""}
                />
              </Field>
              {f.otpVerified ? (
                <span className="flex items-center gap-2 self-end py-3 text-lg text-lilac">
                  <CircleCheck size={20} aria-hidden="true" /> Verified
                </span>
              ) : (
                <button
                  type="button"
                  className={inlineButton}
                  onClick={f.sendOtp}
                  disabled={f.busy !== "" || !f.form.email.trim()}
                >
                  {f.busy === "send" ? <Spinner /> : f.otpSent ? "Resend OTP" : "Send OTP"}
                </button>
              )}
            </div>
            {!f.otpSent && !f.otpVerified && (
              <p className="mt-3 text-[0.9375rem] text-mist/75">
                You&rsquo;ll get a 6-digit code to confirm the address is yours.
              </p>
            )}

            <AnimatePresence initial={false}>
              {f.otpSent && !f.otpVerified && (
                <Reveal>
                  <div className="flex gap-4 pt-8">
                    <Field label="6-digit OTP">
                      <input
                        className={`${field} tracking-[0.4em]`}
                        type="text"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        maxLength={6}
                        value={f.otp}
                        onChange={(e) => f.setOtp(e.target.value)}
                        disabled={f.busy !== ""}
                      />
                    </Field>
                    <button
                      type="button"
                      className={inlineButton}
                      onClick={f.verifyOtp}
                      disabled={f.busy !== "" || f.otp.length !== 6}
                    >
                      {f.busy === "verify" ? <Spinner /> : "Verify"}
                    </button>
                  </div>
                </Reveal>
              )}
            </AnimatePresence>
          </div>

          <Field label="Your message">
            <textarea
              className={`${field} block resize-none`}
              name="message"
              rows={4}
              value={f.form.message}
              onChange={f.change}
              disabled={f.busy === "submit"}
            />
          </Field>

          <div aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              {(f.error || f.status) && (
                <Reveal key={f.error || f.status}>
                  <p className="flex items-start gap-2.5 text-lg text-lilac">
                    {f.error ? (
                      <CircleAlert size={22} className="mt-0.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <CircleCheck size={22} className="mt-0.5 shrink-0" aria-hidden="true" />
                    )}
                    {f.error || f.status}
                  </p>
                </Reveal>
              )}
            </AnimatePresence>
          </div>

          <Button as="button" type="submit" tone="lilac" disabled={f.busy !== ""} className="w-full sm:w-auto">
            {f.busy === "submit" ? <><Spinner /> Sending</> : "Send message"}
          </Button>
        </form>
      </div>

      <footer className="shell flex flex-col gap-4 border-t border-mist/25 pt-8 pb-28 text-mist/80 sm:flex-row sm:justify-between">
        <p>&copy; {new Date().getFullYear()} Vishal Barde</p>
        <p className="flex flex-wrap gap-x-7 gap-y-2">
          <a className="ink-link" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="ink-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="ink-link" href="/resume.pdf" download="Vishal-Barde-Resume.pdf">Resume</a>
          <a className="ink-link" href="#home">Back to top</a>
        </p>
      </footer>
    </section>
  );
}
