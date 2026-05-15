import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Lock, Check, Flame, Trophy, Sparkles } from "lucide-react";
import { BackgroundFX } from "@/components/BackgroundFX";
import { FloatingAI } from "@/components/AppShell";
import { LESSONS, useProgress } from "@/lib/lessons";

export const Route = createFileRoute("/lessons")({
  head: () => ({
    meta: [
      { title: "Kurs — TeacherAI" },
      { name: "description", content: "10 ta ingliz tili darsi: alifbo, salomlashish, sonlar, oila, ranglar va boshqalar." },
    ],
  }),
  component: LessonsPage,
});

const colorMap: Record<string, { text: string; border: string }> = {
  cyan: { text: "neon-text-cyan", border: "neon-border-cyan" },
  green: { text: "neon-text-green", border: "neon-border-green" },
  purple: { text: "neon-text-purple", border: "neon-border-purple" },
  pink: { text: "neon-text-pink", border: "neon-border-pink" },
  orange: { text: "neon-text-orange", border: "neon-border-orange" },
  blue: { text: "neon-text-blue", border: "neon-border-blue" },
};

function LessonsPage() {
  const nav = useNavigate();
  const { progress } = useProgress();
  const total = LESSONS.length;
  const done = progress.completed.length;
  const percent = Math.round((done / total) * 100);

  return (
    <div className="relative min-h-screen pb-28">
      <BackgroundFX />
      <div className="relative z-10 mx-auto max-w-md px-4 pt-5 animate-fade-up space-y-5">
        <div className="flex items-center justify-between">
          <button onClick={() => nav({ to: "/dars" })} className="h-10 w-10 grid place-items-center rounded-full glass neon-border-cyan">
            <ArrowLeft className="h-5 w-5 neon-text-cyan" />
          </button>
          <div className="text-center">
            <div className="font-script text-xl neon-text-cyan leading-none">English Course</div>
            <div className="text-[10px] font-display tracking-widest text-muted-foreground mt-1">10 PREMIUM LESSONS</div>
          </div>
          <div className="h-10 w-10 grid place-items-center rounded-full glass neon-border-purple">
            <Sparkles className="h-5 w-5 neon-text-purple" />
          </div>
        </div>

        {/* Hero */}
        <div className="glass-strong glass-reflection rounded-3xl p-5 neon-border-purple relative overflow-hidden">
          <div aria-hidden className="absolute inset-0 circuit-lines opacity-20" />
          <div className="relative">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-display tracking-widest text-muted-foreground">YOUR PROGRESS</div>
                <div className="font-script text-3xl neon-text-purple mt-1">{done}/{total}</div>
                <div className="text-xs text-muted-foreground mt-1">darslar tugatildi</div>
              </div>
              <div className="text-right space-y-2">
                <div className="flex items-center gap-1 justify-end"><Trophy className="h-4 w-4 neon-text-cyan" /><span className="font-display neon-text-cyan">{progress.xp} XP</span></div>
                <div className="flex items-center gap-1 justify-end"><Flame className="h-4 w-4 neon-text-orange" /><span className="font-display neon-text-orange">{progress.streak} kun</span></div>
              </div>
            </div>
            <div className="mt-4 h-2 rounded-full bg-secondary overflow-hidden">
              <div className="h-full rounded-full transition-all" style={{ width: `${percent}%`, background: "linear-gradient(90deg, var(--neon-cyan), var(--neon-purple))", boxShadow: "0 0 14px var(--neon-purple)" }} />
            </div>
          </div>
        </div>

        {/* Lessons list */}
        <div className="space-y-3">
          {LESSONS.map((l, idx) => {
            const completed = progress.completed.includes(l.id);
            const prevDone = idx === 0 || progress.completed.includes(LESSONS[idx - 1].id);
            const locked = !prevDone && !completed;
            const c = colorMap[l.color];
            return (
              <Link
                key={l.id}
                to="/lesson/$id"
                params={{ id: l.id }}
                className={`block glass rounded-2xl p-4 ${c.border} relative overflow-hidden transition active:scale-[0.98] ${locked ? "opacity-50 pointer-events-none" : ""}`}
              >
                <div aria-hidden className="absolute -right-4 -top-4 h-20 w-20 rounded-full blur-2xl" style={{ background: `radial-gradient(circle, var(--neon-${l.color}), transparent 70%)`, opacity: 0.5 }} />
                <div className="relative flex items-center gap-3">
                  <div className={`h-12 w-12 rounded-2xl grid place-items-center text-2xl ${c.border} glass-strong`}>
                    {locked ? <Lock className="h-5 w-5 text-muted-foreground" /> : completed ? <Check className={`h-5 w-5 ${c.text}`} /> : <span>{l.emoji}</span>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <div className={`text-[10px] font-display tracking-widest ${c.text}`}>DARS · 0{l.number}</div>
                      {completed && <span className="text-[10px] font-display tracking-widest neon-text-green">✓ TUGATILDI</span>}
                    </div>
                    <div className={`font-script text-lg ${c.text} truncate`}>{l.title}</div>
                    <div className="text-xs text-muted-foreground truncate">{l.titleUz}</div>
                  </div>
                  <div className="text-right">
                    <div className={`font-display text-sm ${c.text}`}>+{l.xp}</div>
                    <div className="text-[9px] tracking-widest text-muted-foreground">XP</div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
      <FloatingAI />
    </div>
  );
}
