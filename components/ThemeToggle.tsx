"use client";

import { THEME_KEY } from "@/lib/theme";

/** ライトモード／ダークモードの切り替えボタン。表示する文字は CSS の dark: で出し分ける。 */
export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const current =
      root.dataset.theme ??
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      window.localStorage.setItem(THEME_KEY, next);
    } catch {
      // 保存できなくても、今の画面の切り替えはそのまま効く
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="ライトモードとダークモードを切り替える"
      className="rounded border border-line px-2 py-1 text-muted hover:bg-panel-2 hover:text-ink"
    >
      {/* スマホでは記号だけ表示して、ヘッダーからはみ出さないようにする */}
      <span className="dark:hidden">
        ☾<span className="hidden sm:inline"> ダーク</span>
      </span>
      <span className="hidden dark:inline">
        ☀<span className="hidden sm:inline"> ライト</span>
      </span>
    </button>
  );
}
