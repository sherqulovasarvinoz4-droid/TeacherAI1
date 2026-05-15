import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, MessageCircle, Phone, Ban, Circle } from "lucide-react";
import { BackgroundFX } from "@/components/BackgroundFX";
import { MOCK_USERS, useBlocked } from "@/lib/social-store";

export const Route = createFileRoute("/user/$userId")({
  head: () => ({ meta: [{ title: "Foydalanuvchi — TeacherAI" }] }),
  component: UserActionPage,
});

function UserActionPage() {
  const { userId } = Route.useParams();
  const nav = useNavigate();
  const user = MOCK_USERS.find((u) => u.id === userId);
  const { isBlocked, toggle } = useBlocked();
  const [confirmBlock, setConfirmBlock] = useState(false);

  if (!user) {
    return (
      <div className="min-h-screen grid place-items-center">
        <p className="neon-text-pink">Foydalanuvchi topilmadi.</p>
      </div>
    );
  }
  const blocked = isBlocked(user.id);

  return (
    <div className="relative min-h-screen pb-10">
      <BackgroundFX />
      <div className="relative z-10 mx-auto max-w-md px-4 pt-5 animate-fade-up">
        <div className="flex items-center justify-between">
          <button onClick={() => nav({ to: "/guruh" })} className="h-10 w-10 grid place-items-center rounded-full glass neon-border-cyan">
            <ArrowLeft className="h-5 w-5 neon-text-cyan" />
          </button>
          <div className="font-display tracking-[0.3em] text-xs text-muted-foreground">USER</div>
          <div className="w-10" />
        </div>

        <div className="mt-10 flex flex-col items-center">
          <div className="relative">
            <div className="animate-spin-slow absolute -inset-3 rounded-full"
                 style={{ background: `conic-gradient(from 0deg, var(--neon-${user.color}), var(--neon-purple), var(--neon-${user.color}))`, filter: "blur(12px)", opacity: 0.55 }} />
            <div className={`relative h-32 w-32 rounded-full grid place-items-center neon-border-${user.color} animate-orb`}
                 style={{ background: "radial-gradient(circle at 30% 25%, oklch(0.35 0.15 280), oklch(0.13 0.06 280))" }}>
              <span className={`font-display font-bold text-5xl neon-text-${user.color}`}>{user.name.charAt(0)}</span>
            </div>
          </div>

          <h1 className={`mt-5 font-script text-3xl neon-text-${user.color}`}>{user.name}</h1>
          <div className="mt-2 flex items-center gap-3">
            <div className={`px-3 py-1 rounded-full glass neon-border-${user.color}`}>
              <span className={`font-display text-[10px] tracking-widest neon-text-${user.color}`}>{user.level.toUpperCase()}</span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <Circle className={`h-2 w-2 ${user.online ? "fill-[color:var(--neon-green)] text-[color:var(--neon-green)]" : "fill-[color:var(--neon-purple)] text-[color:var(--neon-purple)] opacity-60"}`} />
              {user.online ? "Online" : "Offline"}
            </div>
          </div>
        </div>

        <div className="mt-8 glass-strong glass-reflection rounded-3xl p-5 neon-border-purple relative">
          <div className="absolute -top-3 left-6 px-3 py-0.5 rounded-full text-[10px] font-display tracking-widest neon-border-cyan glass">
            <span className="neon-text-cyan">BIO</span>
          </div>
          <p className="text-[15px] leading-relaxed font-script">{user.bio ?? "—"}</p>
        </div>

        {blocked && (
          <div className="mt-4 text-center text-xs neon-text-pink font-display tracking-widest">
            ● BLOCKED — Bu foydalanuvchi siz bilan aloqa qila olmaydi
          </div>
        )}

        <div className="mt-8 grid grid-cols-3 gap-3">
          <Link to="/chat/$userId" params={{ userId: user.id }}
                aria-disabled={blocked}
                onClick={(e) => { if (blocked) e.preventDefault(); }}
                className={`glass rounded-2xl p-4 flex flex-col items-center gap-2 neon-border-cyan active:scale-95 transition ${blocked ? "opacity-40 pointer-events-none" : ""}`}>
            <MessageCircle className="h-6 w-6 neon-text-cyan" />
            <span className="font-display text-xs tracking-widest neon-text-cyan">XABAR</span>
          </Link>
          <Link to="/call/$userId" params={{ userId: user.id }}
                aria-disabled={blocked}
                onClick={(e) => { if (blocked) e.preventDefault(); }}
                className={`glass rounded-2xl p-4 flex flex-col items-center gap-2 neon-border-green active:scale-95 transition ${blocked ? "opacity-40 pointer-events-none" : ""}`}>
            <Phone className="h-6 w-6 neon-text-green" />
            <span className="font-display text-xs tracking-widest neon-text-green">CHAQIRUV</span>
          </Link>
          <button onClick={() => setConfirmBlock(true)}
                  className="glass rounded-2xl p-4 flex flex-col items-center gap-2 neon-border-pink active:scale-95 transition">
            <Ban className="h-6 w-6 neon-text-pink" />
            <span className="font-display text-xs tracking-widest neon-text-pink">{blocked ? "OCHISH" : "BLOKLASH"}</span>
          </button>
        </div>
      </div>

      {confirmBlock && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 backdrop-blur-sm px-6">
          <div className="glass-strong rounded-3xl p-6 max-w-sm w-full neon-border-pink animate-fade-up">
            <h3 className="font-display text-lg neon-text-pink text-center">
              {blocked ? "Blokdan chiqarish?" : "Haqiqatan ham bloklamoqchimisiz?"}
            </h3>
            <p className="text-sm text-muted-foreground text-center mt-2">
              {blocked
                ? `${user.name} yana sizga yoza oladi.`
                : `${user.name} siz bilan yozisha olmaydi va qo'ng'iroq qila olmaydi.`}
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button onClick={() => setConfirmBlock(false)}
                      className="rounded-2xl px-4 py-3 glass neon-border-cyan font-display text-xs tracking-widest neon-text-cyan">
                BEKOR
              </button>
              <button onClick={() => { toggle(user.id); setConfirmBlock(false); }}
                      className="rounded-2xl px-4 py-3 glass neon-border-pink font-display text-xs tracking-widest neon-text-pink animate-neon-pulse">
                {blocked ? "OCHISH" : "BLOKLASH"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
