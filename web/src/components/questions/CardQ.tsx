import { useEffect, useState } from "react";
import type { Card, CardState } from "@cpa/shared";
import { db } from "../../db/local";
import { previewIntervals, RATING_LABELS, type Rating } from "../../lib/srs";
import type { QuestionProps } from "./types";

export function CardQ({ q, onDone }: QuestionProps<Card>) {
  const [flipped, setFlipped] = useState(false);
  const [state, setState] = useState<CardState | null>(null);
  useEffect(() => {
    setFlipped(false);
    db.cardStates.get(q.id).then((s) => setState(s ?? null));
  }, [q.id]);
  const intervals = state ? previewIntervals(state) : null;
  return (
    <div>
      <button className="card w-full min-h-[180px] text-left" onClick={() => setFlipped((f) => !f)} aria-label={flipped ? "表を見る" : "裏を見る"}>
        <div key={flipped ? "back" : "front"} className="animate-pop">
          <div className="text-xs text-slate-400 mb-2">{flipped ? "答え" : "問い（タップで答えを表示）"}</div>
          <div className="text-base leading-7 whitespace-pre-wrap">{flipped ? q.back : q.front}</div>
          {flipped && q.source && <div className="mt-3 text-xs text-slate-500">出典: {q.source}</div>}
        </div>
      </button>
      {flipped ? (
        <div className="grid grid-cols-4 gap-2 mt-4 animate-rise">
          {([0, 1, 2, 3] as Rating[]).map((r) => (
            <button
              key={r}
              className={`inline-flex flex-col items-center justify-center gap-0.5 rounded-2xl px-1 py-2.5 text-sm select-none backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,.7),0_0_0_.5px_rgba(0,0,0,.05),0_6px_16px_-8px_rgba(20,30,70,.25)] transition-[transform,background-color] duration-300 ease-[cubic-bezier(.34,1.32,.5,1)] active:scale-95 ${r === 0 ? "bg-[#ff3b30]/12 text-[#c4271d] hover:bg-[#ff3b30]/18" : r === 1 ? "bg-[#ff9500]/15 text-[#9a5800] hover:bg-[#ff9500]/22" : r === 2 ? "bg-[#34c759]/15 text-[#1f7a37] hover:bg-[#34c759]/22" : "bg-[#0071e3]/10 text-[#0058b0] hover:bg-[#0071e3]/16"}`}
              onClick={() => onDone({ answer: { rating: r }, isCorrect: r >= 2, selfScore: null, selfChecks: null, maxScore: null, aiFeedback: null })}
            >
              <span className="font-semibold">{RATING_LABELS[r]}</span>
              {intervals && <span className="text-[10px] opacity-70">{intervals[r]}</span>}
            </button>
          ))}
        </div>
      ) : (
        <button className="btn-primary w-full mt-4" onClick={() => setFlipped(true)}>
          答えを見る
        </button>
      )}
    </div>
  );
}
