"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react";
import { EMPTY_LEARNING_PROGRESS, parseStoredLearningProgress, toggleLessonBookmark, toggleLessonCompleted, type LearningProgress } from "@/lib/learning-progress";

const STORAGE_KEY = "algorithm-atlas-learning-progress-v1";
type Snapshot = { progress: LearningProgress; hydrated: boolean };
type ContextValue = Snapshot & { toggleCompleted: (id: string) => void; toggleBookmark: (id: string) => void };

const serverSnapshot: Snapshot = { progress: EMPTY_LEARNING_PROGRESS, hydrated: false };
let currentSnapshot: Snapshot = serverSnapshot;
const listeners = new Set<() => void>();
const LearningProgressContext = createContext<ContextValue | null>(null);

function readProgress(): LearningProgress {
  try { return parseStoredLearningProgress(window.localStorage.getItem(STORAGE_KEY)); }
  catch { return EMPTY_LEARNING_PROGRESS; }
}
function notify() { listeners.forEach((listener) => listener()); }
function writeProgress(progress: LearningProgress) {
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); }
  catch { /* Keep progress in memory if browser storage is unavailable. */ }
  currentSnapshot = { progress, hydrated: true };
  notify();
}
function handleStorage(event: StorageEvent) {
  if (event.key === STORAGE_KEY || event.key === null) {
    currentSnapshot = { progress: readProgress(), hydrated: true };
    notify();
  }
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!currentSnapshot.hydrated) currentSnapshot = { progress: readProgress(), hydrated: true };
  window.addEventListener("storage", handleStorage);
  listener();
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}
function getSnapshot() { return currentSnapshot; }
function getServerSnapshot() { return serverSnapshot; }

export function LearningProgressProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const toggleCompleted = useCallback((id: string) => {
    writeProgress(toggleLessonCompleted(currentSnapshot.progress, id));
  }, []);
  const toggleBookmark = useCallback((id: string) => {
    writeProgress(toggleLessonBookmark(currentSnapshot.progress, id));
  }, []);
  const value = useMemo(() => ({ ...snapshot, toggleCompleted, toggleBookmark }), [snapshot, toggleCompleted, toggleBookmark]);
  return <LearningProgressContext.Provider value={value}>{children}</LearningProgressContext.Provider>;
}

export function useLearningProgress() {
  const context = useContext(LearningProgressContext);
  if (!context) throw new Error("useLearningProgress must be used within LearningProgressProvider");
  return context;
}
