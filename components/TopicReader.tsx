"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { usePrep } from "./PrepContext";
import type { ParsedTopic } from "@/lib/topics";
import { getSectionDiagram, getSubsectionDiagram } from "@/lib/diagrams";
import { ArrowLeftIcon, DiagramIcon, EyeIcon, ShuffleIcon, TopicIcon } from "./Icons";

export function TopicReader({ topic }: { topic: ParsedTopic }) {
  const { searchQuery, quizMode } = usePrep();
  const [activeSectionId, setActiveSectionId] = useState("all");
  const [revealedIds, setRevealedIds] = useState<Set<string>>(new Set());
  const [flashUid, setFlashUid] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const q = searchQuery.trim().toLowerCase();

  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    const copyBtn = target.closest(".copy-code-btn") as HTMLButtonElement | null;
    if (copyBtn) {
      const pre = copyBtn.closest(".code-block")?.querySelector("pre");
      if (pre) {
        navigator.clipboard?.writeText(pre.innerText).then(() => {
          copyBtn.textContent = "Copied";
          setTimeout(() => {
            copyBtn.textContent = "Copy";
          }, 1500);
        });
      }
    }
  };

  const toggleReveal = (uid: string) => {
    if (!quizMode) return;
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(uid)) next.delete(uid);
      else next.add(uid);
      return next;
    });
  };

  const handleRandomPractice = () => {
    const root = containerRef.current;
    if (!root) return;
    const cards = Array.from(root.querySelectorAll<HTMLElement>(".q-card[data-uid]"));
    if (cards.length === 0) return;
    const pick = cards[Math.floor(Math.random() * cards.length)];
    const uid = pick.dataset.uid!;
    setFlashUid(uid);
    pick.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => setFlashUid((cur) => (cur === uid ? null : cur)), 2000);
  };

  let visibleCount = 0;
  const renderedSections = topic.sections
    .filter((sec) => activeSectionId === "all" || activeSectionId === sec.id)
    .map((sec) => {
      const renderedSubs = sec.subsections
        .map((sub, subIdx) => {
          const renderedBlocks = sub.blocks.filter((blk) => {
            if (blk.type === "intro") {
              if (q && !blk.searchText.includes(q)) return false;
              return true;
            }
            if (q && !blk.searchText.includes(q)) return false;
            visibleCount++;
            return true;
          });

          if (renderedBlocks.length === 0) return null;
          const subDiagram = !q ? getSubsectionDiagram(topic.meta.id, sub.title) : null;

          return (
            <div key={`${sec.id}-sub-${subIdx}`}>
              {sub.title && (
                <h3 className="subsection-heading" dangerouslySetInnerHTML={{ __html: sub.titleHtml }} />
              )}
              {subDiagram && (
                <div className="diagram-card">
                  <div className="diagram-header">
                    <span className="diagram-header-left">
                      <DiagramIcon /> Visual Diagram
                    </span>
                    <span>{subDiagram.title}</span>
                  </div>
                  <div className="diagram-body" dangerouslySetInnerHTML={{ __html: subDiagram.svg }} />
                </div>
              )}
              {renderedBlocks.map((blk, bIdx) => {
                if (blk.type === "intro") {
                  return (
                    <div
                      key={`${sec.id}-intro-${bIdx}`}
                      className="intro-block"
                      dangerouslySetInnerHTML={{ __html: blk.html }}
                    />
                  );
                }

                const isRevealed = revealedIds.has(blk.uid);

                return (
                  <article
                    key={blk.uid}
                    data-uid={blk.uid}
                    className={`q-card ${isRevealed ? "revealed" : ""} ${
                      flashUid === blk.uid ? "highlight-flash" : ""
                    }`}
                  >
                    <div className="q-header">
                      <div className="q-title" dangerouslySetInnerHTML={{ __html: blk.titleHtml }} />
                    </div>

                    {blk.concepts.length > 0 && (
                      <div className="concepts-row">
                        {blk.concepts.map((c, idx) => (
                          <span key={idx} className="concept-tag">
                            {c}
                          </span>
                        ))}
                      </div>
                    )}

                    {blk.promptHtml && <div dangerouslySetInnerHTML={{ __html: blk.promptHtml }} />}

                    <div className="reveal-hint">
                      <EyeIcon /> Click blurred answer to reveal
                    </div>
                    <div
                      className={`q-body ${blk.answerHtml ? "has-answer" : ""} ${isRevealed ? "revealed" : ""}`}
                      onClick={() => toggleReveal(blk.uid)}
                      dangerouslySetInnerHTML={{ __html: blk.answerHtml }}
                    />
                  </article>
                );
              })}
            </div>
          );
        })
        .filter(Boolean);

      if (renderedSubs.length === 0) return null;
      const secDiagram = !q ? getSectionDiagram(topic.meta.id, sec.id, sec.title) : null;

      return (
        <section key={sec.id}>
          <h2 id={`sec-${sec.id}`} className="section-heading" dangerouslySetInnerHTML={{ __html: sec.titleHtml }} />
          {secDiagram && (
            <div className="diagram-card">
              <div className="diagram-header">
                <span className="diagram-header-left">
                  <DiagramIcon /> Visual Diagram
                </span>
                <span>{secDiagram.title}</span>
              </div>
              <div className="diagram-body" dangerouslySetInnerHTML={{ __html: secDiagram.svg }} />
            </div>
          )}
          {renderedSubs}
        </section>
      );
    })
    .filter(Boolean);

  return (
    <section ref={containerRef} className="topic-view" onClick={handleContainerClick}>
      <div className="topic-header">
        <div className="topic-title-wrap">
          <h1>
            <TopicIcon id={topic.meta.id} size={22} /> {topic.meta.title}
          </h1>
          <p>
            {topic.meta.desc} · Showing <strong>{visibleCount}</strong> items
          </p>
        </div>
        <div className="topic-controls">
          <button
            type="button"
            className="pill-btn"
            onClick={handleRandomPractice}
            title="Jump to a random question"
          >
            <ShuffleIcon /> Random Question
          </button>
          <Link href="/" className="pill-btn">
            <ArrowLeftIcon /> All Topics
          </Link>
        </div>
      </div>

      <div className="filter-pills">
        <button
          type="button"
          className={`filter-pill ${activeSectionId === "all" ? "active" : ""}`}
          onClick={() => setActiveSectionId("all")}
        >
          All Sections
        </button>
        {topic.sections.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`filter-pill ${activeSectionId === s.id ? "active" : ""}`}
            onClick={() => setActiveSectionId(s.id)}
          >
            {s.title.replace(/^Part \d+:\s*|^Level \d+:\s*|^Phase \d+[^:]*:\s*/i, "").slice(0, 32)}
          </button>
        ))}
      </div>

      <div className={quizMode ? "quiz-active" : ""}>
        {renderedSections.length > 0 ? (
          renderedSections
        ) : (
          <div className="empty-state">No matching questions found. Try clearing your search.</div>
        )}
      </div>
    </section>
  );
}
