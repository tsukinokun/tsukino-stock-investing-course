export const THEME_KEY = "tsukino-stock-course:theme";

/**
 * ページ表示前に保存済みのテーマを適用するスクリプト。
 * layout の <head> で実行し、読み込み直後に一瞬ちがう色で表示されるのを防ぐ。
 * 保存がなければ data-theme をつけず、OS の設定（ライト／ダーク）に従う。
 */
export const themeInitScript = `try{var t=localStorage.getItem(${JSON.stringify(THEME_KEY)});if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
