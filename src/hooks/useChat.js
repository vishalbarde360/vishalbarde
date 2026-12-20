import { useRef, useState } from "react";

const HISTORY = 7;

async function ask(messages) {
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: messages.slice(-HISTORY) }),
      signal: AbortSignal.timeout(40000),
    });
    const data = await response.json();
    if (response.status === 429) return data.error;
    if (!data.answer) throw new Error(data.error || "No answer");
    return data.answer;
  } catch (err) {
    // No server (static hosting, offline): search the resume in the browser.
    console.error("Chat API unavailable:", err);
    const { localAnswer } = await import("../../rag/local.js");
    return localAnswer(messages.at(-1).text);
  }
}

export function useChat() {
  const [messages, setMessages] = useState([]);
  const [waiting, setWaiting] = useState(false);
  const lock = useRef(false);

  const send = async (input) => {
    const text = input.trim();
    if (!text || lock.current) return false;
    lock.current = true;

    const next = [...messages, { role: "user", text }];
    setMessages(next);
    setWaiting(true);
    let answer;
    try {
      answer = await ask(next);
    } catch {
      answer = "Something went wrong. Please ask again.";
    }
    setMessages([...next, { role: "assistant", text: answer }]);
    setWaiting(false);
    lock.current = false;
    return true;
  };

  return { messages, waiting, send };
}
