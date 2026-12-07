"use client";

import React, { useMemo, useState } from "react";
import type { ArchitectureDiagram } from "@/lib/architecture-diagrams";
import { DIAGRAM_CATEGORIES } from "@/lib/architecture-diagrams";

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

export function DiagramsGallery({ diagrams }: { diagrams: ArchitectureDiagram[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [filterText, setFilterText] = useState<string>("");

  const filtered = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return diagrams.filter((d) => {
      if (selectedCategory !== "All" && d.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        d.title.toLowerCase().includes(q) ||
        d.subtitle.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.explanation.toLowerCase().includes(q)
      );
    });
  }, [diagrams, selectedCategory, filterText]);

  return (
    <section className="diagrams-page">
      <div className="diagrams-hero">
        <div>
          <div className="eyebrow">Visual Architecture Library</div>
          <h1>How Everything Works — {diagrams.length} Interactive Diagrams</h1>
          <p>
            Every core concept from JavaScript, Node.js, Databases, Networking, System Design, OS,
            and AI explained visually with step-by-step flows and intuitive stories.
          </p>
        </div>

        <div className="diagrams-filter-bar">
          <input
            type="search"
            className="diagrams-search-input"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Filter diagrams (e.g. Node.js, MVCC, QUIC, RAG, B+Tree)..."
            aria-label="Filter diagrams"
          />
          <span className="diagrams-count-pill">
            Showing {filtered.length} of {diagrams.length}
          </span>
        </div>

        <div className="filter-pills">
          {DIAGRAM_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-pill ${selectedCategory === cat ? "active" : ""}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">No diagrams match your filter. Try clearing the search box.</div>
      ) : (
        <div className="diagrams-list">
          {filtered.map((d) => {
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
                    <span className="diagram-num-badge">#{String(d.number).padStart(2, "0")}</span>
                    <span className="theory-topic-pill">{d.category}</span>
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
                    {d.steps.map((step, idx) => (
                      <div key={idx} className="diagram-step-item">
                        <span className="diagram-step-num">{idx + 1}</span>
                        <span>{renderInlineRich(step)}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="theory-explanation-body">
                  {paragraphs.map((para, idx) => (
                    <p key={idx} className="theory-explanation">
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
