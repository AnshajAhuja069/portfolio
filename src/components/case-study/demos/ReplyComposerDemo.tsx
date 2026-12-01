"use client";

import { useEffect, useRef, useState, type FormEvent, type PointerEvent } from "react";
import s from "./ReplyComposerDemo.module.css";

/**
 * Portfolio recreation of two messaging behaviours from Community Servers:
 * swipe-to-reply and a reply that stays docked to the composer. Not
 * production code and not connected to anything; the conversation is
 * fictional. Every gesture has a tap and keyboard alternative.
 */

type Message = {
  id: number;
  name: string;
  color: string;
  text: string;
  replyTo?: { name: string; text: string };
};

const INITIAL: Message[] = [
  { id: 1, name: "Mira", color: "#8fa6ff", text: "Anyone trading a Dough fruit tonight?" },
  { id: 2, name: "Kabir", color: "#f2c14e", text: "I have one. What are you offering?" },
  { id: 3, name: "Theo", color: "#5ad19a", text: "Check its value in stock first." },
  { id: 4, name: "Ana", color: "#ff8a6a", text: "Queue opens at nine, by the way." },
];

/** A deliberate horizontal drag: past this distance it counts as a reply. */
const SWIPE_TRIGGER = 56;
const SWIPE_MAX = 84;

export function ReplyComposerDemo() {
  const [messages, setMessages] = useState<Message[]>(INITIAL);
  const [replyTo, setReplyTo] = useState<Message | null>(null);
  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const idRef = useRef(100);

  // Keep the newest message in view inside the demo (not the page).
  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages]);

  const startReply = (m: Message) => {
    setReplyTo(m);
    inputRef.current?.focus({ preventScroll: true });
  };

  const send = (e: FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    idRef.current += 1;
    setMessages((ms) => [
      ...ms,
      {
        id: idRef.current,
        name: "You",
        color: "#ff6a48",
        text,
        replyTo: replyTo ? { name: replyTo.name, text: replyTo.text } : undefined,
      },
    ]);
    setDraft("");
    setReplyTo(null);
  };

  const reset = () => {
    setMessages(INITIAL);
    setReplyTo(null);
    setDraft("");
  };

  return (
    <div className={s.demo}>
      <p className={s.hint} id="demo-hint">
        Swipe a message to the right, or press its <strong>Reply</strong> button. Then type and send. <kbd>Esc</kbd>{" "}
        cancels the reply.
      </p>
      <div className={s.phone}>
        <div className={s.header}>
          <span className={s.hash} aria-hidden="true">
            #
          </span>
          trading
          <span className={s.tag}>Recreation</span>
          <button type="button" className={s.reset} onClick={reset}>
            Reset
          </button>
        </div>

        <ol ref={listRef} className={s.list} aria-label="Demo conversation" aria-describedby="demo-hint">
          {messages.map((m) => (
            <SwipeRow key={m.id} message={m} active={replyTo?.id === m.id} onReply={startReply} />
          ))}
        </ol>

        <form className={s.composer} onSubmit={send}>
          {replyTo && (
            <div className={s.replyBar} key={replyTo.id}>
              <span className={s.replyAccent} aria-hidden="true" />
              <span className={s.replyText}>
                Replying to <b>{replyTo.name}</b>
                <span className={s.excerpt}>{replyTo.text}</span>
              </span>
              <button
                type="button"
                className={s.cancel}
                onClick={() => {
                  setReplyTo(null);
                  inputRef.current?.focus({ preventScroll: true });
                }}
                aria-label={`Cancel reply to ${replyTo.name}`}
              >
                ×
              </button>
            </div>
          )}
          <div className={s.inputRow}>
            <label htmlFor="demo-input" className="sr-only">
              Message #trading (demo)
            </label>
            <input
              ref={inputRef}
              id="demo-input"
              className={s.input}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape" && replyTo) {
                  e.preventDefault();
                  setReplyTo(null);
                }
              }}
              placeholder="Message #trading"
              autoComplete="off"
              enterKeyHint="send"
              maxLength={140}
            />
            <button type="submit" className={s.send} aria-label="Send message" disabled={!draft.trim()}>
              <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                <path d="M3 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </form>
        <p className="sr-only" aria-live="polite">
          {replyTo ? `Replying to ${replyTo.name}: ${replyTo.text}` : ""}
        </p>
      </div>
    </div>
  );
}

function SwipeRow({
  message,
  active,
  onReply,
}: {
  message: Message;
  active: boolean;
  onReply: (m: Message) => void;
}) {
  const bubble = useRef<HTMLDivElement>(null);
  const icon = useRef<HTMLSpanElement>(null);
  const drag = useRef<{ x: number; y: number; active: boolean } | null>(null);

  const setOffset = (x: number, animate = false) => {
    const b = bubble.current;
    const i = icon.current;
    if (!b || !i) return;
    const t = Math.min(x / SWIPE_TRIGGER, 1);
    b.style.transition = animate ? "" : "none";
    i.style.transition = animate ? "" : "none";
    b.style.transform = x ? `translateX(${x}px)` : "";
    i.style.opacity = String(t);
    i.style.transform = `scale(${0.6 + 0.4 * t})`;
    i.dataset.armed = x >= SWIPE_TRIGGER ? "true" : "";
  };

  const onPointerDown = (e: PointerEvent<HTMLLIElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if ((e.target as HTMLElement).closest("button")) return;
    drag.current = { x: e.clientX, y: e.clientY, active: false };
  };

  const onPointerMove = (e: PointerEvent<HTMLLIElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.active) {
      // Only claim clearly horizontal, rightward drags; vertical stays native.
      if (dx > 8 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        d.active = true;
        e.currentTarget.setPointerCapture(e.pointerId);
      } else if (Math.abs(dy) > 10 || dx < -8) {
        drag.current = null;
        return;
      } else {
        return;
      }
    }
    setOffset(Math.min(Math.max(dx, 0), SWIPE_MAX));
  };

  const onPointerEnd = (e: PointerEvent<HTMLLIElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d?.active) return;
    if (e.clientX - d.x >= SWIPE_TRIGGER) onReply(message);
    setOffset(0, true);
  };

  return (
    <li
      className={`${s.row} ${active ? s.rowActive : ""}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
    >
      <span ref={icon} className={s.swipeIcon} aria-hidden="true">
        ↩
      </span>
      <div ref={bubble} className={s.bubble}>
        <span className={s.avatar} style={{ background: message.color }} aria-hidden="true" />
        <div className={s.body}>
          {message.replyTo && (
            <span className={s.quote}>
              <span className="sr-only">In reply to </span>
              <b>{message.replyTo.name}</b> {message.replyTo.text}
            </span>
          )}
          <span className={s.name}>{message.name}</span>
          <span className={s.text}>{message.text}</span>
        </div>
        {message.name !== "You" && (
          <button
            type="button"
            className={s.replyBtn}
            onClick={() => onReply(message)}
            aria-label={`Reply to ${message.name}`}
          >
            Reply
          </button>
        )}
      </div>
    </li>
  );
}
