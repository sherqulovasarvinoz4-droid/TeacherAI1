import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Clock, Rocket, Sparkles, Trophy, Flame } from "lucide-react";
import { useProgress, LESSONS } from "@/lib/lessons";
function formatTimeRemaining(ms: number) {
  if (ms <= 0) return "Vaqt tugadi";

  const hours = Math.floor(ms / (1000 * 60 * 60));
  const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((ms % (1000 * 60)) / 1000);

  return `${hours}h ${minutes}m ${seconds}s`;
}
export const Route = createFileRoute("/dars")({
  head: () => ({ meta: [{ title: "Dars — TeacherAI" }, { name: "description", content: "Bugungi darsingiz: Grammar, yangi so'zlar va mini-quiz." }] }),
  component: DarsPage,
});

function DarsPage() {
  const nav = useNavigate();
  const { getHomeworkTimeRemaining } = useProgress();

const firstLessonId = LESSONS[0]?.id;

const [timeRemaining, setTimeRemaining] = useState(0);

useEffect(() => {
  const update = () => {
    if (firstLessonId) {
      setTimeRemaining(getHomeworkTimeRemaining(firstLessonId));
    }
  };

  update();

  const interval = setInterval(update, 1000);

  return () => clearInterval(interval);
}, [firstLessonId, getHomeworkTimeRemaining]);
  return (
    <AppShell>
      <div className="space-y-5">
        <div className="flex items-center justify-between text-xs font-display tracking-widest">
          <span className="neon-text-cyan">// BUGUNGI DARS</span>
          <span className="neon-text-green flex items-center gap-1"><Flame className="h-3.5 w-3.5" /> 7 KUN STREAK</span>
        </div>

        {/* Main lesson card */}
        <div className="relative glass-strong glass-reflection rounded-3xl p-6 neon-border-green overflow-hidden">
          <div aria-hidden className="absolute inset-0 circuit-lines opacity-20" />
          <div aria-hidden className="absolute -right-6 -top-6 h-24 w-24 rounded-full blur-2xl"
               style={{ background: "radial-gradient(circle, var(--neon-green), transparent 70%)" }} />
          <div className="relative">
            <div className="text-xs font-display tracking-widest text-muted-foreground">LESSON · 01</div>
            <h2 className="mt-1 font-script text-3xl neon-text-green leading-tight">1-Dars:</h2>
            <h3 className="font-script text-2xl text-foreground/95 mt-1">Boshlang'ich daraja</h3>
            <p className="mt-3 text-sm text-muted-foreground">Grammar + 5 yangi so'z + mini-quiz</p>

            <div className="mt-5 flex items-center gap-2">
              {[20, 60, 90, 100].map((w, i) => (
                <div key={i} className="h-1.5 flex-1 rounded-full bg-secondary overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${w}%`, background: "var(--neon-green)", boxShadow: "0 0 8px var(--neon-green)" }} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Timer + Start */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="glass rounded-2xl px-4 py-4 neon-border-cyan">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 neon-text-cyan" />
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Uyga vazifani topshirishga qolgan vaqt</div>
            </div>
            <div className="mt-3 font-script text-2xl neon-text-cyan">{formatTimeRemaining(timeRemaining)}</div>
          </div>
          <button onClick={() => nav({ to: "/lessons" })} className="rounded-2xl px-4 py-4 font-script text-xl neon-text-green neon-border-green glass animate-neon-pulse flex items-center justify-center gap-2 active:scale-95 transition">
            Boshlash <Rocket className="h-5 w-5" />
          </button>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { Icon: Sparkles, label: "Yangi so'z", value: "5", color: "purple" },
            { Icon: Trophy, label: "XP", value: "240", color: "cyan" },
            { Icon: Flame, label: "Streak", value: "7", color: "orange" },
          ].map(({ Icon, label, value, color }) => (
            <div key={label} className={`glass rounded-2xl p-3 text-center neon-border-${color}`}>
              <Icon className={`h-5 w-5 mx-auto neon-text-${color}`} />
              <div className={`font-display text-lg mt-1 neon-text-${color}`}>{value}</div>
              <div className="text-[10px] tracking-widest text-muted-foreground uppercase">{label}</div>
            </div>
          ))}
        </div>

        {/* Upcoming */}
        <div>
          <div className="text-xs font-display tracking-widest text-muted-foreground mb-2">KEYINGI DARSLAR</div>
          <div className="space-y-2">
            {[
              { n: "2-Dars", t: "Greetings: salomlashish", time: "12 min", color: "green", id: "greetings" },
              { n: "3-Dars", t: "Self Introduction", time: "15 min", color: "purple", id: "introduction" },
            ].map((l) => (
              <Link key={l.n} to="/lesson/$id" params={{ id: l.id }} className={`glass rounded-2xl px-4 py-3 flex items-center justify-between neon-border-${l.color}`}>
                <div>
                  <div className={`font-script text-lg neon-text-${l.color}`}>{l.n}</div>
                  <div className="text-xs text-muted-foreground">{l.t}</div>
                </div>
                <div className="text-xs font-display tracking-widest text-muted-foreground">{l.time}</div>
              </Link>
            ))}
          </div>
          <Link to="/lessons" className="mt-3 block text-center text-xs font-display tracking-widest neon-text-cyan underline underline-offset-4">
            BARCHA 10 DARSNI KO'RISH →
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
