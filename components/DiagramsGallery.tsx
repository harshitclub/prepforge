"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import type { ArchitectureDiagram, DiagramTopicMeta } from "@/lib/architecture-diagrams";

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

export function DiagramsGallery({
  topicMeta,
  allTopics,
  diagrams
}: {
  topicMeta: DiagramTopicMeta;
  allTopics: DiagramTopicMeta[];
  diagrams: ArchitectureDiagram[];
}) {
  const [filterText, setFilterText] = useState<string>("");

  const filtered = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    if (!q) return diagrams;
    return diagrams.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.subtitle.toLowerCase().includes(q) ||
        d.explanation.toLowerCase().includes(q)
    );
  }, [diagrams, filterText]);

  return (
    <section className="diagrams-page">
      <div className="diagrams-hero" data-topic-color={topicMeta.color}>
        <div className="diagrams-breadcrumb-row">
          <Link href="/diagrams" className="pill-btn">
            ← All Diagram Tracks
          </Link>
          <span className="diagrams-count-pill">
            {filtered.length} of {diagrams.length} Diagrams
          </span>
        </div>

        <div>
          <div className="eyebrow">Visual Architecture Track</div>
          <h1>{topicMeta.title} Diagrams</h1>
          <p>{topicMeta.description}</p>
        </div>

        <div className="diagrams-filter-bar">
          <input
            type="search"
            className="diagrams-search-input"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder={`Search within ${topicMeta.title} diagrams...`}
            aria-label={`Search ${topicMeta.title} diagrams`}
          />
        </div>

        <div className="filter-pills">
          {allTopics.map((t) => (
            <Link
              key={t.slug}
              href={`/diagrams/${t.slug}`}
              className={`filter-pill ${t.slug === topicMeta.slug ? "active" : ""}`}
            >
              {t.title}
            </Link>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">No diagrams match your filter. Try clearing the search box.</div>
      ) : (
        <div className="diagrams-list">
          {filtered.map((d, idx) => {
            const paragraphs = d.explanation
              .split(/\n{2,}/)
              .map((p) => p.trim())
              .filter(Boolean);

            return (
              <article
                key={d.id}
                id={`sec-${d.id}`}
                className="diagram-gallery-card"
                data-topic-color={d.color}
              >
                <div className="diagram-gallery-header">
                  <div className="diagram-gallery-meta">
                    <span className="diagram-num-badge">#{String(idx + 1).padStart(2, "0")}</span>
                    <span className="theory-topic-pill">{topicMeta.title}</span>
                  </div>
                  <h2>{d.title}</h2>
                  <p className="diagram-gallery-subtitle">{d.subtitle}</p>
                </div>

                <div
                  className="diagram-gallery-canvas"
                  dangerouslySetInnerHTML={{ __html: d.svg }}
                />

                {d.steps.length > 0 && (
                  <div className="diagram-steps-grid">
                    {d.steps.map((step, sIdx) => (
                      <div key={sIdx} className="diagram-step-item">
                        <span className="diagram-step-num">{sIdx + 1}</span>
                        <span>{renderInlineRich(step)}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="theory-explanation-body">
                  {paragraphs.map((para, pIdx) => (
                    <p key={pIdx} className="theory-explanation">
                      {renderInlineRich(para)}
                    </p>
                  ))}
                </div>

                {d.keyTakeaway && (
                  <div className="theory-takeaway">
                    <strong>Key Takeaway:</strong> {renderInlineRich(d.keyTakeaway)}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
