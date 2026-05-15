import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Rocket } from "lucide-react";
import { BackgroundFX } from "@/components/BackgroundFX";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TeacherAI — Futuristic AI English Tutor" },
      { name: "description", content: "TeacherAI: neon cyberpunk AI assistant that helps you learn English with daily lessons, quizzes, and skill tracks." },
      { property: "og:title", content: "TeacherAI — Futuristic AI English Tutor" },
      { property: "og:description", content: "Learn English with a neon cyberpunk AI tutor. Lessons, leaderboards, skills, and breaks." },
    ],
  }),
  component: Welcome,
});

const fullMessage =
  "Assalomu alaykum 👋, TeacherAI ga xush kelibsiz. Men sizga Ingliz tilidan ko'nikmalaringizni shakillantirishga yoki rivojlantirishga yordam beraman. Men sizga Dars va uyga vazifalar beraman, siz bu uyga vazifalarni 24 soatda topshirishingiz kerak bo'ladi. Savolingiz bo'lsa marhamat, men tayyorman 😉";

function Welcome() {
  const navigate = useNavigate();
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i += 2;
      setTyped(fullMessage.slice(0, i));
      if (i >= fullMessage.length) {
        clearInterval(id);
        setDone(true);
      }
    }, 18);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center px-5 py-10 overflow-hidden">
      <BackgroundFX />
      <div aria-hidden className="fixed inset-0 -z-10 circuit-lines opacity-20" />

      <div className="relative z-10 w-full max-w-md animate-fade-up">
        {/* AI Orb */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="animate-spin-slow absolute -inset-4 rounded-full"
                 style={{ background: "conic-gradient(from 0deg, var(--neon-cyan), var(--neon-purple), var(--neon-pink), var(--neon-cyan))", filter: "blur(14px)", opacity: 0.6 }} />
            <div className="relative h-28 w-28 rounded-full animate-orb grid place-items-center font-display font-bold text-2xl text-white tracking-widest"
                 style={{ background: "radial-gradient(circle at 30% 25%, oklch(0.95 0.1 220), oklch(0.5 0.27 290) 55%, oklch(0.15 0.1 290))" }}>
              AI
            </div>
          </div>
        </div>

        <h1 className="font-display text-center text-3xl font-bold tracking-[0.25em] neon-text-cyan mb-1">
          TEACHER<span className="neon-text-purple">AI</span>
        </h1>
        <p className="text-center text-xs font-display tracking-[0.4em] text-muted-foreground mb-6">
          NEON LEARNING SYSTEM
        </p>

        <div className="glass-strong glass-reflection rounded-3xl p-5 neon-border-purple relative">
          <div className="absolute -top-3 left-6 px-3 py-0.5 rounded-full text-[10px] font-display tracking-widest neon-border-cyan glass">
            <span className="neon-text-cyan">AI ASSISTANT</span>
          </div>
          <p className={`text-[15px] leading-relaxed text-foreground/95 ${done ? "" : "caret"}`}>
            {typed}
          </p>
        </div>

        <button
          onClick={() => navigate({ to: "/dars" })}
          className="mt-7 mx-auto flex items-center justify-center gap-2 px-10 py-4 rounded-2xl font-display font-bold tracking-widest text-lg neon-text-green neon-border-green glass animate-neon-pulse hover:scale-[1.03] active:scale-95 transition-transform"
        >
          Boshlash
          <Rocket className="h-5 w-5" />
        </button>

        <div className="mt-6 flex justify-center gap-2 text-[10px] font-display tracking-widest text-muted-foreground">
          <span className="neon-text-cyan">●</span> SYSTEM ONLINE
          <span className="ml-3 neon-text-green">●</span> AI READY
        </div>
      </div>
    </div>
  );
}
