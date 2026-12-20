"use client";

import React, { useSyncExternalStore } from "react";
import { Sun, Moon } from "lucide-react";

type Theme = "linen" | "espresso";

const THEME_EVENT = "aiwithcole-theme-change";

function subscribeToClient(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getThemeSnapshot(): Theme {
  if (typeof document === "undefined") return "linen";
  return document.documentElement.getAttribute("data-theme") === "espresso"
    ? "espresso"
    : "linen";
}

function getServerThemeSnapshot(): Theme {
  return "linen";
}

const emptySubscribe = () => () => {};

export function ThemeToggle() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const theme = useSyncExternalStore(
    subscribeToClient,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  const toggleTheme = () => {
    const next: Theme = theme === "linen" ? "espresso" : "linen";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("aiwithcole-theme", next);
    } catch {
      // localStorage may fail in restricted/private contexts
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  if (!mounted) {
    return (
      <div className="h-8 w-20 rounded border border-[var(--border-main)] bg-[var(--bg-panel)] opacity-0" />
    );
  }

  return (
    <button
      onClick={toggleTheme}
      data-cursor-text={theme === "linen" ? "DARK" : "LIGHT"}
      className="group relative flex items-center gap-1.5 border border-[var(--border-main)] bg-[var(--bg-panel)] px-2.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-[var(--text-main)] transition-all duration-300 hover:border-[#E3342A] hover:text-[#E3342A] cursor-pointer"
      title={`Switch to ${theme === "linen" ? "Espresso Brown (Dark)" : "Linen White (Light)"} theme`}
      aria-label="Toggle theme"
    >
      {theme === "linen" ? (
        <>
          <Moon className="h-3 w-3 text-[#E3342A] transition-transform duration-300 group-hover:-rotate-12" />
          <span className="hidden sm:inline">ESPRESSO</span>
        </>
      ) : (
        <>
          <Sun className="h-3 w-3 text-[#E3342A] transition-transform duration-300 group-hover:rotate-45" />
          <span className="hidden sm:inline">LINEN</span>
        </>
      )}
    </button>
  );
}
