"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

const THEME_KEY = "prep_theme_v1";

interface PrepContextValue {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  quizMode: boolean;
  toggleQuizMode: () => void;
  theme: "dark" | "light";
  toggleTheme: () => void;
}

const PrepContext = createContext<PrepContextValue | null>(null);

export function PrepProvider({ children }: { children: React.ReactNode }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [quizMode, setQuizMode] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("light");

  useEffect(() => {
    const savedTheme = (localStorage.getItem(THEME_KEY) as "dark" | "light") || "light";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(THEME_KEY, next);
      return next;
    });
  };

  return (
    <PrepContext.Provider
      value={{
        searchQuery,
        setSearchQuery,
        quizMode,
        toggleQuizMode: () => setQuizMode((v) => !v),
        theme,
        toggleTheme
      }}
    >
      {children}
    </PrepContext.Provider>
  );
}

export function usePrep() {
  const ctx = useContext(PrepContext);
  if (!ctx) throw new Error("usePrep must be used inside PrepProvider");
  return ctx;
}
