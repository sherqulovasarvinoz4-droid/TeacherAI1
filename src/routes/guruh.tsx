import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Search, Users, Circle } from "lucide-react";
import { BackgroundFX } from "@/components/BackgroundFX";
import { FloatingAI } from "@/components/AppShell";
import { MOCK_USERS, getLastMessage, useLastMessages } from "@/lib/social-store";

export const Route = createFileRoute("/guruh")({
  head: () => ({ meta: [{ title: "Guruh — TeacherAI" }] }),
  component: GroupPage,
});

function GroupPage() {
  const nav = useNavigate();
  useLastMessages();
  const [searchTerm, setSearchTerm] = useState("");
  const conversations = MOCK_USERS.filter((u) => getLastMessage(u.id) || ["sardor", "alisa", "gulom"].includes(u.id));
  const members = MOCK_USERS;

  const filteredConversations = conversations.filter(
    (u) => u.name.toLowerCase().includes(searchTerm.toLowerCase()) || getLastMessage(u.id)?.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredMembers = members.filter((u) => u.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="relative min-h-screen pb-28">
      <BackgroundFX />
      <div className="relative z-10 mx-auto max-w-md px-4 pt-5 animate-fade-up space-y-5">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <button onClick={() => nav({ to: "/azolar" })} className="h-10 w-10 grid place-items-center rounded-full glass neon-border-cyan">
            <ArrowLeft className="h-5 w-5 neon-text-cyan" />
          </button>
          <div className="text-center">
            <div className="font-script text-xl neon-text-purple leading-none">TeacherAI Guruh</div>
            <div className="text-[10px] font-display tracking-widest text-muted-foreground mt-1">
              <span className="neon-text-green">●</span> {members.filter((m) => m.online).length} online
            </div>
          </div>
          <div className="h-10 w-10 grid place-items-center rounded-full glass neon-border-purple">
            <Users className="h-5 w-5 neon-text-purple" />
          </div>
        </div>

        {/* Search */}
        <div className="glass rounded-full px-4 py-2.5 flex items-center gap-3 neon-border-cyan">
          <Search className="h-4 w-4 neon-text-cyan" />
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Qidirish..."
            className="flex-1 bg-transparent outline-none text-sm placeholder:text-muted-foreground"
          />
        </div>

        {/* Messages */}
        {searchTerm === "" || filteredConversations.length > 0 ? (
          <section>
            <div className="text-xs font-display tracking-widest neon-text-cyan mb-2">// XABARLAR</div>
            <div className="glass-strong rounded-3xl divide-y divide-[color:var(--border)] overflow-hidden neon-border-cyan">
              {filteredConversations.length === 0 ? (
                <div className="p-4 text-center text-xs text-muted-foreground">Xabarlar topilmadi</div>
              ) : (
                filteredConversations.map((u) => {
                  const last = getLastMessage(u.id);
                  return (
                    <Link key={u.id} to="/chat/$userId" params={{ userId: u.id }}
                          className="flex items-center gap-3 p-3 hover:bg-[oklch(0.25_0.08_280/0.4)] transition">
                      <Avatar user={u} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className={`font-script text-lg neon-text-${u.color}`}>{u.name}</span>
                          {last && <span suppressHydrationWarning className="text-[10px] text-muted-foreground">{formatTime(last.at)}</span>}
                        </div>
                        <div className="text-xs text-muted-foreground truncate">
                          {last ? (last.from === "me" ? "Siz: " : "") + last.text : u.lastMessage ?? "Yangi suhbat"}
                        </div>
                      </div>
                    </Link>
                  );
                })
              )}
            </div>
          </section>
        ) : null}

        {/* Members */}
        {searchTerm === "" || filteredMembers.length > 0 ? (
          <section>
            <div className="text-xs font-display tracking-widest neon-text-purple mb-2">// A'ZOLAR</div>
            <div className="glass-strong rounded-3xl p-2 neon-border-purple">
              {filteredMembers.length === 0 ? (
                <div className="p-4 text-center text-xs text-muted-foreground">A'zolar topilmadi</div>
              ) : (
                filteredMembers.map((u) => (
              <Link key={u.id} to="/user/$userId" params={{ userId: u.id }}
                    className="flex items-center gap-3 p-2 rounded-2xl hover:bg-[oklch(0.25_0.08_280/0.4)] transition">
                <Avatar user={u} />
                <div className="flex-1">
                  <div className={`font-script text-lg neon-text-${u.color}`}>{u.name}</div>
                  <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                    <Circle className={`h-2 w-2 ${u.online ? "fill-[color:var(--neon-green)] text-[color:var(--neon-green)]" : "fill-[color:var(--neon-purple)] text-[color:var(--neon-purple)] opacity-60"}`} />
                    {u.online ? "Online" : "Offline"}
                  </div>
                </div>
                <span className={`text-[10px] font-display tracking-widest neon-text-${u.color}`}>{u.level}</span>
              </Link>
                ))
              )}
            </div>
          </section>
        ) : null}
      </div>
      <FloatingAI />
    </div>
  );
}

function Avatar({ user }: { user: typeof MOCK_USERS[number] }) {
  return (
    <div className="relative">
      <div className={`h-11 w-11 rounded-full grid place-items-center font-display font-bold text-lg neon-text-${user.color} neon-border-${user.color}`}>
        {user.name.charAt(0)}
      </div>
      <span className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full ring-2 ring-[color:var(--background)] ${user.online ? "bg-[color:var(--neon-green)]" : "bg-[color:var(--neon-purple)] opacity-70"}`}
            style={user.online ? { boxShadow: "0 0 10px var(--neon-green)" } : undefined} />
    </div>
  );
}

function formatTime(t: number) {
  const d = new Date(t);
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
