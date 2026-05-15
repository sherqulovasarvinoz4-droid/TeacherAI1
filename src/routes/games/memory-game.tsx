import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { ArrowLeft } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/games/memory-game")({
  head: () => ({ meta: [{ title: "Memory Game — TeacherAI" }] }),
  component: MemoryGamePage,
});

function MemoryGamePage() {
  const [moves, setMoves] = useState(0);

  const cards = ["🍎", "📚", "💧", "🍎", "📚", "💧"];

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto space-y-4">
        <Link to="/tanaffus" className="inline-flex items-center gap-2 text-sm neon-text-cyan hover:scale-105">
          <ArrowLeft className="h-4 w-4" /> Orqaga
        </Link>

        <div className="glass rounded-3xl p-6 neon-border-cyan space-y-6">
          <div className="text-center">
            <div className="text-2xl font-script neon-text-cyan">Memory Game</div>
            <div className="text-sm text-muted-foreground mt-2">Moves: {moves}</div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {cards.map((card, i) => (
              <button
                key={i}
                onClick={() => setMoves(moves + 1)}
                className="aspect-square glass rounded-2xl neon-border-cyan border text-3xl hover:scale-105 active:scale-95 transition flex items-center justify-center"
              >
                {card}
              </button>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}