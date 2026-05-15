import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { ArrowLeft, Bell, Pencil, ImagePlus, Check, X } from "lucide-react";
import { BackgroundFX } from "@/components/BackgroundFX";
import { FloatingAI } from "@/components/AppShell";
import { useProfile } from "@/lib/social-store";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "Mening Profilim — TeacherAI" }] }),
  component: ProfilePage,
});

function ProfilePage() {
  const nav = useNavigate();
  const { profile, setProfile } = useProfile();
  const [editName, setEditName] = useState(false);
  const [editBio, setEditBio] = useState(false);
  const [nameDraft, setNameDraft] = useState(profile.username);
  const [bioDraft, setBioDraft] = useState(profile.bio);
  const fileRef = useRef<HTMLInputElement>(null);

  const onFile = (f: File | undefined) => {
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => setProfile({ avatar: String(reader.result) });
    reader.readAsDataURL(f);
  };

  return (
    <div className="relative min-h-screen pb-28">
      <BackgroundFX />
      <div className="relative z-10 mx-auto max-w-md px-4 pt-5 animate-fade-up">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <button onClick={() => nav({ to: "/dars" })} className="h-10 w-10 grid place-items-center rounded-full glass neon-border-cyan">
            <ArrowLeft className="h-5 w-5 neon-text-cyan" />
          </button>
          <div className="font-display tracking-[0.3em] text-sm neon-text-cyan">PROFIL</div>
          <button className="relative h-10 w-10 grid place-items-center rounded-full glass neon-border-pink">
            <Bell className="h-5 w-5 neon-text-pink" />
            <span className="absolute -top-1 -right-1 h-4 w-4 grid place-items-center rounded-full bg-[oklch(0.65_0.27_25)] text-[9px] font-bold text-white">3</span>
          </button>
        </div>

        {/* Avatar */}
        <div className="mt-8 flex flex-col items-center">
          <div className="relative">
            <div className="animate-spin-slow absolute -inset-3 rounded-full"
                 style={{ background: "conic-gradient(from 0deg, var(--neon-cyan), var(--neon-purple), var(--neon-pink), var(--neon-cyan))", filter: "blur(12px)", opacity: 0.55 }} />
            <div className="relative h-36 w-36 rounded-full grid place-items-center overflow-hidden neon-border-cyan animate-orb"
                 style={{ background: "radial-gradient(circle at 30% 25%, oklch(0.35 0.15 280), oklch(0.13 0.06 280))" }}>
              {profile.avatar ? (
                <img src={profile.avatar} alt={profile.username} className="h-full w-full object-cover" />
              ) : (
                <span className="font-display font-bold text-6xl neon-text-cyan">
                  {profile.username.charAt(0).toUpperCase()}
                </span>
              )}
            </div>
            <button
              onClick={() => fileRef.current?.click()}
              aria-label="Rasm yuklash"
              className="absolute -bottom-1 -right-1 h-11 w-11 grid place-items-center rounded-full glass-strong neon-border-purple active:scale-95 transition"
            >
              <ImagePlus className="h-5 w-5 neon-text-purple" />
            </button>
            <input ref={fileRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
          </div>

          {/* Username */}
          <div className="mt-5 flex items-center gap-2">
            {editName ? (
              <>
                <input
                  autoFocus
                  value={nameDraft}
                  onChange={(e) => setNameDraft(e.target.value)}
                  className="bg-transparent border-b border-[color:var(--neon-cyan)] font-script text-3xl neon-text-cyan text-center outline-none w-48"
                />
                <button onClick={() => { setProfile({ username: nameDraft.trim() || profile.username }); setEditName(false); }}
                        className="h-9 w-9 grid place-items-center rounded-full neon-border-green">
                  <Check className="h-4 w-4 neon-text-green" />
                </button>
                <button onClick={() => { setNameDraft(profile.username); setEditName(false); }}
                        className="h-9 w-9 grid place-items-center rounded-full neon-border-pink">
                  <X className="h-4 w-4 neon-text-pink" />
                </button>
              </>
            ) : (
              <>
                <h1 className="font-script text-3xl neon-text-cyan">{profile.username}</h1>
                <button onClick={() => { setNameDraft(profile.username); setEditName(true); }}
                        aria-label="Ismni o'zgartirish"
                        className="h-9 w-9 grid place-items-center rounded-full glass neon-border-cyan active:scale-95 transition">
                  <Pencil className="h-4 w-4 neon-text-cyan" />
                </button>
              </>
            )}
          </div>

          {/* Level */}
          <div className="mt-2 px-4 py-1 rounded-full glass neon-border-green">
            <span className="font-display text-xs tracking-widest neon-text-green">{profile.level.toUpperCase()}</span>
          </div>
        </div>

        {/* Bio */}
        <div className="mt-8 glass-strong glass-reflection rounded-3xl p-5 neon-border-purple relative">
          <div className="absolute -top-3 left-6 px-3 py-0.5 rounded-full text-[10px] font-display tracking-widest neon-border-cyan glass">
            <span className="neon-text-cyan">BIO</span>
          </div>
          {editBio ? (
            <>
              <textarea
                autoFocus
                value={bioDraft}
                onChange={(e) => setBioDraft(e.target.value)}
                rows={3}
                className="w-full bg-transparent outline-none text-[15px] leading-relaxed resize-none"
              />
              <div className="flex justify-end gap-2 mt-2">
                <button onClick={() => { setBioDraft(profile.bio); setEditBio(false); }}
                        className="px-3 py-1 rounded-full text-xs neon-text-pink neon-border-pink">Bekor</button>
                <button onClick={() => { setProfile({ bio: bioDraft.trim() || profile.bio }); setEditBio(false); }}
                        className="px-3 py-1 rounded-full text-xs neon-text-green neon-border-green">Saqlash</button>
              </div>
            </>
          ) : (
            <div className="flex items-start justify-between gap-3">
              <p className="text-[15px] leading-relaxed text-foreground/95 font-script">{profile.bio}</p>
              <button onClick={() => { setBioDraft(profile.bio); setEditBio(true); }} className="shrink-0 h-9 w-9 grid place-items-center rounded-full glass neon-border-cyan">
                <Pencil className="h-4 w-4 neon-text-cyan" />
              </button>
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="mt-5 grid grid-cols-3 gap-3">
          {[
            { label: "DARSLAR", value: "12", color: "cyan" },
            { label: "REYTING", value: "#4", color: "purple" },
            { label: "STREAK", value: "7", color: "green" },
          ].map((s) => (
            <div key={s.label} className={`glass rounded-2xl p-3 text-center neon-border-${s.color}`}>
              <div className={`font-display text-2xl neon-text-${s.color}`}>{s.value}</div>
              <div className="text-[10px] font-display tracking-widest text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
      <FloatingAI />
    </div>
  );
}
