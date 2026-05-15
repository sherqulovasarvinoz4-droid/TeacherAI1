import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { ArrowLeft, Mic } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/games/word-speed-speaking")({
  head: () => ({ meta: [{ title: "Word Speed Speaking — TeacherAI" }] }),
  component: WordSpeedSpeakingPage,
});

function WordSpeedSpeakingPage() {
  const [isRecording, setIsRecording] = useState(false);

  const words = ["Hello", "Teacher", "Learn", "Practice"];

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto space-y-4">
        <Link to="/tanaffus" className="inline-flex items-center gap-2 text-sm neon-text-purple hover:scale-105">
          <ArrowLeft className="h-4 w-4" /> Orqaga
        </Link>

        <div className="glass rounded-3xl p-6 neon-border-purple space-y-6">
          <div className="text-center">
            <div className="text-2xl font-script neon-text-purple">Word Speed Speaking</div>
          </div>

          <div className="rounded-3xl border border-[color:var(--border)] bg-black/20 p-6 text-center space-y-4">
            <div className="text-3xl font-script neon-text-cyan">{words[0]}</div>
            <button
              onClick={() => setIsRecording(!isRecording)}
              className={`inline-flex items-center gap-2 rounded-full px-6 py-3 transition ${isRecording ? "glass neon-border-purple" : "glass neon-border-purple"} hover:scale-105 active:scale-95`}
            >
              <Mic className={`h-5 w-5 ${isRecording ? "neon-text-purple" : "neon-text-cyan"}`} />
              {isRecording ? "Recording..." : "Start Speaking"}
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}