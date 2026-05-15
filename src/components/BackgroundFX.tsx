import { Particles } from "./Particles";

export function BackgroundFX() {
  return (
    <>
      <div aria-hidden className="fixed inset-0 -z-10 cyber-grid opacity-60" />
      <div aria-hidden className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute -top-32 -left-24 h-80 w-80 rounded-full blur-3xl opacity-50"
             style={{ background: "radial-gradient(circle, var(--neon-purple), transparent 70%)" }} />
        <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full blur-3xl opacity-50"
             style={{ background: "radial-gradient(circle, var(--neon-cyan), transparent 70%)" }} />
        <div className="absolute top-1/3 right-1/4 h-72 w-72 rounded-full blur-3xl opacity-30"
             style={{ background: "radial-gradient(circle, var(--neon-pink), transparent 70%)" }} />
      </div>
      <Particles />
    </>
  );
}
