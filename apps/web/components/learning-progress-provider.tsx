"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { EMPTY_LEARNING_PROGRESS, parseStoredLearningProgress, toggleLessonBookmark, toggleLessonCompleted, type LearningProgress } from "@/lib/learning-progress";

const STORAGE_KEY = "algorithm-atlas-learning-progress-v1";
type ContextValue = { progress: LearningProgress; hydrated: boolean; toggleCompleted: (id: string) => void; toggleBookmark: (id: string) => void };
const LearningProgressContext = createContext<ContextValue | null>(null);

function readProgress(): LearningProgress {
  try { return parseStoredLearningProgress(window.localStorage.getItem(STORAGE_KEY)); }
  catch { return EMPTY_LEARNING_PROGRESS; }
}
function writeProgress(progress: LearningProgress) {
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); }
  catch { /* Keep progress in memory if browser storage is unavailable. */ }
}

export function LearningProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<LearningProgress>(EMPTY_LEARNING_PROGRESS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setProgress(readProgress());
    setHydrated(true);
    const handleStorage = (event: StorageEvent) => { if (event.key === STORAGE_KEY) setProgress(readProgress()); };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const toggleCompleted = useCallback((id: string) => {
    setProgress((current) => { const next = toggleLessonCompleted(current, id); writeProgress(next); return next; });
  }, []);
  const toggleBookmark = useCallback((id: string) => {
    setProgress((current) => { const next = toggleLessonBookmark(current, id); writeProgress(next); return next; });
  }, []);
  const value = useMemo(() => ({ progress, hydrated, toggleCompleted, toggleBookmark }), [progress, hydrated, toggleCompleted, toggleBookmark]);
  return <LearningProgressContext.Provider value={value}>{children}</LearningProgressContext.Provider>;
}

export function useLearningProgress() {
  const context = useContext(LearningProgressContext);
  if (!context) throw new Error("useLearningProgress must be used within LearningProgressProvider");
  return context;
}
