"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePrep } from "./PrepContext";
import { DIAGRAM_TOPICS } from "@/lib/diagram-helpers";
import { GUIDES } from "@/lib/guides";
import { DSA_TOPICS } from "@/lib/dsa-guides";
import type { TopicMeta } from "@/lib/topics";
import {
  ArrowUpIcon,
  BrandIcon,
  CloseIcon,
  MenuIcon,
  MoonIcon,
  QuizIcon,
  SearchIcon,
  SunIcon,
  TopicIcon
} from "./Icons";
import { GlobalSearchModal } from "./GlobalSearchModal";

interface SectionLink {
  id: string;
  title: string;
}

interface PrepShellProps {
  topics: TopicMeta[];
  activeTopicId?: string;
  activeRoute?: "home" | "diagrams" | "guides" | "dsa";
  activeDiagramTopic?: string;
  activeGuideSlug?: string;
  activeDsaSlug?: string;
  sections?: SectionLink[];
  children: React.ReactNode;
}

export function PrepShell({
  topics,
  activeTopicId,
  activeRoute,
  activeDiagramTopic,
  activeGuideSlug,
  activeDsaSlug,
  sections = [],
  children
}: PrepShellProps) {
  const router = useRouter();
  const { searchQuery, setSearchQuery, quizMode, toggleQuizMode, theme, toggleTheme } = usePrep();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [quickOpen, setQuickOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0);
      setShowTop(window.scrollY >= 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setQuickOpen((v) => !v);
        return;
      }
      if (e.key === "/" && document.activeElement !== searchRef.current) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    if (!activeTopicId && val.trim()) {
      router.push("/topics/javascript");
    }
  };

  return (
    <>
      <div className="reading-progress" style={{ width: `${scrollPct}%` }} />

      <header className="topbar">
        <div className="topbar-left">
          <button
            className="icon-btn mobile-only"
            aria-label="Toggle Menu"
            title="Menu"
            onClick={() => setSidebarOpen((v) => !v)}
          >
            <MenuIcon />
          </button>
          <Link href="/" className="brand" onClick={() => setSidebarOpen(false)}>
            <span className="brand-logo">
              <BrandIcon size={15} />
            </span>
            <span className="brand-text">Backend Prep Hub</span>
          </Link>
        </div>

        <div className="search-wrap">
          <span className="search-icon">
            <SearchIcon />
          </span>
          <input
            ref={searchRef}
            type="search"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search questions, concepts, SQL, Redis..."
            autoComplete="off"
          />
          {searchQuery ? (
            <button className="clear-btn" title="Clear search" onClick={() => setSearchQuery("")}>
              <CloseIcon />
            </button>
          ) : (
            <kbd className="kbd-hint">/</kbd>
          )}
        </div>

        <div className="topbar-actions">
          <button
            type="button"
            className="pill-btn"
            title="Quick search all 2,210+ theory Q&As (Ctrl+K)"
            onClick={() => setQuickOpen(true)}
          >
            <SearchIcon /> <span className="hide-sm">Quick Jump</span>
          </button>
          <button
            className={`pill-btn ${quizMode ? "active" : ""}`}
            title="Blur answers to test yourself"
            onClick={toggleQuizMode}
          >
            <QuizIcon /> <span className="hide-sm">Quiz Mode</span>
          </button>
          <button className="icon-btn" aria-label="Toggle theme" title="Toggle Dark/Light" onClick={toggleTheme}>
            {theme === "dark" ? <MoonIcon /> : <SunIcon />}
          </button>
        </div>
      </header>

      <div className="layout">
        {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

        <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
          <div className="sidebar-section">
            <div className="sidebar-label">Visual Library</div>
            <nav className="topic-nav">
              <Link
                href="/diagrams"
                className={`topic-item ${activeRoute === "diagrams" && !activeDiagramTopic ? "active" : ""}`}
                onClick={() => setSidebarOpen(false)}
              >
                <span className="topic-item-left">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="14" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                  </svg>
                  <span className="topic-item-title">All Diagrams</span>
                </span>
                <span className="topic-badge">63 SVGs</span>
              </Link>
              {activeRoute === "diagrams" && (
                <div className="diagram-sub-nav">
                  {DIAGRAM_TOPICS.map((dt) => (
                    <Link
                      key={dt.slug}
                      href={`/diagrams/${dt.slug}`}
                      className={`section-link ${activeDiagramTopic === dt.slug ? "active" : ""}`}
                      onClick={() => setSidebarOpen(false)}
                    >
                      {dt.title}
                    </Link>
                  ))}
                </div>
              )}
            </nav>
          </div>

          <div className="sidebar-section">
            <div className="sidebar-label">Guides</div>
            <nav className="topic-nav">
              {GUIDES.map((g) => (
                <Link
                  key={g.slug}
                  href={`/guides/${g.slug}`}
                  className={`topic-item ${activeRoute === "guides" && activeGuideSlug === g.slug ? "active" : ""}`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <span className="topic-item-left">
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                      <line x1="12" y1="22.08" x2="12" y2="12" />
                    </svg>
                    <span className="topic-item-title">{g.title}</span>
                  </span>
                  <span className="topic-badge">{g.badge}</span>
                </Link>
              ))}
            </nav>
          </div>

          <div className="sidebar-section">
            <div className="sidebar-label">Study Topics</div>
            <nav className="topic-nav">
              {topics.map((t) => (
                <Link
                  key={t.id}
                  href={`/topics/${t.id}`}
                  className={`topic-item ${activeTopicId === t.id ? "active" : ""}`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <span className="topic-item-left">
                    <TopicIcon id={t.id} size={15} />
                    <span className="topic-item-title">{t.title}</span>
                  </span>
                  <span className="topic-badge">{t.badge}</span>
                </Link>
              ))}
            </nav>
          </div>

          <div className="sidebar-section">
            <div className="sidebar-label">DSA</div>
            <nav className="topic-nav">
              {DSA_TOPICS.map((d) => (
                <Link
                  key={d.slug}
                  href={`/dsa/${d.slug}`}
                  className={`topic-item ${activeRoute === "dsa" && activeDsaSlug === d.slug ? "active" : ""}`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <span className="topic-item-left">
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="18" y1="20" x2="18" y2="10" />
                      <line x1="12" y1="20" x2="12" y2="4" />
                      <line x1="6" y1="20" x2="6" y2="14" />
                    </svg>
                    <span className="topic-item-title">{d.title}</span>
                  </span>
                  <span className="topic-badge">{d.badge}</span>
                </Link>
              ))}
            </nav>
          </div>

          {sections.length > 0 && (
            <div className="sidebar-section">
              <div className="sidebar-label">Sections in Topic</div>
              <nav className="section-nav">
                {sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#sec-${s.id}`}
                    className="section-link"
                    onClick={() => setSidebarOpen(false)}
                  >
                    {s.title}
                  </a>
                ))}
              </nav>
            </div>
          )}
        </aside>

        <main className="main-content">{children}</main>
      </div>

      {showTop && (
        <button
          className="back-to-top"
          title="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUpIcon />
        </button>
      )}
      <GlobalSearchModal topics={topics} open={quickOpen} onClose={() => setQuickOpen(false)} />
    </>
  );
}
