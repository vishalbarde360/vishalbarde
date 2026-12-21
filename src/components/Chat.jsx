import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUp, X } from "lucide-react";
import { useChat } from "../hooks/useChat";
import "./launcher.css";

const ease = [0.22, 1, 0.36, 1];

const SUGGESTIONS = [
  "What are Vishal's main skills?",
  "Tell me about the chat application",
  "What did he study?",
  "How can I contact him?",
];

/* Turns web and email addresses in an answer into links. */
function Linked({ text }) {
  return text.split(/((?:https?:\/\/|linkedin\.com\/|github\.com\/)[^\s|)]+|[\w.+-]+@[\w-]+\.[\w.]*\w)/g).map((part, i) => {
    if (i % 2 === 0) return part;
    const url = part.replace(/[.,]+$/, "");
    const web = !url.includes("@");
    return (
      <span key={i}>
        <a
          className="font-medium break-all underline underline-offset-4"
          href={web ? url.replace(/^(?!https?:)/, "https://") : `mailto:${url}`}
          {...(web && { target: "_blank", rel: "noopener noreferrer" })}
        >
          {url.replace(/^https?:\/\//, "")}
        </a>
        {part.slice(url.length)}
      </span>
    );
  });
}

/* The assistant's mark: a mint speech bubble with an AI sparkle inside. */
function BotMark({ className = "" }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="botmark-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="color-mix(in srgb, var(--color-mint) 70%, #fff)" />
          <stop offset="1" stopColor="var(--color-mint)" />
        </linearGradient>
      </defs>
      {/* Bubble */}
      <path
        d="M16 5h16a12 12 0 0 1 12 12v8a12 12 0 0 1-12 12H21l-9 7v-7.6A12 12 0 0 1 4 25v-8A12 12 0 0 1 16 5Z"
        fill="url(#botmark-fill)"
      />
      {/* Big sparkle */}
      <path
        className="bot-sparkle"
        d="M24 13c.9 4.6 3.4 7.1 8 8-4.6.9-7.1 3.4-8 8-.9-4.6-3.4-7.1-8-8 4.6-.9 7.1-3.4 8-8Z"
        fill="var(--color-evergreen)"
      />
      {/* Small sparkle */}
      <path
        className="bot-sparkle-sm"
        d="M34.5 9.5c.35 1.6 1 2.25 2.5 2.5-1.5.25-2.15.9-2.5 2.5-.35-1.6-1-2.25-2.5-2.5 1.5-.25 2.15-.9 2.5-2.5Z"
        fill="var(--color-evergreen)"
        opacity="0.7"
      />
    </svg>
  );
}

/* Waiting mark: the three layers of the stack, lifting in turn. */
function Thinking() {
  return (
    <div role="status" className="py-1">
      <span className="sr-only">Thinking</span>
      <svg viewBox="0 0 48 44" className="h-11 w-12" aria-hidden="true">
        {[2, 1, 0].map((layer) => (
          <motion.path
            key={layer}
            d="M24 4 44 14 24 24 4 14Z"
            transform={`translate(0 ${layer * 8})`}
            animate={{ y: [layer * 8, layer * 8 - 4, layer * 8] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: layer * 0.15, ease: "easeInOut" }}
            fill={layer === 0 ? "var(--color-mint)" : "var(--color-mist)"}
            stroke="var(--color-evergreen)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        ))}
      </svg>
    </div>
  );
}

function Message({ role, text }) {
  const user = role === "user";
  return (
    <motion.div
      initial={user ? { opacity: 0, y: 12 } : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
      animate={user ? { opacity: 1, y: 0 } : { opacity: 1, clipPath: "inset(0 0 0% 0)" }}
      transition={{ duration: user ? 0.4 : 0.8, ease }}
      className={
        user
          ? "ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-mint px-4 py-2.5"
          : "max-w-[95%]"
      }
    >
      <p className="leading-relaxed wrap-break-word whitespace-pre-line">
        <span className="sr-only">{user ? "You: " : "Assistant: "}</span>
        {user ? text : <Linked text={text} />}
      </p>
    </motion.div>
  );
}

function Panel({ chat, onClose }) {
  const { messages, waiting, send } = chat;
  const [draft, setDraft] = useState("");
  const still = useReducedMotion();
  const input = useRef(null);
  const log = useRef(null);

  useEffect(() => {
    // Opening the keyboard straight away would cover the suggestions on a phone.
    if (window.matchMedia("(hover: hover)").matches) input.current.focus();
  }, []);

  useEffect(() => {
    log.current.scrollTo({ top: log.current.scrollHeight, behavior: still ? "auto" : "smooth" });
  }, [messages, waiting, still]);

  const submit = (e) => {
    e.preventDefault();
    if (!draft.trim() || waiting) return;
    send(draft);
    setDraft("");
  };

  return (
    <motion.div
      role="dialog"
      aria-label="Chat with Vishal's assistant"
      initial={still ? { opacity: 0 } : { opacity: 0, scale: 0.6, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={still ? { opacity: 0 } : { opacity: 0, scale: 0.8, y: 16 }}
      transition={{ duration: 0.45, ease }}
      className="fixed inset-x-3 top-3 bottom-3 z-[60] flex origin-bottom-right flex-col overflow-hidden rounded-3xl bg-mist text-evergreen ring-1 ring-evergreen/20 sm:top-auto sm:right-6 sm:bottom-6 sm:left-auto sm:h-[min(38rem,calc(100svh-3rem))] sm:w-[25rem]"
    >
      <div className="flex items-center justify-between bg-evergreen py-4 pr-3 pl-6 text-mist">
        <h2 className="flex items-center gap-3 text-xl font-semibold tracking-tight [font-stretch:108%]">
          <BotMark className="size-9" />
          Vishal&rsquo;s assistant
        </h2>
        <button type="button" onClick={onClose} aria-label="Close chat" className="grid size-11 place-items-center rounded-full transition-colors hover:text-mint">
          <X size={22} aria-hidden="true" />
        </button>
      </div>

      <div ref={log} role="log" aria-live="polite" className="flex-1 space-y-5 overflow-y-auto overscroll-contain px-6 py-6">
        <p className="leading-relaxed">
          Hey, good to see you here! Curious what Vishal can build for you, or how to reach him? Ask away in English,
          मराठी or हिन्दी.
        </p>
        {messages.length === 0 && (
          <ul className="border-t border-evergreen/20">
            {SUGGESTIONS.map((question) => (
              <li key={question} className="border-b border-evergreen/20">
                <button
                  type="button"
                  onClick={() => send(question)}
                  className="w-full py-3 text-left font-medium transition-[padding] duration-500 ease-settle hover:pl-3"
                >
                  {question}
                </button>
              </li>
            ))}
          </ul>
        )}
        {messages.map((message, i) => (
          <Message key={i} {...message} />
        ))}
        {waiting && <Thinking />}
      </div>

      <form onSubmit={submit} className="border-t border-evergreen/20 p-3">
        <div className="flex items-center gap-2 rounded-full pl-4 ring-1 ring-evergreen/30 transition-shadow ring-inset focus-within:ring-2 focus-within:ring-evergreen">
          <input
            ref={input}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            maxLength={500}
            enterKeyHint="send"
            aria-label="Your question"
            placeholder="Type a question"
            className="h-13 min-w-0 flex-1 bg-transparent text-base placeholder:text-evergreen/65 focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Send question"
            disabled={!draft.trim() || waiting}
            className="mr-1.5 grid size-10 shrink-0 place-items-center rounded-full bg-evergreen text-mist transition-opacity disabled:opacity-35"
          >
            <ArrowUp size={20} aria-hidden="true" />
          </button>
        </div>
        <p className="pt-2 text-center text-[0.8125rem] text-evergreen/75">
          Automated answers, so please double-check.
        </p>
      </form>
    </motion.div>
  );
}

/* On smaller screens the button waits until the hero has been scrolled past. */
const subscribe = (notify) => {
  window.addEventListener("scroll", notify, { passive: true });
  window.addEventListener("resize", notify);
  return () => {
    window.removeEventListener("scroll", notify);
    window.removeEventListener("resize", notify);
  };
};
const hasRoom = () => window.innerWidth >= 1280 || window.scrollY > window.innerHeight * 0.9;

export default function Chat() {
  const [open, setOpen] = useState(false);
  const chat = useChat();
  const hidden = !useSyncExternalStore(subscribe, hasRoom) || open;
  const launcher = useRef(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (!open) {
      if (wasOpen.current) launcher.current?.focus({ preventScroll: true });
      return;
    }
    wasOpen.current = true;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: hidden ? 0 : 1, y: hidden ? 20 : 0 }}
        transition={{ duration: 0.6, ease }}
        className={`fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6 ${hidden ? "pointer-events-none invisible" : ""}`}
      >
        <button
          ref={launcher}
          type="button"
          aria-label="Chat with Vishal's assistant"
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className="group relative flex items-center outline-none"
        >
          {/* Label that slides out on hover / keyboard focus (desktop only) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-[calc(100%+0.75rem)] flex -translate-y-1/2 translate-x-2 items-center gap-2 rounded-full bg-mist py-2 pr-4 pl-3 text-sm font-semibold whitespace-nowrap text-evergreen opacity-0 shadow-[0_10px_30px_-8px_rgb(0_0_0/0.45)] transition duration-500 ease-settle group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 max-sm:hidden"
          >
            <span className="size-1.5 rounded-full bg-evergreen" />
            Ask about Vishal
          </span>

          <span className="relative grid size-16 place-items-center transition-transform duration-500 ease-settle group-hover:-translate-y-0.5 group-active:scale-95 sm:size-17">
            {/* Soft mint pulse */}
            <span aria-hidden="true" className="launcher-halo absolute inset-0 rounded-full bg-mint/40" />
            {/* Rotating light on the rim */}
            <span
              aria-hidden="true"
              className="launcher-ring absolute inset-0 rounded-full shadow-[0_14px_32px_-8px_rgb(0_0_0/0.55)]"
            />
            {/* Glassy evergreen disc */}
            <span
              aria-hidden="true"
              className="absolute inset-[2.5px] rounded-full bg-[radial-gradient(circle_at_32%_22%,color-mix(in_srgb,var(--color-mint)_30%,var(--color-evergreen))_0%,var(--color-evergreen)_62%)] shadow-[inset_0_1px_0_rgb(255_255_255/0.22),inset_0_-8px_14px_rgb(0_0_0/0.35)]"
            />
            {/* Top gloss */}
            <span
              aria-hidden="true"
              className="absolute inset-x-[22%] top-[9%] h-[28%] rounded-full bg-gradient-to-b from-white/25 to-transparent"
            />
            <BotMark className="relative mt-1 size-9 drop-shadow-[0_3px_6px_rgb(0_0_0/0.35)] transition-transform duration-500 ease-settle group-hover:scale-110 group-hover:-rotate-6 sm:size-10" />
            {/* Online dot */}
            <span
              aria-hidden="true"
              className="absolute top-1 right-1 size-3.5 rounded-full border-[2.5px] border-evergreen bg-mint shadow-[0_0_10px_var(--color-mint)]"
            />
          </span>
        </button>
      </motion.div>
      <AnimatePresence>{open && <Panel chat={chat} onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  );
}
