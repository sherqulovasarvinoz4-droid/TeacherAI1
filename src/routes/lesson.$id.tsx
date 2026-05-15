import { createFileRoute, useNavigate, useParams } from "@tanstack/react-router";
import { useMemo, useState, useEffect, useRef } from "react";
import { ArrowLeft, Volume2, BookOpen, Sparkles, Brain, Home, Trophy, Check, X, Clock } from "lucide-react";
import { BackgroundFX } from "@/components/BackgroundFX";
import { FloatingAI } from "@/components/AppShell";
import { getLesson, speak, useProgress, LESSONS } from "@/lib/lessons";
import { useNotifications } from "@/lib/social-store";

function formatTimeRemaining(ms: number): string {
  if (ms <= 0) return "Vaqti tugadi";
  const hours = Math.floor(ms / (1000 * 60 * 60));
  const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((ms % (1000 * 60)) / 1000);
  return `${hours}h ${minutes}m ${seconds}s`;
}

export const Route = createFileRoute("/lesson/$id")({
  head: ({ params }) => {
    const l = LESSONS.find((x) => x.id === params.id);
    return {
      meta: [
        { title: l ? `${l.title} — TeacherAI` : "Dars — TeacherAI" },
        { name: "description", content: l?.titleUz ?? "Ingliz tili darsi" },
      ],
    };
  },
  component: LessonDetailPage,
});

const colorMap: Record<string, { text: string; border: string }> = {
  cyan: { text: "neon-text-cyan", border: "neon-border-cyan" },
  green: { text: "neon-text-green", border: "neon-border-green" },
  purple: { text: "neon-text-purple", border: "neon-border-purple" },
  pink: { text: "neon-text-pink", border: "neon-border-pink" },
  orange: { text: "neon-text-orange", border: "neon-border-orange" },
  blue: { text: "neon-text-blue", border: "neon-border-blue" },
};

function SpeakButton({ text, color = "cyan", size = "md" }: { text: string; color?: string; size?: "sm" | "md" }) {
  const [active, setActive] = useState(false);
  const c = colorMap[color] ?? colorMap.cyan;
  const dim = size === "sm" ? "h-7 w-7" : "h-9 w-9";
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setActive(true);
        speak(text);
        setTimeout(() => setActive(false), 900);
      }}
      aria-label={`Talaffuz: ${text}`}
      className={`${dim} grid place-items-center rounded-full glass ${c.border} ${active ? "animate-neon-pulse" : ""} shrink-0`}
    >
      <Volume2 className={`${size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"} ${c.text}`} />
    </button>
  );
}

function LessonDetailPage() {
  const { id } = useParams({ from: "/lesson/$id" });
  const nav = useNavigate();
  const lesson = getLesson(id);
  const { progress, completeLesson, submitHomework, startHomework, getHomeworkTimeRemaining } = useProgress();
  const { addNotification } = useNotifications();

  const [tab, setTab] = useState<"rule" | "vocab" | "quiz" | "homework">("rule");
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [hwText, setHwText] = useState("");
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [notified10Min, setNotified10Min] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (tab !== "homework" || !lesson) return;

    if (!progress.homeworkDeadlines?.[lesson.id]) {
      startHomework(lesson.id);
    }

    const update = () => {
      const remaining = getHomeworkTimeRemaining(lesson.id);
      setTimeRemaining(remaining);

      if (remaining > 0 && remaining <= 10 * 60 * 1000 && !notified10Min && !progress.homeworkDone.includes(lesson.id)) {
        addNotification({
          title: "Vaqt tugib boshlandi!",
          message: `"${lesson.title}" uyga vazifasi uchun 10 minut qoldi.`,
          type: "lesson",
          read: false,
        });
        setNotified10Min(true);
      }
    };

    update();
    timerRef.current = window.setInterval(update, 1000);

    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [tab, lesson?.id, progress.homeworkDeadlines, progress.homeworkDone, startHomework, getHomeworkTimeRemaining, notified10Min, addNotification]);

  if (!lesson) {
    return (
      <div className="min-h-screen grid place-items-center text-muted-foreground">
        Dars topilmadi.
      </div>
    );
  }

  const c = colorMap[lesson.color];
  const isCompleted = progress.completed.includes(lesson.id);
  const isHwDone = progress.homeworkDone.includes(lesson.id);
  const correctCount = useMemo(
    () => lesson.quiz.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0),
    [answers, lesson.quiz],
  );

  const handleSubmitQuiz = () => {
    setSubmitted(true);
    if (correctCount >= Math.ceil(lesson.quiz.length * 0.6)) {
      completeLesson(lesson.id, lesson.xp);
    }
  };

  const tabs = [
    { id: "rule" as const, label: "Qoida", Icon: BookOpen },
    { id: "vocab" as const, label: "Lug'at", Icon: Sparkles },
    { id: "quiz" as const, label: "Quiz", Icon: Brain },
    { id: "homework" as const, label: "Uy ishi", Icon: Home },
  ];

  return (
    <div className="relative min-h-screen pb-28">
      <BackgroundFX />
      <div className="relative z-10 mx-auto max-w-md px-4 pt-5 animate-fade-up space-y-5">
        {/* Top */}
        <div className="flex items-center justify-between">
          <button onClick={() => nav({ to: "/lessons" })} className={`h-10 w-10 grid place-items-center rounded-full glass ${c.border}`}>
            <ArrowLeft className={`h-5 w-5 ${c.text}`} />
          </button>
          <div className="text-center">
            <div className={`text-[10px] font-display tracking-widest ${c.text}`}>DARS · 0{lesson.number}</div>
            <div className={`font-script text-lg ${c.text}`}>{lesson.title}</div>
          </div>
          <div className="h-10 px-3 grid place-items-center rounded-full glass neon-border-orange">
            <div className="flex items-center gap-1"><Trophy className="h-3.5 w-3.5 neon-text-orange" /><span className="text-xs font-display neon-text-orange">+{lesson.xp}</span></div>
          </div>
        </div>

        {/* Hero card */}
        <div className={`glass-strong glass-reflection rounded-3xl p-5 ${c.border} relative overflow-hidden`}>
          <div aria-hidden className="absolute inset-0 circuit-lines opacity-20" />
          <div aria-hidden className="absolute -right-6 -top-6 h-28 w-28 rounded-full blur-2xl" style={{ background: `radial-gradient(circle, var(--neon-${lesson.color}), transparent 70%)` }} />
          <div className="relative flex items-center gap-3">
            <div className="text-5xl">{lesson.emoji}</div>
            <div className="flex-1">
              <div className={`font-script text-2xl ${c.text}`}>{lesson.title}</div>
              <div className="text-xs text-muted-foreground">{lesson.titleUz}</div>
              {isCompleted && <div className="mt-1 text-[10px] font-display tracking-widest neon-text-green">✓ TUGATILDI</div>}
            </div>
            <SpeakButton text={lesson.title} color={lesson.color} />
          </div>
        </div>

        {/* Tabs */}
        <div className="glass rounded-2xl p-1 grid grid-cols-4 gap-1">
          {tabs.map(({ id: tid, label, Icon }) => {
            const active = tab === tid;
            return (
              <button
                key={tid}
                onClick={() => setTab(tid)}
                className={`rounded-xl py-2 flex flex-col items-center gap-0.5 transition ${active ? `glass-strong ${c.border}` : ""}`}
              >
                <Icon className={`h-4 w-4 ${active ? c.text : "text-muted-foreground"}`} />
                <span className={`text-[10px] font-display tracking-wide ${active ? c.text : "text-muted-foreground"}`}>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab content */}
        {tab === "rule" && (
          <div className="space-y-4">
            <div className={`glass rounded-2xl p-4 ${c.border}`}>
              <div className="text-xs font-display tracking-widest text-muted-foreground mb-2">QOIDA</div>
              <p className="text-sm leading-relaxed">{lesson.rule}</p>
            </div>

            {lesson.letters && (
              <div className={`glass rounded-2xl p-4 ${c.border}`}>
                <div className="text-xs font-display tracking-widest text-muted-foreground mb-3">26 HARF</div>
                <div className="grid grid-cols-3 gap-2">
                  {lesson.letters.map((ltr) => {
                    const lc = ltr.type === "vowel" ? "pink" : "cyan";
                    const lcm = colorMap[lc];
                    return (
                      <div key={ltr.ch} className={`glass rounded-xl p-2 ${lcm.border} flex items-center gap-2`}>
                        <div className={`font-script text-xl ${lcm.text} w-7`}>{ltr.ch}</div>
                        <div className="flex-1">
                          <div className="text-[10px] text-muted-foreground leading-none">{ltr.type === "vowel" ? "unli" : "undosh"}</div>
                          <div className="text-xs">[{ltr.sound}]</div>
                        </div>
                        <SpeakButton text={ltr.ch} color={lc} size="sm" />
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className={`glass rounded-2xl p-4 ${c.border}`}>
              <div className="text-xs font-display tracking-widest text-muted-foreground mb-3">MISOLLAR</div>
              <div className="space-y-2">
                {lesson.examples.map((ex, i) => (
                  <div key={i} className="glass rounded-xl p-3 flex items-center gap-3">
                    <div className="flex-1">
                      <div className={`text-sm ${c.text}`}>{ex.en}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{ex.uz}</div>
                    </div>
                    <SpeakButton text={ex.en} color={lesson.color} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "vocab" && (
          <div className={`glass rounded-2xl p-4 ${c.border}`}>
            <div className="text-xs font-display tracking-widest text-muted-foreground mb-3">10 TA LUG'AT</div>
            <div className="space-y-2">
              {lesson.vocab.map((v) => (
                <div key={v.word} className="glass rounded-xl p-3 flex items-center gap-3">
                  <div className="flex-1">
                    <div className={`font-display text-base ${c.text}`}>{v.word}</div>
                    <div className="text-xs text-muted-foreground">{v.uz}</div>
                  </div>
                  <SpeakButton text={v.word} color={lesson.color} />
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "quiz" && (
          <div className="space-y-3">
            <div className={`glass rounded-2xl p-4 ${c.border}`}>
              <div className="flex items-center justify-between">
                <div className="text-xs font-display tracking-widest text-muted-foreground">MINI QUIZ</div>
                {submitted && (
                  <div className={`text-xs font-display ${correctCount >= 3 ? "neon-text-green" : "neon-text-pink"}`}>
                    {correctCount}/{lesson.quiz.length} to'g'ri
                  </div>
                )}
              </div>
            </div>
            {lesson.quiz.map((q, qi) => (
              <div key={qi} className={`glass rounded-2xl p-4 ${c.border}`}>
                <div className="text-sm mb-3"><span className={`font-display ${c.text}`}>{qi + 1}.</span> {q.q}</div>
                <div className="grid grid-cols-1 gap-2">
                  {q.options.map((opt, oi) => {
                    const chosen = answers[qi] === oi;
                    const isCorrect = oi === q.answer;
                    let state = "glass";
                    if (submitted) {
                      if (isCorrect) state = "neon-border-green";
                      else if (chosen) state = "neon-border-pink";
                    } else if (chosen) {
                      state = c.border;
                    }
                    return (
                      <button
                        key={oi}
                        disabled={submitted}
                        onClick={() => setAnswers((a) => ({ ...a, [qi]: oi }))}
                        className={`text-left rounded-xl px-3 py-2 text-sm glass flex items-center justify-between ${state} transition`}
                      >
                        <span>{opt}</span>
                        {submitted && isCorrect && <Check className="h-4 w-4 neon-text-green" />}
                        {submitted && chosen && !isCorrect && <X className="h-4 w-4 neon-text-pink" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
            {!submitted ? (
              <button
                onClick={handleSubmitQuiz}
                disabled={Object.keys(answers).length < lesson.quiz.length}
                className={`w-full rounded-2xl py-3 font-script text-lg glass ${c.border} ${c.text} disabled:opacity-50 active:scale-95 transition`}
              >
                Tekshirish
              </button>
            ) : (
              <div className={`glass-strong rounded-2xl p-4 text-center ${correctCount >= 3 ? "neon-border-green" : "neon-border-pink"}`}>
                {correctCount >= Math.ceil(lesson.quiz.length * 0.6) ? (
                  <div>
                    <div className="font-script text-2xl neon-text-green">🎉 Ajoyib!</div>
                    <div className="text-xs text-muted-foreground mt-1">+{lesson.xp} XP qo'shildi</div>
                  </div>
                ) : (
                  <div>
                    <div className="font-script text-xl neon-text-pink">Yana harakat qiling</div>
                    <button onClick={() => { setSubmitted(false); setAnswers({}); }} className="mt-2 text-xs underline">Qayta urinish</button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {tab === "homework" && (
          <div className="space-y-3">
            <div className={`glass-strong glass-reflection rounded-3xl p-4 ${c.border} relative overflow-hidden`}>
              <div aria-hidden className="absolute inset-0 circuit-lines opacity-20 rounded-3xl" />
              <div className="relative">
                <div className="flex items-center gap-2 mb-3">
                  <Clock className={`h-4 w-4 ${timeRemaining > 0 ? c.text : "neon-text-pink"}`} />
                  <div className={`text-sm font-display ${timeRemaining > 0 ? c.text : "neon-text-pink"}`}>
                    {formatTimeRemaining(timeRemaining)}
                  </div>
                </div>
                <div className="text-xs font-display tracking-widest text-muted-foreground mb-2">UY VAZIFASI · 24 SOAT</div>
                <p className="text-sm leading-relaxed mb-4">{lesson.homework}</p>
                {isHwDone ? (
                  <div className="text-xs font-display text-center neon-text-green">✓ TOPSHIRILDI</div>
                ) : timeRemaining === 0 ? (
                  <div className="text-xs font-display text-center neon-text-pink">⚠ VAQTI TUGADI</div>
                ) : (
                  <div className="space-y-2">
                    <textarea
                      value={hwText}
                      onChange={(e) => setHwText(e.target.value)}
                      placeholder="Javobingizni yozing..."
                      className="w-full bg-black/30 rounded-xl border border-[color:var(--border)] p-2 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none resize-none h-24"
                    />
                    <button
                      onClick={() => {
                        submitHomework(lesson.id);
                        setHwText("");
                      }}
                      className={`w-full rounded-xl py-2 text-xs font-display tracking-wide transition ${c.border} glass-strong active:scale-95`}
                    >
                      <span className={c.text}>TOPSHIRISH</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

      <FloatingAI />

      </div>
    </div>
  );
}
