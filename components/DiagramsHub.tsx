"use client";

import React from "react";
import Link from "next/link";
import type { ArchitectureDiagram, DiagramTopicMeta } from "@/lib/architecture-diagrams";

export function DiagramsHub({
  topics,
  diagrams
}: {
  topics: DiagramTopicMeta[];
  diagrams: ArchitectureDiagram[];
}) {
  return (
    <section className="diagrams-page">
      <div className="diagrams-hero">
        <div>
          <div className="eyebrow">Visual Architecture Library</div>
          <h1>How Everything Works — {diagrams.length} Interactive Diagrams</h1>
          <p>
            Choose a topic track below to explore color-coded architecture diagrams with
            step-by-step flows, everyday analogies, and deep technical explanations.
          </p>
        </div>

        <div className="filter-pills">
          {topics.map((t) => (
            <Link key={t.slug} href={`/diagrams/${t.slug}`} className="filter-pill">
              {t.title}
            </Link>
          ))}
        </div>
      </div>

      <div className="diagram-hub-grid">
        {topics.map((topic, idx) => {
          const items = diagrams.filter((d) => d.topicSlug === topic.slug);
          return (
            <Link
              key={topic.slug}
              href={`/diagrams/${topic.slug}`}
              className="diagram-hub-card"
              data-topic-color={topic.color}
            >
              <div className="diagram-hub-card-top">
                <span className="diagram-num-badge">Track {idx + 1}</span>
                <span className="topic-badge">{items.length} SVGs</span>
              </div>

              <h2>{topic.title}</h2>
              <p className="diagram-hub-desc">{topic.description}</p>

              <ul className="diagram-hub-preview-list">
                {items.slice(0, 4).map((d) => (
                  <li key={d.id}>{d.title}</li>
                ))}
                {items.length > 4 && (
                  <li className="diagram-hub-more">+{items.length - 4} more diagrams →</li>
                )}
              </ul>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
