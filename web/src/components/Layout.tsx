import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useSync } from "../hooks/useSync";
import { Icon, type IconName } from "./icons";

const NAV: { to: string; label: string; icon: IconName }[] = [
  { to: "/", label: "ホーム", icon: "home" },
  { to: "/subjects", label: "科目", icon: "books" },
  { to: "/session/new", label: "出題", icon: "compose" },
  { to: "/review", label: "復習", icon: "repeat" },
  { to: "/summaries", label: "まとめ", icon: "doc" },
  { to: "/history", label: "履歴", icon: "chart" },
  { to: "/procedures", label: "手続き", icon: "calendar" },
  { to: "/settings", label: "設定", icon: "sliders" },
];

const MOBILE_NAV = NAV.filter((n) => ["/", "/subjects", "/session/new", "/review", "/settings"].includes(n.to));

function isActivePath(to: string, pathname: string) {
  return to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(`${to}/`);
}

export function Layout() {
  const { user } = useAuth();
  const sync = useSync();
  const { pathname } = useLocation();
  const activeIndex = MOBILE_NAV.findIndex((n) => isActivePath(n.to, pathname));
  return (
    <div className="min-h-screen md:flex">
      <div className="glass-bg no-print" aria-hidden>
        <span />
        <span />
        <span />
      </div>

      {/* PC: 浮いたガラスのサイドバー */}
      <aside className="hidden md:flex md:flex-col w-64 shrink-0 sticky top-3 m-3 mr-0 h-[calc(100vh-1.5rem)] glass rounded-[28px] no-print">
        <div className="px-5 pt-5 pb-4 flex items-center gap-3">
          <img src="/icon.svg" alt="" className="h-9 w-9 rounded-[10px] shadow-[0_4px_12px_-4px_rgba(0,0,0,.35)]" />
          <div className="min-w-0">
            <div className="text-[17px] font-bold leading-tight tracking-tight">CPA 論文式</div>
            <div className="text-xs text-slate-500">2027年 会計学・監査論・租税法</div>
          </div>
        </div>
        <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-full px-3.5 py-2.5 text-[15px] transition-colors duration-200 ${
                  isActive ? "bg-brand/10 text-brand font-semibold" : "text-slate-800 hover:bg-black/[.04]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon name={n.icon} className="h-[22px] w-[22px]" strokeWidth={isActive ? 2.1 : 1.8} filled={isActive} />
                  {n.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="m-3 rounded-2xl glass-inset px-4 py-3 text-xs text-slate-500">
          {user ? (
            <>
              <div className="truncate text-slate-700">{user.email}</div>
              <SyncBadge />
            </>
          ) : (
            <>
              <NavLink to="/auth" className="font-semibold text-brand">
                ログイン / 登録
              </NavLink>
              <div className="mt-0.5">ゲストモード（この端末に保存）</div>
            </>
          )}
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        {/* スマホ: 透明な上部バー（下の内容はぼけて消える） */}
        <header className="md:hidden sticky top-0 z-30 h-[52px] px-4 flex items-center justify-between ios-topbar no-print">
          <div className="text-[17px] font-semibold tracking-tight">CPA 論文式</div>
          {user ? (
            <span className="glass-clear glass-icon-btn px-3 text-xs">
              <SyncBadge />
            </span>
          ) : (
            <NavLink to="/auth" className="glass-clear glass-icon-btn px-3">
              <Icon name="person" className="h-[18px] w-[18px]" />
              ゲスト
            </NavLink>
          )}
        </header>
        <main className="flex-1 px-4 pt-2 pb-32 md:px-8 md:py-6 max-w-5xl w-full mx-auto md:pb-8 print-area">
          <div key={pathname} className="page-enter">
            <Outlet />
          </div>
        </main>

        {/* スマホ: 浮いた Liquid Glass のタブバー */}
        <nav
          className="md:hidden fixed inset-x-4 z-30 h-[62px] glass-clear rounded-full p-1 flex no-print"
          style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) * 0.6 + 8px)" }}
          aria-label="メインメニュー"
        >
          <span
            className="tabbar-lens absolute top-1 bottom-1 left-1 rounded-full pointer-events-none"
            style={{
              width: `calc((100% - 0.5rem) / ${MOBILE_NAV.length})`,
              transform: `translateX(${Math.max(activeIndex, 0) * 100}%)`,
              opacity: activeIndex < 0 ? 0 : 1,
            }}
            aria-hidden
          />
          {MOBILE_NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === "/"}
              className={({ isActive }) =>
                `relative z-10 flex flex-1 flex-col items-center justify-center gap-0.5 rounded-full text-[10px] transition-colors duration-200 ${
                  isActive ? "text-brand font-semibold" : "text-slate-800 font-medium"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon name={n.icon} className="h-6 w-6" strokeWidth={isActive ? 2.1 : 1.8} filled={isActive} />
                  {n.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
      {sync.status === "offline" && user && (
        <div className="fixed top-14 md:top-4 right-3 z-40 glass-dark rounded-full text-white text-xs px-3.5 py-1.5 no-print animate-fade-in">オフライン（端末に保存中）</div>
      )}
    </div>
  );
}

function SyncBadge() {
  const s = useSync();
  const label = s.status === "syncing" ? "同期中…" : s.status === "offline" ? "オフライン" : s.status === "error" ? "同期エラー" : s.pending > 0 ? `未送信 ${s.pending}` : "同期済み";
  const color = s.status === "error" ? "bg-[#ff3b30]" : s.status === "offline" ? "bg-slate-400" : s.status === "syncing" ? "bg-[#ff9500] animate-pulse" : "bg-[#34c759]";
  return (
    <span className="inline-flex items-center gap-1.5" title={s.error ?? ""}>
      <span className={`inline-block w-2 h-2 rounded-full ${color}`} />
      {label}
    </span>
  );
}
