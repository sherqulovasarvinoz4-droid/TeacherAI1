import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { Search, Users } from "lucide-react";

export const Route = createFileRoute("/azolar")({
  head: () => ({ meta: [{ title: "A'zolar — TeacherAI" }, { name: "description", content: "Reyting va guruh a'zolari." }] }),
  component: AzolarPage,
});

const members = [
  { rank: 1, name: "Behruz", level: "Proficient", color: "green" },
  { rank: 2, name: "Baxrom", level: "Advanced", color: "cyan" },
  { rank: 3, name: "Malika", level: "Intermediate", color: "purple" },
  { rank: 4, name: "Zarina", level: "Intermediate", color: "pink" },
  { rank: 5, name: "Ali", level: "Elementary", color: "blue" },
  { rank: 6, name: "Omina", level: "Beginner", color: "orange" },
] as const;

function AzolarPage() {
  return (
    <AppShell>
      <div className="space-y-5">
        {/* Search */}
        <div className="glass rounded-full px-4 py-3 flex items-center gap-3 neon-border-cyan">
          <input
            placeholder="A'zolarni qidiring..."
            className="flex-1 bg-transparent outline-none text-sm placeholder:text-muted-foreground"
          />
          <Search className="h-4 w-4 neon-text-cyan" />
        </div>

        <div className="text-xs font-display tracking-widest neon-text-cyan">// TOP RANKING</div>

        {/* Leaderboard */}
        <div className="relative glass-strong rounded-3xl p-5 neon-border-purple">
          <div aria-hidden className="absolute inset-0 circuit-lines opacity-20 rounded-3xl" />
          <ul className="relative space-y-3">
            {members.map((m) => (
              <li key={m.rank} className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 flex-1">
                  <span className="font-display text-lg w-6 text-muted-foreground">{m.rank}</span>
                  <span className={`font-script text-2xl neon-text-${m.color}`}>{m.name}</span>
                </div>
                <div className="flex-1 mx-2 h-px relative">
                  <div className="absolute inset-0" style={{ background: `linear-gradient(90deg, transparent, var(--neon-${m.color}), transparent)`, boxShadow: `0 0 8px var(--neon-${m.color})` }} />
                </div>
                <span className={`font-display text-sm neon-text-${m.color}`}>{m.level}</span>
              </li>
            ))}
          </ul>
        </div>

        <Link to="/guruh" className="w-full rounded-2xl px-4 py-4 font-script text-xl neon-text-green neon-border-green glass animate-neon-pulse flex items-center justify-center gap-2 active:scale-95 transition">
          <Users className="h-5 w-5" /> 👋😉
        </Link>
      </div>
    </AppShell>
  );
}
