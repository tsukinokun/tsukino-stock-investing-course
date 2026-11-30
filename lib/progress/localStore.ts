import { emptyProgress, type ProgressState, type ProgressStore } from "./store";

const KEY = "tsukino-stock-course:progress:v1";

function read(): ProgressState {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return emptyProgress;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return { passed: parsed.passed ?? {} };
  } catch {
    // プライベートモードや保存の無効化で読めないときは、空の状態で続ける
    return emptyProgress;
  }
}

function write(state: ProgressState) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // 保存できなくても画面上の状態はそのまま使えるようにする
  }
}

export const localProgressStore: ProgressStore = {
  async load() {
    return read();
  },
  async markPassed(slug, score) {
    const current = read();
    const previous = current.passed[slug];
    const next: ProgressState = {
      passed: {
        ...current.passed,
        [slug]: {
          passedAt: previous?.passedAt ?? new Date().toISOString(),
          bestScore: Math.max(previous?.bestScore ?? 0, score),
        },
      },
    };
    write(next);
    return next;
  },
};
