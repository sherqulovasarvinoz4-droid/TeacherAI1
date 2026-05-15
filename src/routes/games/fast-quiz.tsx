import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { ArrowLeft } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/games/fast-quiz")({
  head: () => ({ meta: [{ title: "Fast Quiz — TeacherAI" }] }),
  component: FastQuizPage,
});

function FastQuizPage() {
  const [score, setScore] = useState(0);

  const questions = [
    { q: "What is 2+2?", a: "4" },
    { q: "What is the capital of France?", a: "Paris" },
  ];

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto space-y-4">
        <Link to="/tanaffus" className="inline-flex items-center gap-2 text-sm neon-text-pink hover:scale-105">
          <ArrowLeft className="h-4 w-4" /> Orqaga
        </Link>

        <div className="glass rounded-3xl p-6 neon-border-pink space-y-6">
          <div className="text-center">
            <div className="text-2xl font-script neon-text-pink">Fast Quiz</div>
            <div className="text-sm text-muted-foreground mt-2">Score: {score}</div>
          </div>

          <div className="rounded-3xl border border-[color:var(--border)] bg-black/20 p-6 text-center">
            <div className="text-lg neon-text-cyan">{questions[0].q}</div>
          </div>

          <div className="flex gap-3 justify-center">
            <button
              onClick={() => setScore(score + 1)}
              className="glass px-6 py-2 neon-border-pink rounded-full hover:scale-105 active:scale-95"
            >
              Answer ✓
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}