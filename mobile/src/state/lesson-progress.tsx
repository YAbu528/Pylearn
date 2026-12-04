import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

const STORAGE_KEY = "pylearn:device-lesson-progress:v1";

export type LessonProgressEntry = {
  lastOpenedAt?: string;
  quizBestScore?: number;
  completed?: boolean;
};

type LessonProgressContextValue = {
  progress: Record<string, LessonProgressEntry>;
  storageReady: boolean;
  storageError: string | null;
  completedCount: number;
  passedQuizCount: number;
  recordOpened: (lessonSlug: string) => void;
  recordQuizPassed: (lessonSlug: string) => void;
  markCompleted: (lessonSlug: string) => boolean;
};

const LessonProgressContext = createContext<LessonProgressContextValue | null>(null);

function sanitizeProgress(value: unknown): Record<string, LessonProgressEntry> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const cleaned: Record<string, LessonProgressEntry> = {};
  for (const [slug, raw] of Object.entries(value)) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) continue;
    const item = raw as Record<string, unknown>;
    cleaned[slug] = {
      ...(typeof item.lastOpenedAt === "string" ? { lastOpenedAt: item.lastOpenedAt } : {}),
      ...(typeof item.quizBestScore === "number" && Number.isFinite(item.quizBestScore)
        ? { quizBestScore: Math.max(0, Math.min(100, item.quizBestScore)) }
        : {}),
      ...(item.completed === true ? { completed: true } : {}),
    };
  }
  return cleaned;
}

export function LessonProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Record<string, LessonProgressEntry>>({});
  const [storageReady, setStorageReady] = useState(false);
  const [persistenceEnabled, setPersistenceEnabled] = useState(false);
  const [storageError, setStorageError] = useState<string | null>(null);
  const saveQueue = useRef<Promise<void>>(Promise.resolve());
  const progressRef = useRef(progress);
  progressRef.current = progress;

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((stored) => {
        if (!active) return;
        if (stored) setProgress(sanitizeProgress(JSON.parse(stored)));
        setPersistenceEnabled(true);
        setStorageReady(true);
      })
      .catch(() => {
        if (!active) return;
        setStorageError("Could not read saved progress from device storage.");
        setStorageReady(true);
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!storageReady || !persistenceEnabled) return;
    const snapshot = JSON.stringify(progress);
    saveQueue.current = saveQueue.current
      .catch(() => undefined)
      .then(() => AsyncStorage.setItem(STORAGE_KEY, snapshot))
      .then(() => setStorageError(null))
      .catch(() => setStorageError("Progress changed, but this device could not save it."));
  }, [progress, storageReady, persistenceEnabled]);

  const recordOpened = useCallback((lessonSlug: string) => {
    setProgress((current) => ({
      ...current,
      [lessonSlug]: {
        ...current[lessonSlug],
        lastOpenedAt: new Date().toISOString(),
      },
    }));
  }, []);

  const recordQuizPassed = useCallback((lessonSlug: string) => {
    setProgress((current) => ({
      ...current,
      [lessonSlug]: {
        ...current[lessonSlug],
        quizBestScore: Math.max(current[lessonSlug]?.quizBestScore ?? 0, 100),
      },
    }));
  }, []);

  const markCompleted = useCallback((lessonSlug: string) => {
    if ((progressRef.current[lessonSlug]?.quizBestScore ?? 0) < 100) return false;
    setProgress((current) => ({
      ...current,
      [lessonSlug]: { ...current[lessonSlug], completed: true },
    }));
    return true;
  }, []);

  const value = useMemo(() => {
    const entries = Object.values(progress);
    return {
      progress,
      storageReady,
      storageError,
      completedCount: entries.filter((entry) => entry.completed).length,
      passedQuizCount: entries.filter((entry) => (entry.quizBestScore ?? 0) >= 100).length,
      recordOpened,
      recordQuizPassed,
      markCompleted,
    };
  }, [progress, storageReady, storageError, recordOpened, recordQuizPassed, markCompleted]);

  return <LessonProgressContext.Provider value={value}>{children}</LessonProgressContext.Provider>;
}

export function useLessonProgress() {
  const context = useContext(LessonProgressContext);
  if (!context) throw new Error("useLessonProgress must be used inside LessonProgressProvider");
  return context;
}
