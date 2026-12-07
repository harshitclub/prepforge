"use client";

import React from "react";
import Link from "next/link";
import { usePrep } from "./PrepContext";
import type { TopicMeta } from "@/lib/topics";
import type { TheoryQuestion } from "@/lib/theory";
import { ChevronRightIcon, QuizIcon, TopicIcon } from "./Icons";
import { RandomTheoryCard } from "./RandomTheoryCard";

const TOPIC_COLOR_BY_ID: Record<string, string> = {
  javascript: "yellow",
  typescript: "blue",
  nodejs: "green",
  databases: "orange",
  backend: "red",
  "system-design": "cyan",
  "cn-os": "pink",
  dsa: "purple"
};

const TRACKS = [
  {
    id: "runtime",
    title: "Track 1 · Core Languages & Runtime",
    subtitle: "Master language internals, async event loops, type safety, and Express APIs.",
    topicIds: ["javascript", "typescript", "nodejs"]
  },
  {
    id: "architecture",
    title: "Track 2 · Data, Security & Architecture",
    subtitle: "Design scalable SQL/NoSQL/Redis/Vector schemas, secure backends, and AI-era systems.",
    topicIds: ["databases", "backend", "system-design"]
  },
  {
    id: "cs",
    title: "Track 3 · CS Foundations & Problem Solving",
    subtitle: "Networks, Linux OS internals, and Python + DSA pattern mastery.",
    topicIds: ["cn-os", "dsa"]
  }
];

export function HomeDashboard({
  topics,
  initialTheoryCards = [],
  theoryTotalCount = 0,
  theoryTopicCounts = []
}: {
  topics: TopicMeta[];
  initialTheoryCards?: TheoryQuestion[];
  theoryTotalCount?: number;
  theoryTopicCounts?: { topic: string; count: number }[];
}) {
  const { toggleQuizMode, quizMode } = usePrep();
  const totalQuestions = topics.reduce((sum, t) => sum + t.totalNum, 0);

  return (
    <section className="home-view">
      {/* Command Center Hero */}
      <div className="command-hero">
        <div className="command-hero-main">
          <div className="eyebrow">Backend &amp; Systems Interview Workspace</div>
          <h1>Master Backend Engineering, Step by Step</h1>
          <p>
            A complete, structured preparation hub covering JavaScript, TypeScript, Node.js, Databases, System Design,
            CN/OS, and Python DSA—backed by 24 visual architecture diagrams and interactive Quiz Mode.
          </p>
          <div className="hero-actions">
            <Link href="/topics/javascript" className="btn-primary">
              <span>Start Studying: JavaScript</span>
              <ChevronRightIcon />
            </Link>
            <button type="button" className={`pill-btn ${quizMode ? "active" : ""}`} onClick={toggleQuizMode}>
              <QuizIcon /> {quizMode ? "Quiz Mode: On" : "Enable Quiz Mode"}
            </button>
          </div>
        </div>

        <div className="command-kpis">
          <div className="kpi-card">
            <span className="kpi-label">Question Bank</span>
            <strong className="kpi-value" style={{ color: "var(--c-blue)" }}>
              {totalQuestions.toLocaleString()}
            </strong>
            <span className="kpi-sub">Questions &amp; drills</span>
          </div>
          <div className="kpi-card">
            <span className="kpi-label">Study Guides</span>
            <strong className="kpi-value" style={{ color: "var(--c-green)" }}>
              {topics.length}
            </strong>
            <span className="kpi-sub">Beginner → Advanced</span>
          </div>
          <Link href="/diagrams" className="kpi-card kpi-card-link">
            <span className="kpi-label">Visualizations</span>
            <strong className="kpi-value" style={{ color: "var(--c-orange)" }}>
              29
            </strong>
            <span className="kpi-sub">View all diagrams →</span>
          </Link>
          <div className="kpi-card">
            <span className="kpi-label">Theory Cards</span>
            <strong className="kpi-value" style={{ color: "var(--c-purple)" }}>
              {theoryTotalCount.toLocaleString()}
            </strong>
            <span className="kpi-sub">Random deep-dive Q&amp;As</span>
          </div>
        </div>
      </div>

      {/* On-the-Go Random Theory Reader */}
      {initialTheoryCards.length > 0 && (
        <RandomTheoryCard
          initialQuestions={initialTheoryCards}
          totalCount={theoryTotalCount}
          topicCounts={theoryTopicCounts}
        />
      )}

      {/* Study Tracks */}
      {TRACKS.map((track) => {
        const trackTopics = track.topicIds
          .map((id) => topics.find((t) => t.id === id))
          .filter((t): t is TopicMeta => Boolean(t));

        return (
          <div key={track.id} className="track-section">
            <div className="track-header">
              <h2>{track.title}</h2>
              <p>{track.subtitle}</p>
            </div>

            <div className="topic-grid">
              {trackTopics.map((t) => (
                <Link
                  key={t.id}
                  href={`/topics/${t.id}`}
                  className="topic-card"
                  data-topic-color={TOPIC_COLOR_BY_ID[t.id] ?? "blue"}
                >
                  <div className="topic-card-top">
                    <div className="topic-card-icon">
                      <TopicIcon id={t.id} size={17} />
                    </div>
                    <span className="topic-badge">{t.badge}</span>
                  </div>
                  <h3>{t.title}</h3>
                  <p>{t.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
