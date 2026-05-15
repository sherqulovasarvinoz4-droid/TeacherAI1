import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Send, Smile, Mic, Image as ImageIcon, Phone, Check, CheckCheck, Circle } from "lucide-react";
import { BackgroundFX } from "@/components/BackgroundFX";
import { MOCK_USERS, useBlocked, useChat } from "@/lib/social-store";

export const Route = createFileRoute("/chat/$userId")({
  head: () => ({ meta: [{ title: "Chat — TeacherAI" }] }),
  component: ChatPage,
});

const EMOJIS = ["😀", "😂", "😍", "🤩", "🔥", "👍", "🙌", "🎉", "💯", "🚀", "❤️", "😎"];

function ChatPage() {
  const { userId } = Route.useParams();
  const nav = useNavigate();
  const user = MOCK_USERS.find((u) => u.id === userId);
  const { messages, send } = useChat(userId);
  const { isBlocked } = useBlocked();
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const [showEmoji, setShowEmoji] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages.length, typing]);

  useEffect(() => {
    if (messages.length && messages[messages.length - 1].from === "me") {
      setTyping(true);
      const t = setTimeout(() => setTyping(false), 1500);
      return () => clearTimeout(t);
    }
  }, [messages]);

  if (!user) return null;
  const blocked = isBlocked(user.id);

  const submit = () => {
    const v = text.trim();
    if (!v) return;
    send(v);
    setText("");
    setShowEmoji(false);
  };

  const onImage = (f: File | undefined) => {
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => send(`🖼 ${f.name}`);
    reader.readAsDataURL(f);
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <BackgroundFX />
      {/* Header */}
      <div className="relative z-10 mx-auto w-full max-w-md px-4 pt-5">
        <div className="glass-strong rounded-3xl px-3 py-2.5 flex items-center gap-3 neon-border-cyan">
          <button onClick={() => nav({ to: "/guruh" })} className="h-9 w-9 grid place-items-center rounded-full glass neon-border-cyan">
            <ArrowLeft className="h-4 w-4 neon-text-cyan" />
          </button>
          <Link to="/user/$userId" params={{ userId: user.id }} className="flex items-center gap-3 flex-1">
            <div className={`h-10 w-10 rounded-full grid place-items-center font-display font-bold neon-text-${user.color} neon-border-${user.color}`}>
              {user.name.charAt(0)}
            </div>
            <div className="min-w-0">
              <div className={`font-script text-lg neon-text-${user.color} leading-none`}>{user.name}</div>
              <div className="flex items-center gap-1 text-[10px] text-muted-foreground mt-0.5">
                <Circle className={`h-1.5 w-1.5 ${user.online ? "fill-[color:var(--neon-green)] text-[color:var(--neon-green)]" : "fill-[color:var(--neon-purple)] text-[color:var(--neon-purple)]"}`} />
                {typing ? "yozmoqda…" : user.online ? "online" : "offline"}
              </div>
            </div>
          </Link>
          <Link to="/call/$userId" params={{ userId: user.id }} className="h-9 w-9 grid place-items-center rounded-full glass neon-border-green">
            <Phone className="h-4 w-4 neon-text-green" />
          </Link>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="relative z-10 flex-1 overflow-y-auto mx-auto w-full max-w-md px-4 py-4 space-y-2">
        {messages.length === 0 && (
          <div className="text-center text-xs text-muted-foreground py-10">
            Yangi suhbatga xush kelibsiz. Birinchi xabarni yozing 🚀
          </div>
        )}
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[78%] px-3.5 py-2 rounded-2xl text-[14px] leading-snug ${
              m.from === "me"
                ? "glass neon-border-cyan rounded-br-md"
                : "glass-strong neon-border-purple rounded-bl-md"
            }`}>
              <div className="text-foreground/95 whitespace-pre-wrap break-words">{m.text}</div>
              <div className="mt-0.5 flex items-center gap-1 justify-end text-[9px] text-muted-foreground">
                <span suppressHydrationWarning>{new Date(m.at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                {m.from === "me" && (m.seen ? <CheckCheck className="h-3 w-3 neon-text-cyan" /> : <Check className="h-3 w-3" />)}
              </div>
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex justify-start">
            <div className="glass-strong neon-border-purple px-3 py-2 rounded-2xl flex gap-1">
              <span className="h-2 w-2 rounded-full bg-[color:var(--neon-purple)] animate-bounce" style={{ animationDelay: "0ms" }} />
              <span className="h-2 w-2 rounded-full bg-[color:var(--neon-purple)] animate-bounce" style={{ animationDelay: "150ms" }} />
              <span className="h-2 w-2 rounded-full bg-[color:var(--neon-purple)] animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
          </div>
        )}
      </div>

      {/* Composer */}
      <div className="relative z-10 mx-auto w-full max-w-md px-4 pb-4">
        {showEmoji && (
          <div className="mb-2 glass-strong rounded-2xl p-2 grid grid-cols-6 gap-1 neon-border-purple">
            {EMOJIS.map((e) => (
              <button key={e} onClick={() => setText((t) => t + e)} className="h-9 w-9 grid place-items-center text-xl hover:scale-110 transition">
                {e}
              </button>
            ))}
          </div>
        )}
        {blocked ? (
          <div className="glass rounded-full px-4 py-3 text-center text-sm neon-text-pink neon-border-pink">
            Siz bu foydalanuvchini bloklagansiz
          </div>
        ) : (
          <div className="glass-strong rounded-full px-2 py-2 flex items-center gap-1 neon-border-cyan">
            <button onClick={() => setShowEmoji((s) => !s)} className="h-9 w-9 grid place-items-center rounded-full hover:bg-white/5">
              <Smile className="h-5 w-5 neon-text-purple" />
            </button>
            <label className="h-9 w-9 grid place-items-center rounded-full hover:bg-white/5 cursor-pointer">
              <ImageIcon className="h-5 w-5 neon-text-pink" />
              <input type="file" accept="image/*" className="hidden" onChange={(e) => onImage(e.target.files?.[0])} />
            </label>
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submit()}
              placeholder="Xabar yozing..."
              className="flex-1 bg-transparent outline-none text-sm px-2 placeholder:text-muted-foreground"
            />
            {text.trim() ? (
              <button onClick={submit} className="h-10 w-10 grid place-items-center rounded-full neon-border-cyan animate-neon-pulse">
                <Send className="h-4 w-4 neon-text-cyan" />
              </button>
            ) : (
              <button onClick={() => send("🎤 Voice message (0:03)")} className="h-10 w-10 grid place-items-center rounded-full neon-border-green">
                <Mic className="h-4 w-4 neon-text-green" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
