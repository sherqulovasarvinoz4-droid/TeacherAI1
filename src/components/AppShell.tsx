import { Link, useLocation } from "@tanstack/react-router";
import { type ReactNode } from "react";
import { GraduationCap, MessageCircle, BookOpenCheck, Smile, Bell } from "lucide-react";
import { BackgroundFX } from "./BackgroundFX";
import { useProfile } from "@/lib/social-store";

const tabs = [
  { to: "/dars", label: "Dars", Icon: GraduationCap, color: "green" as const },
  { to: "/azolar", label: "A'zolar", Icon: MessageCircle, color: "orange" as const },
  { to: "/skills", label: "Ko'nikmalar", Icon: BookOpenCheck, color: "cyan" as const },
  { to: "/tanaffus", label: "Tanaffus", Icon: Smile, color: "purple" as const },
];

const colorMap: Record<string, string> = {
  green: "neon-text-green",
  orange: "neon-text-orange",
  cyan: "neon-text-cyan",
  purple: "neon-text-purple",
};

import { useNotifications } from "@/lib/social-store";
import { useState } from "react";

export function ProfileHeader() {
  const { profile } = useProfile();
  const { unreadCount, notifications, markAsRead } = useNotifications();
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <>
      <div className="glass glass-reflection rounded-3xl px-4 py-3 flex items-center justify-between border border-[color:var(--neon-cyan)]/30 neon-border-cyan">
        <Link to="/profile" className="flex items-center gap-3 flex-1">
          <div className="relative h-11 w-11 rounded-full grid place-items-center font-display text-lg neon-text-cyan overflow-hidden"
               style={{ boxShadow: "inset 0 0 0 2px var(--neon-cyan), 0 0 16px oklch(0.88 0.18 200 / 0.7)" }}>
            {profile.avatar ? <img src={profile.avatar} alt={profile.username} className="h-full w-full object-cover" /> : profile.username.charAt(0).toUpperCase()}
          </div>
          <div className="font-script text-sm neon-text-cyan tracking-wide">Mening profilim</div>
        </Link>
        <button onClick={() => setShowNotifications(!showNotifications)} className="relative grid place-items-center h-10 w-10 rounded-full neon-border-pink animate-neon-pulse"
                aria-label="Bildirishnomalar">
          <Bell className="h-5 w-5 neon-text-pink" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 h-5 w-5 grid place-items-center rounded-full bg-[oklch(0.65_0.27_25)] text-[10px] font-bold text-white"
                  style={{ boxShadow: "0 0 12px oklch(0.65 0.27 25 / 0.9)" }}>
              {unreadCount}
            </span>
          )}
        </button>
      </div>
      {showNotifications && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-start justify-center pt-20" onClick={() => setShowNotifications(false)}>
          <div className="w-full max-w-md mx-4 glass-strong rounded-3xl p-4 neon-border-pink" onClick={(e) => e.stopPropagation()}>
            <h2 className="font-display text-lg neon-text-pink mb-3">Bildirishnomalar</h2>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {notifications.length === 0 ? (
                <p className="text-sm text-muted-foreground">Bildirishnomalar yo'q</p>
              ) : (
                notifications.map((n) => (
                  <div
                    key={n.id}
                    onClick={() => markAsRead(n.id)}
                    className={`p-3 rounded-xl cursor-pointer transition ${
                      n.read
                        ? "glass hover:bg-white/5"
                        : "glass-strong neon-border-" +
                          (n.type === "message" ? "cyan" : n.type === "mention" ? "pink" : n.type === "lesson" ? "green" : "purple")
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="font-display text-sm neon-text-white">{n.title}</div>
                        <div className="text-xs text-muted-foreground mt-1">{n.message}</div>
                      </div>
                      {!n.read && <div className="h-2 w-2 rounded-full bg-[color:var(--neon-pink)] mt-1" />}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function FloatingAI() {
  return (
    <Link
      to="/chat/$userId"
      params={{ userId: "assistant" }}
      aria-label="AI yordamchi"
      className="fixed right-5 bottom-28 z-30 h-14 w-14 rounded-full grid place-items-center font-display font-bold text-white animate-orb"
      style={{
        background: "radial-gradient(circle at 30% 30%, oklch(0.85 0.2 220), oklch(0.45 0.25 290) 60%, oklch(0.25 0.15 290))",
      }}
    >
      AI
    </Link>
  );
}

function BottomNav() {
  const { pathname } = useLocation();
  return (
    <nav className="fixed bottom-3 left-3 right-3 z-40 glass-strong rounded-3xl border border-[color:var(--border)] px-2 py-2 flex justify-around"
         style={{ boxShadow: "0 -4px 30px oklch(0.7 0.25 260 / 0.25), inset 0 0 0 1px oklch(1 0 0 / 0.06)" }}>
      {tabs.map(({ to, label, Icon, color }) => {
        const active = pathname === to;
        return (
          <Link key={to} to={to} className="flex flex-col items-center gap-1 px-3 py-1.5 rounded-2xl transition-all"
                style={active ? { background: "oklch(0.25 0.08 280 / 0.55)" } : undefined}>
            <Icon className={`h-6 w-6 ${active ? colorMap[color] + " animate-neon-pulse" : "text-muted-foreground"}`} />
            <span className={`text-[10px] font-display tracking-wide ${active ? colorMap[color] : "text-muted-foreground"}`}>
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen pb-28">
      <BackgroundFX />
      <div className="relative z-10 mx-auto max-w-md px-4 pt-5 animate-fade-up">
        <ProfileHeader />
        <main className="mt-5">{children}</main>
      </div>
      <FloatingAI />
      <BottomNav />
    </div>
  );
}
