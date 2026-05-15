import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { ArrowLeft } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/games/word-match")({
  head: () => ({ meta: [{ title: "Word Match — TeacherAI" }] }),
  component: WordMatchGamePage,
});

function WordMatchGamePage() {
  const [score, setScore] = useState(0);
  const [index, setIndex] = useState(0);

  const pairs = [
    { q: "Apple", a: "Olma" },
    { q: "Book", a: "Kitob" },
    { q: "Water", a: "Suv" },
  ];

  const current = pairs[index];

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto space-y-4">
        <Link to="/tanaffus" className="inline-flex items-center gap-2 text-sm neon-text-green hover:scale-105">
          <ArrowLeft className="h-4 w-4" /> Orqaga
        </Link>

        <div className="glass rounded-3xl p-6 neon-border-green space-y-6">
          <div className="text-center">
            <div className="text-2xl font-script neon-text-green">Word Match</div>
            <div className="text-sm text-muted-foreground mt-2">Score: {score}/{pairs.length}</div>
          </div>

          <div className="rounded-3xl border border-[color:var(--border)] bg-black/20 p-6 text-center space-y-4">
            <div className="text-lg neon-text-cyan">{current.q}</div>
            <div className="text-3xl font-script neon-text-green">{current.a}</div>
          </div>

          <div className="flex gap-3 justify-center">
            <button
              onClick={() => {
                setScore(score + 1);
                if (index < pairs.length - 1) setIndex(index + 1);
              }}
              className="glass px-6 py-2 neon-border-green rounded-full hover:scale-105 active:scale-95"
            >
              Correct ✓
            </button>
            <button
              onClick={() => {
                if (index < pairs.length - 1) setIndex(index + 1);
              }}
              className="glass px-6 py-2 neon-border-pink rounded-full hover:scale-105 active:scale-95"
            >
              Skip
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}