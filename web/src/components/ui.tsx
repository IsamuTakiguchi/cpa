import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { getSubject, KIND_LABELS, type QuestionKind, type SubjectId } from "@cpa/shared";
import { Icon, type IconName } from "./icons";

export function SubjectChip({ subject, small = false }: { subject: SubjectId | string; small?: boolean }) {
  const s = getSubject(subject);
  if (!s) return null;
  return (
    <span className={`chip shrink-0 whitespace-nowrap text-white ${small ? "text-[10px] px-2" : ""}`} style={{ backgroundColor: `${s.color}e6`, boxShadow: `0 3px 10px -4px ${s.color}99, inset 0 1px 0 rgba(255,255,255,.4)` }}>
      {s.shortName}
    </span>
  );
}

export function KindChip({ kind }: { kind: QuestionKind | string }) {
  const colors: Record<string, string> = {
    card: "bg-[#0071e3]/10 text-[#0058b0]",
    tf: "bg-[#34c759]/15 text-[#1f7a37]",
    short: "bg-[#30b0c7]/15 text-[#16707f]",
    mini: "bg-[#ff9500]/15 text-[#9a5800]",
    calc: "bg-[#af52de]/12 text-[#7a2fa3]",
    essay: "bg-[#ff2d55]/12 text-[#b01a3b]",
  };
  return <span className={`chip ${colors[kind] ?? "bg-slate-500/10 text-slate-700"}`}>{KIND_LABELS[kind as QuestionKind] ?? kind}</span>;
}

export function ProgressBar({ value, max, color = "var(--color-brand)", className = "" }: { value: number; max: number; color?: string; className?: string }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div className={`h-2 w-full rounded-full bg-[rgba(118,118,128,.16)] overflow-hidden ${className}`} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full rounded-full relative overflow-hidden transition-[width] duration-700 ease-[cubic-bezier(.2,.8,.2,1)]" style={{ width: `${pct}%`, backgroundColor: color }}>
        <span className="absolute inset-0 bg-gradient-to-b from-white/35 to-transparent" aria-hidden />
      </div>
    </div>
  );
}

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="card text-center py-12 text-slate-500">
      <p className="font-medium text-slate-700">{title}</p>
      {children && <div className="mt-2 text-sm">{children}</div>}
    </div>
  );
}

export function PageTitle({ title, subtitle, right }: { title: string; subtitle?: string; right?: ReactNode }) {
  return (
    <div className="flex items-end justify-between gap-3 mb-4 mt-1">
      <div className="min-w-0">
        <h1 className="text-[30px] md:text-[32px] font-bold text-slate-900 tracking-tight leading-tight">{title}</h1>
        {subtitle && <p className="text-[15px] text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
      {right}
    </div>
  );
}

export function Modal({ open, onClose, title, children, footer }: { open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  // backdrop-filter を持つ祖先（ガラスのカード）は fixed の基準になるため、body 直下に描画する
  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 no-print"
      style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
      onClick={onClose}
    >
      {/* 暗幕は別要素にする（シートの祖先に透明度のアニメーションがあると、シートのガラスが背景をぼかせない） */}
      <div className="absolute inset-0 bg-black/25 animate-fade-in" aria-hidden />
      <div
        className="w-full sm:max-w-lg md:max-w-4xl glass-strong rounded-[34px] max-h-[88vh] flex flex-col animate-sheet-up sm:animate-pop"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className="sm:hidden mx-auto mt-2 h-[5px] w-9 rounded-full bg-black/15" aria-hidden />
        <div className="relative flex items-center justify-center px-14 pt-3 sm:pt-4 pb-2">
          <div className="font-semibold text-[17px] text-center leading-snug">{title}</div>
          <button type="button" className="glass-clear glass-icon-btn absolute right-3 top-2 sm:top-3 px-0 w-9 text-slate-600" onClick={onClose} aria-label="閉じる">
            <Icon name="close" className="h-[18px] w-[18px]" strokeWidth={2.2} />
          </button>
        </div>
        <div className="px-5 py-3 overflow-y-auto text-sm">{children}</div>
        {footer && <div className="px-5 pt-2 pb-4 flex flex-wrap justify-end gap-2">{footer}</div>}
      </div>
    </div>,
    document.body,
  );
}

const ALERT_STYLE: Record<"info" | "warn" | "error" | "success", { cls: string; icon: IconName; iconCls: string }> = {
  info: { cls: "tint-info text-slate-800", icon: "info", iconCls: "text-[#0071e3]" },
  warn: { cls: "tint-warn text-slate-800", icon: "warn", iconCls: "text-[#e08600]" },
  error: { cls: "tint-error text-slate-800", icon: "error", iconCls: "text-[#e5352b]" },
  success: { cls: "tint-success text-slate-800", icon: "check", iconCls: "text-[#28a745]" },
};

export function Alert({ kind = "info", children }: { kind?: "info" | "warn" | "error" | "success"; children: ReactNode }) {
  const st = ALERT_STYLE[kind];
  return (
    <div className={`alert ${st.cls}`}>
      <Icon name={st.icon} className={`h-5 w-5 shrink-0 ${st.iconCls}`} strokeWidth={2} />
      <div className="flex-1 min-w-0 self-center">{children}</div>
    </div>
  );
}

export function formatDuration(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  return `${m}:${String(r).padStart(2, "0")}`;
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

export function pct(v: number | null | undefined): string {
  return v === null || v === undefined ? "—" : `${Math.round(v * 100)}%`;
}
