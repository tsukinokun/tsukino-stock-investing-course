/**
 * 学習の進み具合の保存先を切り替えられるようにするための窓口。
 * 今はブラウザ（localStorage）に保存し、あとで Supabase 版を作って差し替える想定です。
 */

export type LessonRecord = {
  /** 合格した日時（ISO 8601） */
  passedAt: string;
  /** これまでの最高正解数 */
  bestScore: number;
};

export type ProgressState = {
  /** 合格した記事。キーは記事の slug */
  passed: Record<string, LessonRecord>;
};

export const emptyProgress: ProgressState = { passed: {} };

export interface ProgressStore {
  load(): Promise<ProgressState>;
  /** 合格を記録し、更新後の状態を返す */
  markPassed(slug: string, score: number): Promise<ProgressState>;
}
