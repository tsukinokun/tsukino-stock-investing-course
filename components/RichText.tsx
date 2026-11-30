import { Fragment } from "react";

const SENTENCE_END = "。！？";
const OPEN = "「『（(";
const CLOSE = "」』）)";
/** 文末記号のすぐ後にこれが来たら、まだ文の途中とみなす（例：「！？」「。」」） */
const NO_BREAK_BEFORE = SENTENCE_END + CLOSE + "!?…";

/**
 * 文章を「。」「！」「？」ごとに分ける。
 * - かぎかっこ・丸かっこの中では分けない
 * - 「つきの。」の「。」は名前の一部なので分けない
 * - **太字** の途中で分かれてしまう場合は、分けずにそのまま返す
 */
export function splitSentences(text: string): string[] {
  const sentences: string[] = [];
  let depth = 0;
  let start = 0;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (OPEN.includes(ch)) depth++;
    else if (CLOSE.includes(ch)) depth = Math.max(0, depth - 1);
    else if (SENTENCE_END.includes(ch) && depth === 0) {
      const next = text[i + 1];
      if (next === undefined || NO_BREAK_BEFORE.includes(next)) continue;
      if (ch === "。" && text.slice(Math.max(0, i - 3), i) === "つきの") continue;
      sentences.push(text.slice(start, i + 1));
      start = i + 1;
    }
  }
  sentences.push(text.slice(start));

  const parts = sentences.filter((s) => s.length > 0);
  const boldIsBroken = parts.some((s) => (s.match(/\*\*/g)?.length ?? 0) % 2 !== 0);
  return boldIsBroken ? [text] : parts;
}

/** 文章中の **太字** を強調表示に変える */
function Bold({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-bold text-amber">
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

/**
 * 文章を表示する。lines を指定すると、1文ごとに改行して読みやすくする。
 * （<p> の中に置けるよう、1文ずつ display:block の <span> で包む）
 */
export function RichText({ text, lines = false }: { text: string; lines?: boolean }) {
  if (!lines) return <Bold text={text} />;
  const sentences = splitSentences(text);
  if (sentences.length === 1) return <Bold text={text} />;
  return (
    <>
      {sentences.map((sentence, i) => (
        <span key={i} className="block [&+&]:mt-1.5">
          <Bold text={sentence} />
        </span>
      ))}
    </>
  );
}
