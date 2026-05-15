import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Phone, PhoneOff, Mic, MicOff, Volume2, VolumeX } from "lucide-react";
import { BackgroundFX } from "@/components/BackgroundFX";
import { MOCK_USERS } from "@/lib/social-store";

export const Route = createFileRoute("/call/$userId")({
  head: () => ({ meta: [{ title: "Chaqiruv — TeacherAI" }] }),
  component: CallPage,
});

function CallPage() {
  const { userId } = Route.useParams();
  const nav = useNavigate();
  const user = MOCK_USERS.find((u) => u.id === userId);
  const [status, setStatus] = useState<"ringing" | "active" | "ended">("ringing");
  const [seconds, setSeconds] = useState(0);
  const [muted, setMuted] = useState(false);
  const [speaker, setSpeaker] = useState(false);

  useEffect(() => {
    if (status !== "active") return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [status]);

  useEffect(() => {
    if (status === "ringing") {
      const t = setTimeout(() => setStatus("active"), 2500);
      return () => clearTimeout(t);
    }
  }, [status]);

  if (!user) return null;
  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <div className="relative min-h-screen flex flex-col">
      <BackgroundFX />
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center">
        <div className="text-xs font-display tracking-[0.4em] text-muted-foreground">
          {status === "ringing" ? "QO'NG'IROQ QILINMOQDA..." : status === "active" ? "ULANGAN" : "TUGADI"}
        </div>

        <div className="relative mt-8">
          <div className={`absolute -inset-8 rounded-full ${status === "active" ? "animate-orb" : "animate-neon-pulse"}`}
               style={{ background: `radial-gradient(circle, var(--neon-${user.color}), transparent 70%)`, opacity: 0.35, filter: "blur(20px)" }} />
          <div className={`relative h-44 w-44 rounded-full grid place-items-center neon-border-${user.color}`}
               style={{ background: "radial-gradient(circle at 30% 25%, oklch(0.4 0.15 280), oklch(0.12 0.06 280))" }}>
            <span className={`font-display font-bold text-7xl neon-text-${user.color}`}>{user.name.charAt(0)}</span>
          </div>
        </div>

        <h1 className={`mt-8 font-script text-4xl neon-text-${user.color}`}>{user.name}</h1>
        <div className="mt-2 font-display tracking-widest neon-text-cyan">
          {status === "active" ? `${mm}:${ss}` : status === "ringing" ? "qo'ng'iroq..." : "Tugadi"}
        </div>

        {/* Wave */}
        <div className="mt-6 flex items-end gap-1 h-10">
          {Array.from({ length: 24 }).map((_, i) => (
            <span key={i}
                  className="w-1 rounded-full eq-bar"
                  style={{
                    height: `${20 + (i % 5) * 8}px`,
                    background: `var(--neon-${i % 2 ? user.color : "cyan"})`,
                    boxShadow: `0 0 8px var(--neon-${i % 2 ? user.color : "cyan"})`,
                    animationDelay: `${i * 60}ms`,
                    animationPlayState: status === "active" ? "running" : "paused",
                  }} />
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-md px-6 pb-10">
        <div className="flex items-center justify-center gap-5">
          <button onClick={() => setMuted((m) => !m)}
                  className={`h-14 w-14 grid place-items-center rounded-full glass ${muted ? "neon-border-pink" : "neon-border-cyan"} active:scale-95 transition`}>
            {muted ? <MicOff className="h-6 w-6 neon-text-pink" /> : <Mic className="h-6 w-6 neon-text-cyan" />}
          </button>

          {status === "ringing" ? (
            <button onClick={() => setStatus("active")}
                    className="h-16 w-16 grid place-items-center rounded-full neon-border-green animate-neon-pulse">
              <Phone className="h-7 w-7 neon-text-green" />
            </button>
          ) : (
            <button onClick={() => { setStatus("ended"); setTimeout(() => nav({ to: "/user/$userId", params: { userId: user.id } }), 600); }}
                    className="h-16 w-16 grid place-items-center rounded-full neon-border-pink animate-neon-pulse"
                    style={{ background: "radial-gradient(circle, oklch(0.55 0.27 25 / 0.5), transparent 70%)" }}>
              <PhoneOff className="h-7 w-7 neon-text-pink" />
            </button>
          )}

          <button onClick={() => setSpeaker((s) => !s)}
                  className={`h-14 w-14 grid place-items-center rounded-full glass ${speaker ? "neon-border-green" : "neon-border-purple"} active:scale-95 transition`}>
            {speaker ? <Volume2 className="h-6 w-6 neon-text-green" /> : <VolumeX className="h-6 w-6 neon-text-purple" />}
          </button>
        </div>
      </div>
    </div>
  );
}
