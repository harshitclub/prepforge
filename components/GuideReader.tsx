"use client";

import React, { useMemo, useState } from "react";
import type { FullGuide } from "@/lib/guides";

function renderInlineRich(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return <em key={idx}>{part.slice(1, -1)}</em>;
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

export function GuideReader({ guide }: { guide: FullGuide }) {
  const [query, setQuery] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [revealedQa, setRevealedQa] = useState<Record<string, boolean>>({});

  const totalCommands = useMemo(
    () =>
      guide.sections.reduce(
        (acc, s) => acc + (s.commands?.length ?? 0) + (s.qa?.length ?? 0),
        0
      ),
    [guide]
  );

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1300);
    } catch {
      // Ignore clipboard failure
    }
  };

  const q = query.trim().toLowerCase();

  const filteredSections = useMemo(() => {
    if (!q) return guide.sections;
    return guide.sections
      .map((sec) => {
        const secMatches =
          sec.title.toLowerCase().includes(q) ||
          sec.summary.toLowerCase().includes(q) ||
          sec.explanation.toLowerCase().includes(q);
        const matchingCommands = sec.commands?.filter(
          (c) =>
            c.cmd.toLowerCase().includes(q) ||
            c.desc.toLowerCase().includes(q) ||
            (c.example?.toLowerCase().includes(q) ?? false)
        );
        const matchingQa = sec.qa?.filter(
          (item) =>
            item.q.toLowerCase().includes(q) ||
            item.a.toLowerCase().includes(q) ||
            (item.code?.toLowerCase().includes(q) ?? false)
        );
        if (secMatches) return sec;
        if ((matchingCommands && matchingCommands.length > 0) || (matchingQa && matchingQa.length > 0)) {
          return { ...sec, commands: matchingCommands, qa: matchingQa };
        }
        return null;
      })
      .filter((s): s is NonNullable<typeof s> => Boolean(s));
  }, [guide.sections, q]);

  return (
    <section className="diagrams-page">
      <div className="diagrams-hero" data-topic-color={guide.meta.color}>
        <div>
          <div className="eyebrow">{guide.heroEyebrow}</div>
          <h1>{guide.heroTitle}</h1>
          <p>{guide.heroSubtitle}</p>
        </div>

        <div className="diagrams-filter-bar">
          <input
            type="search"
            className="diagrams-search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any command or topic (e.g. prune, mount, compose watch, buildx, logs)..."
            aria-label="Search guide commands and topics"
          />
          <span className="diagrams-count-pill">
            {guide.sections.length} Chapters · {totalCommands} Items
          </span>
        </div>
      </div>

      {filteredSections.length === 0 ? (
        <div className="empty-state">No commands or chapters match "{query}".</div>
      ) : (
        <div className="diagrams-list">
          {filteredSections.map((sec) => {
            const paragraphs = sec.explanation
              .split(/\n{2,}/)
              .map((p) => p.trim())
              .filter(Boolean);

            return (
              <article
                key={sec.id}
                id={`sec-${sec.id}`}
                className="diagram-gallery-card"
                data-topic-color={sec.color}
              >
                <div className="diagram-gallery-header">
                  <div className="diagram-gallery-meta">
                    <span className="diagram-num-badge">
                      Chapter {String(sec.number).padStart(2, "0")}
                    </span>
                    <span className="theory-topic-pill">{guide.meta.title}</span>
                  </div>
                  <h2>{sec.title}</h2>
                  <p className="diagram-gallery-subtitle">{sec.summary}</p>
                </div>

                {sec.diagram && (
                  <div className="diagram-card">
                    <div className="diagram-header">
                      <span className="diagram-header-left">{sec.diagram.title}</span>
                    </div>
                    <div
                      className="diagram-gallery-canvas"
                      style={{ border: "none", borderRadius: 0 }}
                      dangerouslySetInnerHTML={{ __html: sec.diagram.svg }}
                    />
                  </div>
                )}

                <div className="theory-explanation-body">
                  {paragraphs.map((para, idx) => (
                    <p key={idx} className="theory-explanation">
                      {renderInlineRich(para)}
                    </p>
                  ))}
                </div>

                {sec.keyTakeaway && (
                  <div className="theory-takeaway">
                    <strong>Key Takeaway:</strong> {renderInlineRich(sec.keyTakeaway)}
                  </div>
                )}

                {sec.codeBlocks &&
                  sec.codeBlocks.map((cb, cbIdx) => {
                    const key = `${sec.id}-cb-${cbIdx}`;
                    return (
                      <div key={key} className="code-block">
                        <div className="code-header">
                          <span>
                            {cb.title} ({cb.lang})
                          </span>
                          <button
                            type="button"
                            className="copy-code-btn"
                            onClick={() => handleCopy(key, cb.code)}
                          >
                            {copiedKey === key ? "Copied" : "Copy"}
                          </button>
                        </div>
                        <pre>
                          <code>{cb.code}</code>
                        </pre>
                      </div>
                    );
                  })}

                {sec.commands && sec.commands.length > 0 && (
                  <div className="guide-commands-wrap">
                    <div className="guide-commands-title">
                      CLI Commands ({sec.commands.length})
                    </div>
                    <div className="guide-command-list">
                      {sec.commands.map((c, cIdx) => {
                        const key = `${sec.id}-cmd-${cIdx}`;
                        return (
                          <div key={key} className="guide-command-card">
                            <div className="guide-command-top">
                              <code className="guide-cmd-text">{c.cmd}</code>
                              <button
                                type="button"
                                className="theory-mini-btn"
                                onClick={() => handleCopy(key, c.example || c.cmd)}
                              >
                                {copiedKey === key ? "Copied" : "Copy"}
                              </button>
                            </div>
                            <p className="guide-cmd-desc">{renderInlineRich(c.desc)}</p>
                            {c.useCase && (
                              <div className="guide-cmd-usecase">
                                <strong>Use Case:</strong> {renderInlineRich(c.useCase)}
                              </div>
                            )}
                            {c.flags && c.flags.length > 0 && (
                              <ul className="guide-cmd-flags">
                                {c.flags.map((f, fIdx) => (
                                  <li key={fIdx}>{renderInlineRich(f)}</li>
                                ))}
                              </ul>
                            )}
                            {c.example && (
                              <div className="guide-cmd-example">
                                <span>Example:</span> <code>{c.example}</code>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {sec.qa && sec.qa.length > 0 && (
                  <div className="guide-commands-wrap">
                    <div className="guide-commands-title">
                      Practice Questions &amp; Answers ({sec.qa.length})
                    </div>
                    <div className="guide-command-list">
                      {sec.qa.map((item, qIdx) => {
                        const qaKey = `${sec.id}-qa-${qIdx}`;
                        const isOpen = Boolean(revealedQa[qaKey]);
                        return (
                          <div key={qaKey} className="guide-qa-card">
                            <div className="guide-qa-top">
                              <strong className="guide-qa-question">
                                Q{qIdx + 1}. {renderInlineRich(item.q)}
                              </strong>
                              <button
                                type="button"
                                className={`theory-mini-btn ${isOpen ? "active" : ""}`}
                                onClick={() =>
                                  setRevealedQa((prev) => ({ ...prev, [qaKey]: !prev[qaKey] }))
                                }
                              >
                                {isOpen ? "Hide Answer" : "Show Answer"}
                              </button>
                            </div>

                            {item.code && (
                              <pre className="guide-qa-code">
                                <code>{item.code}</code>
                              </pre>
                            )}

                            {isOpen && (
                              <div className="guide-qa-answer">
                                {item.a
                                  .split(/\n{2,}/)
                                  .map((p) => p.trim())
                                  .filter(Boolean)
                                  .map((para, pIdx) => (
                                    <p key={pIdx}>{renderInlineRich(para)}</p>
                                  ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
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
