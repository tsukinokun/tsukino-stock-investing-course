"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { localProgressStore } from "@/lib/progress/localStore";
import { emptyProgress, type ProgressState, type ProgressStore } from "@/lib/progress/store";

type ProgressContextValue = {
  progress: ProgressState;
  /** 保存先から読み込み終わったか（読み込み前は「未合格」と誤表示しないために使う） */
  ready: boolean;
  markPassed: (slug: string, score: number) => Promise<void>;
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({
  children,
  store = localProgressStore,
}: {
  children: React.ReactNode;
  store?: ProgressStore;
}) {
  const [progress, setProgress] = useState<ProgressState>(emptyProgress);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    store.load().then((state) => {
      if (cancelled) return;
      setProgress(state);
      setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, [store]);

  const markPassed = useCallback(
    async (slug: string, score: number) => {
      setProgress(await store.markPassed(slug, score));
    },
    [store],
  );

  return (
    <ProgressContext.Provider value={{ progress, ready, markPassed }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const value = useContext(ProgressContext);
  if (!value) throw new Error("useProgress は ProgressProvider の中で使ってください");
  return value;
}
