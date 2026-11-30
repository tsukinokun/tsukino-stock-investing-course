"use client";

import Link from "next/link";
import { useState } from "react";
import type { Certificate, Question } from "@/content/types";
import { useProgress } from "./ProgressProvider";
import { RichText } from "./RichText";
import { StockCertificate } from "./StockCertificate";
import { TsukinoAvatar } from "./TsukinoAvatar";

/** 何問正解で合格か */
export const PASS_SCORE = 4;

type Phase = "intro" | "question" | "result";

export function Quiz({
  slug,
  questions,
  certificate,
  next,
}: {
  slug: string;
  questions: Question[];
  certificate: Certificate;
  next?: { slug: string; title: string };
}) {
  const { progress, ready, markPassed } = useProgress();
  const [phase, setPhase] = useState<Phase>("intro");
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const record = progress.passed[slug];
  const question = questions[index];
  const passed = score >= PASS_SCORE;

  function start() {
    setPhase("question");
    setIndex(0);
    setSelected(null);
    setScore(0);
  }

  function choose(choice: number) {
    if (selected !== null) return;
    setSelected(choice);
    if (choice === question.answer) setScore((s) => s + 1);
  }

  function goNext() {
    if (index + 1 < questions.length) {
      setIndex(index + 1);
      setSelected(null);
      return;
    }
    setPhase("result");
    if (score >= PASS_SCORE) void markPassed(slug, score);
  }

  return (
    <section
      id="quiz"
      className="scroll-mt-28 overflow-hidden rounded-xl border-2 border-amber/50 bg-panel"
    >
      <header className="flex items-center justify-between border-b border-line bg-inset px-5 py-3">
        <h2 className="font-dot text-lg text-amber led">確認テスト</h2>
        <span className="font-mono text-xs text-muted">
          {phase === "question"
            ? `Q${index + 1} / ${questions.length}`
            : `${questions.length}問中${PASS_SCORE}問で合格`}
        </span>
      </header>

      <div className="p-5">
        {phase === "intro" && (
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <TsukinoAvatar />
              <p className="flex-1 rounded-xl rounded-tl-none border border-line bg-panel-2 px-4 py-3 leading-relaxed">
                <RichText
                  lines
                  text={
                    ready && record
                      ? "この記事はもう合格していますよ！復習にもう一度チャレンジしてみますか？"
                      : `ここまで読んだら確認テストです。${questions.length}問中${PASS_SCORE}問正解で合格です。合格すると株券カードがもらえますよ！`
                  }
                />
              </p>
            </div>
            <button
              type="button"
              onClick={start}
              className="w-full rounded-lg bg-amber px-4 py-3 font-dot text-lg text-on-accent transition hover:brightness-110"
            >
              テストをはじめる
            </button>
          </div>
        )}

        {phase === "question" && (
          <div className="space-y-4">
            <p className="text-lg leading-relaxed font-bold">
              <RichText text={question.question} />
            </p>
            <ol className="space-y-2">
              {question.choices.map((choice, i) => {
                const isAnswer = i === question.answer;
                const isSelected = i === selected;
                let style = "border-line bg-panel-2 hover:border-amber/70";
                if (selected !== null) {
                  if (isAnswer) style = "border-up bg-up/15";
                  else if (isSelected) style = "border-down bg-down/15";
                  else style = "border-line bg-panel-2 opacity-60";
                }
                return (
                  <li key={i}>
                    <button
                      type="button"
                      onClick={() => choose(i)}
                      disabled={selected !== null}
                      className={`flex w-full items-start gap-3 rounded-lg border px-4 py-3 text-left transition ${style}`}
                    >
                      <span className="font-mono text-amber">{"ABCD"[i]}</span>
                      <span className="flex-1">{choice}</span>
                      {selected !== null && isAnswer && <span className="text-up">○</span>}
                      {selected !== null && isSelected && !isAnswer && (
                        <span className="text-down">×</span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ol>

            {selected !== null && (
              <div className="space-y-4">
                <div
                  className={`rounded-lg border p-4 leading-relaxed ${
                    selected === question.answer ? "border-up/50 bg-up/5" : "border-down/50 bg-down/5"
                  }`}
                >
                  <p
                    className={`font-dot text-lg ${selected === question.answer ? "text-up" : "text-down"}`}
                  >
                    {selected === question.answer ? "正解！ ▲" : "ざんねん… ▼"}
                  </p>
                  <p className="mt-1">
                    <RichText text={question.explanation} lines />
                  </p>
                </div>
                <button
                  type="button"
                  onClick={goNext}
                  className="w-full rounded-lg bg-amber px-4 py-3 font-dot text-on-accent transition hover:brightness-110"
                >
                  {index + 1 < questions.length ? "次の問題へ" : "結果を見る"}
                </button>
              </div>
            )}
          </div>
        )}

        {phase === "result" && (
          <div className="space-y-5 text-center">
            <p className="font-mono text-sm text-muted">あなたの成績</p>
            <p className={`font-dot text-5xl led ${passed ? "text-up" : "text-down"}`}>
              {score} / {questions.length}
            </p>

            {passed ? (
              <>
                <p className="font-dot text-2xl text-amber led">合格！ 株券が発行されました</p>
                <div className="mx-auto max-w-sm animate-pop">
                  <StockCertificate
                    certificate={certificate}
                    issuedAt={progress.passed[slug]?.passedAt ?? new Date().toISOString()}
                  />
                </div>
                <div className="flex flex-col gap-2 sm:flex-row sm:justify-center">
                  {next && (
                    <Link
                      href={`/lessons/${next.slug}`}
                      className="rounded-lg bg-amber px-5 py-3 font-dot text-on-accent hover:brightness-110"
                    >
                      次の記事へ：{next.title}
                    </Link>
                  )}
                  <Link
                    href="/collection"
                    className="rounded-lg border border-line px-5 py-3 font-dot hover:bg-panel-2"
                  >
                    コレクションを見る
                  </Link>
                </div>
              </>
            ) : (
              <>
                <div className="mx-auto flex max-w-md items-start gap-3 text-left">
                  <TsukinoAvatar />
                  <p className="flex-1 rounded-xl rounded-tl-none border border-line bg-panel-2 px-4 py-3 leading-relaxed">
                    <RichText
                      lines
                      text={`あと少しです！合格は${PASS_SCORE}問以上ですよ。上の説明を読み直してから、もう一度挑戦してみてくださいね。`}
                    />
                  </p>
                </div>
                <button
                  type="button"
                  onClick={start}
                  className="rounded-lg bg-amber px-6 py-3 font-dot text-on-accent hover:brightness-110"
                >
                  もう一度挑戦する
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
