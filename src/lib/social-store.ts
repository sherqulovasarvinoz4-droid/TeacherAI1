import { useEffect, useState, useCallback } from "react";

export type Profile = {
  username: string;
  bio: string;
  level: string;
  avatar: string | null;
};

const PROFILE_KEY = "teacherai:profile";
const BLOCKED_KEY = "teacherai:blocked";
const CHATS_KEY = "teacherai:chats";

const DEFAULT_PROFILE: Profile = {
  username: "Behruz",
  bio: "Maqsad aniq bo'lsa manzil bir qadam",
  level: "Beginner",
  avatar: null,
};

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent("teacherai:store", { detail: key }));
}

export function useProfile() {
  const [profile, setProfileState] = useState<Profile>(DEFAULT_PROFILE);

  useEffect(() => {
    setProfileState(read(PROFILE_KEY, DEFAULT_PROFILE));
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail === PROFILE_KEY) setProfileState(read(PROFILE_KEY, DEFAULT_PROFILE));
    };
    window.addEventListener("teacherai:store", handler);
    return () => window.removeEventListener("teacherai:store", handler);
  }, []);

  const setProfile = useCallback((patch: Partial<Profile>) => {
    const next = { ...read(PROFILE_KEY, DEFAULT_PROFILE), ...patch };
    write(PROFILE_KEY, next);
    setProfileState(next);
  }, []);

  return { profile, setProfile };
}

export type MockUser = {
  id: string;
  name: string;
  level: string;
  color: "cyan" | "purple" | "green" | "pink" | "orange" | "blue";
  online: boolean;
  lastMessage?: string;
  avatar?: string | null;
  bio?: string;
};

export const MOCK_USERS: MockUser[] = [
  { id: "sardor", name: "Sardor", level: "Advanced", color: "cyan", online: true, lastMessage: "How are you?", bio: "Learning every day 🚀" },
  { id: "alisa", name: "Alisa", level: "Intermediate", color: "pink", online: true, lastMessage: "Hello", bio: "English lover" },
  { id: "gulom", name: "G'ulom", level: "Proficient", color: "green", online: true, lastMessage: "See you tomorrow!", bio: "Speak. Read. Repeat." },
  { id: "shoira", name: "Shoira", level: "Advanced", color: "purple", online: true, lastMessage: "Thanks 🙌", bio: "Curious mind" },
  { id: "shahzod", name: "Shahzod", level: "Elementary", color: "orange", online: false, lastMessage: "Bye", bio: "Step by step" },
  { id: "malika", name: "Malika", level: "Intermediate", color: "blue", online: false, bio: "Always learning" },
  { id: "assistant", name: "Gemini", level: "AI Assistant", color: "green", online: true, lastMessage: "Gemini AI sizni kutmoqda.", bio: "Savolingizga tez va to'g'ri javob beradi." },
];

export function useBlocked() {
  const [blocked, setBlocked] = useState<string[]>([]);
  useEffect(() => {
    setBlocked(read<string[]>(BLOCKED_KEY, []));
    const handler = (e: Event) => {
      if ((e as CustomEvent).detail === BLOCKED_KEY) setBlocked(read<string[]>(BLOCKED_KEY, []));
    };
    window.addEventListener("teacherai:store", handler);
    return () => window.removeEventListener("teacherai:store", handler);
  }, []);
  const toggle = useCallback((id: string) => {
    const cur = read<string[]>(BLOCKED_KEY, []);
    const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
    write(BLOCKED_KEY, next);
    setBlocked(next);
  }, []);
  return { blocked, toggle, isBlocked: (id: string) => blocked.includes(id) };
}

export type ChatMessage = {
  id: string;
  from: "me" | "them";
  text: string;
  at: number;
  seen?: boolean;
};

type ChatsMap = Record<string, ChatMessage[]>;

const SEEDED: ChatsMap = {
  sardor: [
    { id: "1", from: "them", text: "Hello Behruz!", at: Date.now() - 1000 * 60 * 60 },
    { id: "2", from: "them", text: "How are you?", at: Date.now() - 1000 * 60 * 50, seen: true },
  ],
  alisa: [{ id: "1", from: "them", text: "Hello", at: Date.now() - 1000 * 60 * 30, seen: true }],
  gulom: [{ id: "1", from: "them", text: "See you tomorrow!", at: Date.now() - 1000 * 60 * 120, seen: true }],
};

export function useChat(userId: string) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  useEffect(() => {
    const all = read<ChatsMap>(CHATS_KEY, SEEDED);
    setMessages(all[userId] ?? []);
    const handler = (e: Event) => {
      if ((e as CustomEvent).detail === CHATS_KEY) {
        const next = read<ChatsMap>(CHATS_KEY, SEEDED);
        setMessages(next[userId] ?? []);
      }
    };
    window.addEventListener("teacherai:store", handler);
    return () => window.removeEventListener("teacherai:store", handler);
  }, [userId]);

  const send = useCallback(
    async (text: string) => {
      const all = read<ChatsMap>(CHATS_KEY, SEEDED);
      const msg: ChatMessage = { id: Math.random().toString(36).substring(2), from: "me", text, at: Date.now(), seen: false };
      const next = { ...all, [userId]: [...(all[userId] ?? []), msg] };
      write(CHATS_KEY, next);
      if (userId === "assistant") {
        try {
          const response = await fetch("/api/gemini", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ prompt: text }),
          });
          const result = await response.json().catch(() => null);
          const replyText = response.ok
            ? typeof result?.text === "string" && result.text.length
              ? result.text
              : "Gemini javob bera olmadi."
            : typeof result?.error === "string" && result.error.length
              ? `Gemini xato: ${result.error}`
              : typeof result?.message === "string" && result.message.length
                ? `Gemini xato: ${result.message}`
                : "Gemini javob bera olmadi.";
          const cur = read<ChatsMap>(CHATS_KEY, SEEDED);
          const reply: ChatMessage = {
            id: Math.random().toString(36).substring(2),
            from: "them",
            text: replyText,
            at: Date.now(),
            seen: true,
          };
          const updated = (cur[userId] ?? []).map((m) => ({ ...m, seen: true }));
          write(CHATS_KEY, { ...cur, [userId]: [...updated, reply] });
        } catch (error) {
          const cur = read<ChatsMap>(CHATS_KEY, SEEDED);
          const reply: ChatMessage = {
            id: Math.random().toString(36).substring(2),
            from: "them",
            text: "Xatolik yuz berdi. Iltimos keyinroq qayta urinib ko'ring.",
            at: Date.now(),
            seen: true,
          };
          const updated = (cur[userId] ?? []).map((m) => ({ ...m, seen: true }));
          write(CHATS_KEY, { ...cur, [userId]: [...updated, reply] });
        }
        return;
      }
      // simulated auto reply
      setTimeout(() => {
        const cur = read<ChatsMap>(CHATS_KEY, SEEDED);
        const reply: ChatMessage = {
          id: Math.random().toString(36).substring(2),
          from: "them",
          text: ["Yes! 👍", "Great question!", "Let me think…", "Cool!", "Haha 😄"][Math.floor(Math.random() * 5)],
          at: Date.now(),
          seen: true,
        };
        // mark previous as seen
        const updated = (cur[userId] ?? []).map((m) => ({ ...m, seen: true }));
        write(CHATS_KEY, { ...cur, [userId]: [...updated, reply] });
      }, 1500);
    },
    [userId],
  );

  return { messages, send };
}

export function getLastMessage(userId: string): ChatMessage | undefined {
  const all = read<ChatsMap>(CHATS_KEY, SEEDED);
  const list = all[userId] ?? [];
  return list[list.length - 1];
}

export function useLastMessages() {
  const [version, setVersion] = useState(0);
  useEffect(() => {
    const handler = (e: Event) => {
      if ((e as CustomEvent).detail === CHATS_KEY) setVersion((v) => v + 1);
    };
    window.addEventListener("teacherai:store", handler);
    return () => window.removeEventListener("teacherai:store", handler);
  }, []);
  return version;
}

export type Notification = {
  id: string;
  title: string;
  message: string;
  at: number;
  read: boolean;
  type: "message" | "mention" | "system" | "lesson";
};

const NOTIFICATIONS_KEY = "teacherai:notifications";

const DEFAULT_NOTIFICATIONS: Notification[] = [
  { id: "1", title: "Yangi xabar", message: "Sardor: How are you?", at: Date.now() - 1000 * 60 * 10, read: false, type: "message" },
  { id: "2", title: "Siz aytildingiz", message: "Alisa sizga xabar yubordi", at: Date.now() - 1000 * 60 * 30, read: false, type: "mention" },
  { id: "3", title: "Dars tayyor", message: "Bugungi dars yangilandi", at: Date.now() - 1000 * 60 * 60, read: true, type: "lesson" },
];

export function useNotifications() {
  const [notifications, setNotificationsState] = useState<Notification[]>(DEFAULT_NOTIFICATIONS);

  useEffect(() => {
    setNotificationsState(read(NOTIFICATIONS_KEY, DEFAULT_NOTIFICATIONS));
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail === NOTIFICATIONS_KEY) setNotificationsState(read(NOTIFICATIONS_KEY, DEFAULT_NOTIFICATIONS));
    };
    window.addEventListener("teacherai:store", handler);
    return () => window.removeEventListener("teacherai:store", handler);
  }, []);

  const addNotification = useCallback((notification: Omit<Notification, "id" | "at">): Notification => {
    const n: Notification = { ...notification, id: Math.random().toString(36).substring(2), at: Date.now() };
    const all = read<Notification[]>(NOTIFICATIONS_KEY, DEFAULT_NOTIFICATIONS);
    write(NOTIFICATIONS_KEY, [n, ...all]);
    setNotificationsState([n, ...notifications]);
    return n;
  }, [notifications]);

  const markAsRead = useCallback((id: string) => {
    const all = read<Notification[]>(NOTIFICATIONS_KEY, DEFAULT_NOTIFICATIONS);
    const updated = all.map((n) => (n.id === id ? { ...n, read: true } : n));
    write(NOTIFICATIONS_KEY, updated);
    setNotificationsState(updated);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return { notifications, addNotification, markAsRead, unreadCount };
}
