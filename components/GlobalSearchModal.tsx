"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { TopicMeta } from "@/lib/topics";
import type { TheoryQuestion } from "@/lib/theory";
import { CloseIcon, SearchIcon, TopicIcon } from "./Icons";

let cachedTheory: TheoryQuestion[] | null = null;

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

export function GlobalSearchModal({
  topics,
  open,
  onClose
}: {
  topics: TopicMeta[];
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState("");
  const [theoryList, setTheoryList] = useState<TheoryQuestion[]>(cachedTheory ?? []);
  const [loading, setLoading] = useState(false);
  const [previewCard, setPreviewCard] = useState<TheoryQuestion | null>(null);

  useEffect(() => {
    if (!open) {
      setPreviewCard(null);
      return;
    }
    setTimeout(() => inputRef.current?.focus(), 20);
    if (cachedTheory) {
      setTheoryList(cachedTheory);
      return;
    }
    setLoading(true);
    fetch("/api/theory-search")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          cachedTheory = data;
          setTheoryList(data);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (previewCard) setPreviewCard(null);
        else onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, previewCard, onClose]);

  const matchedTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return topics;
    return topics.filter(
      (t) => t.title.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q)
    );
  }, [topics, query]);

  const matchedTheory = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return theoryList.slice(0, 12);
    const hits: TheoryQuestion[] = [];
    for (const item of theoryList) {
      if (
        item.question.toLowerCase().includes(q) ||
        item.subtopic.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q) ||
        item.keyTakeaway.toLowerCase().includes(q)
      ) {
        hits.push(item);
        if (hits.length >= 24) break;
      }
    }
    return hits;
  }, [theoryList, query]);

  if (!open) return null;

  const handleSelectTheory = (item: TheoryQuestion) => {
    if (pathname === "/") {
      window.dispatchEvent(new CustomEvent("prephub:select-theory", { detail: { id: item.id } }));
      onClose();
    } else {
      setPreviewCard(item);
    }
  };

  return (
    <div
      className="global-search-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="global-search-modal" role="dialog" aria-modal="true" aria-label="Quick Search">
        <div className="global-search-header">
          <span className="search-icon">
            <SearchIcon />
          </span>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPreviewCard(null);
            }}
            placeholder="Search 2,210+ theory Q&As & 8 guides (e.g. MVCC, QUIC, Attention, B+Tree)..."
            autoComplete="off"
          />
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close search">
            <CloseIcon />
          </button>
        </div>

        <div className="global-search-body">
          {previewCard ? (
            <div className="global-search-preview">
              <button
                type="button"
                className="pill-btn"
                onClick={() => setPreviewCard(null)}
                style={{ alignSelf: "flex-start" }}
              >
                Back to results
              </button>
              <div className="theory-card-meta">
                <span className="theory-topic-pill">{previewCard.topic}</span>
                {previewCard.subtopic && (
                  <span className="theory-subtopic-pill">{previewCard.subtopic}</span>
                )}
                <span className="theory-id-label">#{previewCard.id}</span>
              </div>
              <h3 className="theory-question">{renderInlineRich(previewCard.question)}</h3>
              <div className="theory-explanation-body">
                {previewCard.explanation
                  .split(/\n{2,}/)
                  .map((p) => p.trim())
                  .filter(Boolean)
                  .map((para, idx) => (
                    <p key={idx} className="theory-explanation">
                      {renderInlineRich(para)}
                    </p>
                  ))}
              </div>
              {previewCard.keyTakeaway && (
                <div className="theory-takeaway">
                  <strong>Key Takeaway:</strong> {renderInlineRich(previewCard.keyTakeaway)}
                </div>
              )}
            </div>
          ) : (
            <>
              {matchedTopics.length > 0 && (
                <div className="global-search-group">
                  <div className="global-search-label">Study Guides</div>
                  <div className="global-search-list">
                    {matchedTopics.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        className="global-search-item"
                        onClick={() => {
                          router.push(`/topics/${t.id}`);
                          onClose();
                        }}
                      >
                        <span className="global-search-item-icon">
                          <TopicIcon id={t.id} size={15} />
                        </span>
                        <span className="global-search-item-main">
                          <strong>{t.title}</strong>
                          <span>{t.desc}</span>
                        </span>
                        <span className="topic-badge">{t.badge}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="global-search-group">
                <div className="global-search-label">
                  Theory Q&amp;As {loading ? "(Loading...)" : `(${matchedTheory.length})`}
                </div>
                {matchedTheory.length === 0 && !loading ? (
                  <div className="global-search-empty">No matching theory questions found.</div>
                ) : (
                  <div className="global-search-list">
                    {matchedTheory.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className="global-search-item"
                        onClick={() => handleSelectTheory(item)}
                      >
                        <span className="global-search-item-main">
                          <strong>{item.question}</strong>
                          <span>
                            {item.topic} · {item.subtopic}
                          </span>
                        </span>
                        <span className="theory-id-label">#{item.id}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
