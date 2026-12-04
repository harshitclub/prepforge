"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { TheoryQuestion } from "@/lib/theory";

function renderInlineRich(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code key={idx} className="inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function stripMarkdownForSpeech(text: string): string {
  return text.replace(/\*\*([^*]+)\*\*/g, "$1").replace(/`([^`]+)`/g, "$1");
}

function shuffleIds(items: TheoryQuestion[], avoidFirstId?: string): string[] {
  const ids = items.map((q) => q.id);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  if (avoidFirstId && ids.length > 1 && ids[0] === avoidFirstId) {
    const swapIdx = 1 + Math.floor(Math.random() * (ids.length - 1));
    [ids[0], ids[swapIdx]] = [ids[swapIdx], ids[0]];
  }
  return ids;
}

type FontScale = "normal" | "large" | "xl";

const TOPIC_COLOR_MAP: Record<string, string> = {
  "AI & Machine Learning": "purple",
  JavaScript: "yellow",
  TypeScript: "blue",
  "Node.js & Express": "green",
  Databases: "orange",
  "Backend Engineering": "red",
  "System Design": "cyan",
  "Operating Systems": "indigo",
  "Computer Networks": "pink",
  "Programming & Architecture": "lime"
};

function getTopicColor(topic: string): string {
  return TOPIC_COLOR_MAP[topic] ?? "blue";
}

let cachedFullBank: TheoryQuestion[] | null = null;

export function RandomTheoryCard({
  initialQuestions,
  totalCount,
  topicCounts
}: {
  initialQuestions: TheoryQuestion[];
  totalCount: number;
  topicCounts: { topic: string; count: number }[];
}) {
  const [questions, setQuestions] = useState<TheoryQuestion[]>(
    () => cachedFullBank ?? initialQuestions
  );

  const topics = useMemo(() => {
    if (topicCounts.length > 0) {
      return ["All", ...topicCounts.map((t) => t.topic)];
    }
    const set = new Set<string>();
    for (const q of questions) set.add(q.topic);
    return ["All", ...Array.from(set)];
  }, [topicCounts, questions]);

  const [selectedTopic, setSelectedTopic] = useState<string>("All");
  const [deck, setDeck] = useState<string[]>([]);
  const [deckPos, setDeckPos] = useState<number>(0);
  const [history, setHistory] = useState<string[]>([]);
  const [overrideId, setOverrideId] = useState<string | null>(null);

  const [selfTest, setSelfTest] = useState<boolean>(false);
  const [revealed, setRevealed] = useState<boolean>(false);
  const [readCount, setReadCount] = useState<number>(1);
  const [fontScale, setFontScale] = useState<FontScale>("normal");
  const [copied, setCopied] = useState<boolean>(false);

  // Audio Mode (SpeechSynthesis)
  const [ttsSupported, setTtsSupported] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [speechRate, setSpeechRate] = useState<number>(1);
  const [autoNext, setAutoNext] = useState<boolean>(false);
  const autoNextRef = useRef<boolean>(false);
  const speechRateRef = useRef<number>(1);
  const autoTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Touch swipe tracking
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    autoNextRef.current = autoNext;
  }, [autoNext]);

  useEffect(() => {
    speechRateRef.current = speechRate;
  }, [speechRate]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setTtsSupported("speechSynthesis" in window);
      const savedScale = localStorage.getItem("prep_theory_font_v1") as FontScale | null;
      if (savedScale === "normal" || savedScale === "large" || savedScale === "xl") {
        setFontScale(savedScale);
      }
    }
  }, []);

  const pool = useMemo(() => {
    if (selectedTopic === "All") return questions;
    return questions.filter((q) => q.topic === selectedTopic);
  }, [questions, selectedTopic]);

  // Initialize shuffled deck on mount (using initial 20 cards for 0ms paint)
  const initializedRef = useRef(false);
  useEffect(() => {
    if (initializedRef.current || questions.length === 0) return;
    initializedRef.current = true;
    setDeck(shuffleIds(questions));
    setDeckPos(0);
  }, [questions]);

  // Lazily load full 2,210-card bank during browser idle time without blocking first paint
  useEffect(() => {
    if (cachedFullBank) {
      setQuestions(cachedFullBank);
      return;
    }
    let cancelled = false;
    const loadFull = () => {
      fetch("/api/theory-search")
        .then((res) => res.json())
        .then((data) => {
          if (!cancelled && Array.isArray(data) && data.length > 0) {
            cachedFullBank = data;
            setQuestions(data);
            setDeck((prevDeck) => {
              const currentShown = prevDeck[deckPos];
              const target =
                selectedTopic === "All"
                  ? data
                  : data.filter((q: TheoryQuestion) => q.topic === selectedTopic);
              const fullShuffled = shuffleIds(target, currentShown);
              if (currentShown) {
                return [currentShown, ...fullShuffled.filter((id) => id !== currentShown)];
              }
              return fullShuffled;
            });
            setDeckPos(0);
          }
        })
        .catch(() => {});
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === "function") {
      const idleId = win.requestIdleCallback(loadFull, { timeout: 600 });
      return () => {
        cancelled = true;
        win.cancelIdleCallback?.(idleId);
      };
    }
    const timer = setTimeout(loadFull, 150);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  const currentId = overrideId ?? deck[deckPos] ?? null;
  const current = useMemo(() => {
    if (!currentId) return null;
    return questions.find((q) => q.id === currentId) ?? null;
  }, [questions, currentId]);

  const stopSpeech = useCallback(() => {
    if (autoTimerRef.current) {
      clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  useEffect(() => {
    return () => stopSpeech();
  }, [stopSpeech]);

  const advanceDeck = useCallback(() => {
    if (pool.length === 0) return null;
    const prevId = current?.id;
    if (prevId) {
      setHistory((prev) => [...prev.slice(-49), prevId]);
    }
    setOverrideId(null);
    setRevealed(false);
    setReadCount((c) => c + 1);

    if (deckPos + 1 < deck.length) {
      const nextPos = deckPos + 1;
      setDeckPos(nextPos);
      return deck[nextPos];
    } else {
      const reshuffled = shuffleIds(pool, prevId);
      setDeck(reshuffled);
      setDeckPos(0);
      return reshuffled[0] ?? null;
    }
  }, [pool, current?.id, deckPos, deck]);

  const speakCard = useCallback(
    (card: TheoryQuestion) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      stopSpeech();

      const textParts = [
        `${card.topic}.`,
        stripMarkdownForSpeech(card.question),
        stripMarkdownForSpeech(card.explanation),
        card.keyTakeaway ? `Key takeaway: ${stripMarkdownForSpeech(card.keyTakeaway)}` : ""
      ].filter(Boolean);

      const utterance = new SpeechSynthesisUtterance(textParts.join(" "));
      utterance.rate = speechRateRef.current;
      utterance.onend = () => {
        setIsSpeaking(false);
        if (autoNextRef.current) {
          autoTimerRef.current = setTimeout(() => {
            const nextId = advanceDeck();
            if (nextId) {
              const nextCard = questions.find((q) => q.id === nextId);
              if (nextCard) speakCard(nextCard);
            }
          }, 1100);
        }
      };
      utterance.onerror = () => setIsSpeaking(false);

      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    },
    [stopSpeech, advanceDeck, questions]
  );

  const handleNext = useCallback(() => {
    const wasSpeaking = isSpeaking;
    stopSpeech();
    const nextId = advanceDeck();
    if (wasSpeaking && nextId) {
      const nextCard = questions.find((q) => q.id === nextId);
      if (nextCard) speakCard(nextCard);
    }
  }, [isSpeaking, stopSpeech, advanceDeck, questions, speakCard]);

  const handlePrev = useCallback(() => {
    if (history.length === 0) return;
    const wasSpeaking = isSpeaking;
    stopSpeech();
    const prevId = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    setOverrideId(prevId);
    setRevealed(false);
    if (wasSpeaking) {
      const prevCard = questions.find((q) => q.id === prevId);
      if (prevCard) speakCard(prevCard);
    }
  }, [history, isSpeaking, stopSpeech, questions, speakCard]);

  const handleTopicChange = (topic: string) => {
    stopSpeech();
    setSelectedTopic(topic);
    const nextPool = topic === "All" ? questions : questions.filter((q) => q.topic === topic);
    if (current) setHistory((prev) => [...prev.slice(-49), current.id]);
    const nextDeck = shuffleIds(nextPool, current?.id);
    setDeck(nextDeck);
    setDeckPos(0);
    setOverrideId(null);
    setRevealed(false);
    setReadCount((c) => c + 1);
  };

  const handleToggleSpeech = () => {
    if (!current) return;
    if (isSpeaking) {
      stopSpeech();
    } else {
      speakCard(current);
    }
  };

  const handleCycleFont = () => {
    const next: FontScale = fontScale === "normal" ? "large" : fontScale === "large" ? "xl" : "normal";
    setFontScale(next);
    if (typeof window !== "undefined") {
      localStorage.setItem("prep_theory_font_v1", next);
    }
  };

  const handleCopyCard = async () => {
    if (!current) return;
    const text = `[${current.topic} · ${current.subtopic}]\n${current.question}\n\n${current.explanation}\n\nKey Takeaway: ${current.keyTakeaway}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      // Ignore clipboard failure
    }
  };

  // Listen for Global Quick-Search selection
  useEffect(() => {
    const onSelectTheory = (e: Event) => {
      const custom = e as CustomEvent<{ id: string }>;
      if (!custom.detail?.id) return;
      stopSpeech();
      if (current) setHistory((prev) => [...prev.slice(-49), current.id]);
      setOverrideId(custom.detail.id);
      setRevealed(true);
      setReadCount((c) => c + 1);
    };
    window.addEventListener("prephub:select-theory", onSelectTheory);
    return () => window.removeEventListener("prephub:select-theory", onSelectTheory);
  }, [current, stopSpeech]);

  // Keyboard shortcuts on homepage
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (document.querySelector(".global-search-backdrop")) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key.toLowerCase() === "s") {
        e.preventDefault();
        setSelfTest((v) => !v);
        setRevealed(false);
      } else if (e.key.toLowerCase() === "r" && selfTest && !revealed) {
        e.preventDefault();
        setRevealed(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleNext, handlePrev, selfTest, revealed]);

  const isBlurred = selfTest && !revealed;
  const paragraphs = current
    ? current.explanation
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean)
    : [];

  return (
    <div className="theory-spotlight">
      <div className="theory-spotlight-header">
        <div className="theory-spotlight-title-wrap">
          <div className="eyebrow">On-the-Go Theory Reader</div>
          <h2>Random Deep-Dive Question</h2>
        </div>

        <div className="theory-spotlight-controls">
          <select
            aria-label="Filter theory topic"
            className="theory-topic-select"
            value={selectedTopic}
            onChange={(e) => handleTopicChange(e.target.value)}
          >
            {topics.map((t) => (
              <option key={t} value={t}>
                {t === "All" ? `All Topics (${totalCount.toLocaleString()})` : t}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="pill-btn"
            onClick={handleCycleFont}
            title="Cycle reading font size"
          >
            {fontScale === "normal" ? "A" : fontScale === "large" ? "A+" : "A++"}
          </button>

          <button
            type="button"
            className={`pill-btn ${selfTest ? "active" : ""}`}
            onClick={() => {
              setSelfTest((v) => !v);
              setRevealed(false);
            }}
            title="Shortcut: S"
          >
            {selfTest ? "Self-Test: On" : "Self-Test: Off"}
          </button>
        </div>
      </div>

      {!current ? (
        <div className="theory-card theory-card-loading">
          <div className="theory-question">Shuffling {questions.length.toLocaleString()} theory cards...</div>
        </div>
      ) : (
        <div
          className={`theory-card theory-font-${fontScale}`}
          data-topic-color={getTopicColor(current.topic)}
          onTouchStart={(e) => {
            if (e.touches.length === 1) {
              touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
            }
          }}
          onTouchEnd={(e) => {
            if (!touchStartRef.current || e.changedTouches.length !== 1) return;
            const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
            const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
            touchStartRef.current = null;
            if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.5) {
              if (dx < 0) handleNext();
              else handlePrev();
            }
          }}
        >
          <div className="theory-card-meta">
            <span className="theory-topic-pill">{current.topic}</span>
            {current.subtopic && <span className="theory-subtopic-pill">{current.subtopic}</span>}
            <div className="theory-meta-right">
              <button
                type="button"
                className="theory-mini-btn"
                onClick={handleCopyCard}
                title="Copy Q&A"
              >
                {copied ? "Copied" : "Copy"}
              </button>
              <span className="theory-id-label">#{current.id}</span>
            </div>
          </div>

          <h3 className="theory-question">{renderInlineRich(current.question)}</h3>

          {ttsSupported && (
            <div className="theory-audio-bar">
              <button
                type="button"
                className={`pill-btn ${isSpeaking ? "active" : ""}`}
                onClick={handleToggleSpeech}
              >
                {isSpeaking ? (
                  <>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <rect x="6" y="6" width="12" height="12" rx="2" />
                    </svg>
                    <span>Stop Audio</span>
                  </>
                ) : (
                  <>
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                    </svg>
                    <span>Listen</span>
                  </>
                )}
              </button>

              <button
                type="button"
                className="theory-mini-btn"
                onClick={() => setSpeechRate((r) => (r === 1 ? 1.25 : r === 1.25 ? 1.5 : 1))}
                title="Playback speed"
              >
                {speechRate}x
              </button>

              <button
                type="button"
                className={`theory-mini-btn ${autoNext ? "active" : ""}`}
                onClick={() => setAutoNext((v) => !v)}
                title="Automatically read the next card when finished"
              >
                Auto-Next: {autoNext ? "On" : "Off"}
              </button>
            </div>
          )}

          <div
            className={`theory-answer-wrap ${isBlurred ? "blurred" : ""}`}
            onClick={() => {
              if (isBlurred) setRevealed(true);
            }}
            role={isBlurred ? "button" : undefined}
            tabIndex={isBlurred ? 0 : undefined}
            onKeyDown={(e) => {
              if (isBlurred && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                setRevealed(true);
              }
            }}
          >
            {isBlurred && <div className="theory-reveal-hint">Tap to reveal explanation</div>}

            <div className="theory-explanation-body">
              {paragraphs.map((para, idx) => (
                <p key={idx} className="theory-explanation">
                  {renderInlineRich(para)}
                </p>
              ))}
            </div>

            {current.keyTakeaway && (
              <div className="theory-takeaway">
                <strong>Key Takeaway:</strong> {renderInlineRich(current.keyTakeaway)}
              </div>
            )}
          </div>

          <div className="theory-card-footer">
            <div className="theory-footer-left">
              <button
                type="button"
                className="pill-btn"
                onClick={handlePrev}
                disabled={history.length === 0}
                title="Shortcut: Left Arrow or Swipe Right"
              >
                Previous
              </button>
              <span className="theory-counter">
                Deck: {deckPos + 1}/{pool.length.toLocaleString()} · Read: {readCount}
              </span>
            </div>

            <button
              type="button"
              className="btn-primary theory-next-btn"
              onClick={handleNext}
              title="Shortcut: Right Arrow or Swipe Left"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="16 3 21 3 21 8" />
                <line x1="4" y1="20" x2="21" y2="3" />
                <polyline points="21 16 21 21 16 21" />
                <line x1="15" y1="15" x2="21" y2="21" />
                <line x1="4" y1="4" x2="9" y2="9" />
              </svg>
              <span>Next Random Question</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
