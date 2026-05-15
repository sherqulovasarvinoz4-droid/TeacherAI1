import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { Gamepad2, Music, Mic, Play, PlayCircle, PauseCircle, MessageCircle, CheckCircle2 } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Zap, Brain, Flashlight, Volume2 } from "lucide-react";

export const Route = createFileRoute("/tanaffus")({
  head: () => ({ meta: [{ title: "Tanaffus — TeacherAI" }, { name: "description", content: "O'yinlar, musiqa va talaffuz mashqlari." }] }),
  component: TanaffusPage,
});

const wordPairs = [
  { english: "Light", translation: "Yorug'lik", options: ["Yorug'lik", "Qorong'ulik", "Ovqat", "O'yin"] },
  { english: "Listen", translation: "Eshitmoq", options: ["Ko'rmoq", "Eshitmoq", "Yurmoq", "Yozmoq"] },
  { english: "Happy", translation: "Baxtli", options: ["Charchagan", "Baxtli", "Keng", "Tez"] },
  { english: "Teacher", translation: "O'qituvchi", options: ["O'qituvchi", "O'quvchi", "Do'st", "Oila"] },
  { english: "City", translation: "Shahar", options: ["Shahar", "Qishloq", "Bog'", "Uy"] },
];

const quizQuestions = [
  {
    question: "Which word means 'saqlamoq' in English?",
    options: ["Keep", "Give", "Find", "Leave"],
    answer: "Keep",
  },
  {
    question: "Choose the correct translation for 'cevap'.",
    options: ["Answer", "Question", "Speak", "Write"],
    answer: "Answer",
  },
  {
    question: "What is the correct past form of 'go'?",
    options: ["Goed", "Went", "Goes", "Going"],
    answer: "Went",
  },
  {
    question: "Which phrase is a polite request?",
    options: ["Shut up", "Could you help me?", "Give me that", "I want it now"],
    answer: "Could you help me?",
  },
];

const songTracks = [
  {
    level: "Beginner",
    title: "Sunny Day",
    artist: "Neon Choir",
    audioSrc: "https://cdn.pixabay.com/download/audio/2023/03/09/audio_9b4ab41311.mp3?filename=morning-synthwave-11910.mp3",
    lyrics: [
      "Sun is glowing, we are learning.",
      "Listen closely, words keep turning.",
      "Say hello and smile today.",
      "Easy phrases help your way.",
    ],
  },
  {
    level: "Beginner",
    title: "Hello Friend",
    artist: "Cyber Voices",
    audioSrc: "https://cdn.pixabay.com/download/audio/2023/03/09/audio_1c48369b02.mp3?filename=dreamy-melody-11882.mp3",
    lyrics: [
      "Hello friend, how do you do?",
      "I am learning English with you.",
      "Repeat the sounds, say them clear.",
      "Practice helps your voice appear.",
    ],
  },
  {
    level: "Intermediate",
    title: "City Lights",
    artist: "Pulse English",
    audioSrc: "https://cdn.pixabay.com/download/audio/2022/09/22/audio_5c2b3f4041.mp3?filename=city-glow-11715.mp3",
    lyrics: [
      "Neon streets, I hear the sound.",
      "Every word moves all around.",
      "I speak slowly, I speak right.",
      "Pronunciation in the night.",
    ],
  },
];

const pronunciationPhrases = [
  "Practice makes perfect.",
  "Can you say that again?",
  "This sentence is easy to say.",
  "I love learning new English words.",
];

function TanaffusPage() {
  return (
    <AppShell>
      <div className="space-y-5 max-w-4xl mx-auto">
        <div className="text-xs font-display tracking-widest neon-text-cyan text-center">// DAM OLISH ZONASI</div>

        <div className="grid grid-cols-1 gap-4">
          <WordMatchGame />
          <QuizBattleGame />
        </div>

        <MusicSection />
        <PronunciationHelper />
        <MiniGamesSection />
              </div>
    </AppShell>
  );
}
function MiniGamesSection() {
  const games = [
    {
      id: "word-match",
      name: "Word Match",
      icon: Flashlight,
      color: "neon-text-green",
      borderColor: "neon-border-green",
      bgGlow: "rgba(56,255,186,0.1)",
      shadowGlow: "rgba(56,255,186,0.5)",
    },
    {
      id: "memory-game",
      name: "Memory Game",
      icon: Brain,
      color: "neon-text-cyan",
      borderColor: "neon-border-cyan",
      bgGlow: "rgba(34,211,238,0.1)",
      shadowGlow: "rgba(34,211,238,0.5)",
    },
    {
      id: "fast-quiz",
      name: "Fast Quiz",
      icon: Zap,
      color: "neon-text-pink",
      borderColor: "neon-border-pink",
      bgGlow: "rgba(255,107,161,0.1)",
      shadowGlow: "rgba(255,107,161,0.5)",
    },
    {
      id: "word-speed-speaking",
      name: "Word Speed Speaking",
      icon: Volume2,
      color: "neon-text-purple",
      borderColor: "neon-border-purple",
      bgGlow: "rgba(168,85,247,0.1)",
      shadowGlow: "rgba(168,85,247,0.5)",
    },
     ];

  return (
    <div className="mt-8 space-y-4">
      <div className="text-center">
        <div className="text-xs font-display tracking-widest neon-text-cyan">// O'yin KENGASHI</div>
        <div className="mt-2 text-sm text-muted-foreground">4 ta mini o'yinni sinab ko'ring</div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 md:grid-cols-2 max-w-2xl mx-auto">
        {games.map((game) => {
          const IconComponent = game.icon;
          return (
           <Link
  key={game.id}
  to={`/games/${game.id}` as any}
  className="group"
> O'yinni o'zini bossang ishlaydi
  <div
    className={`relative glass rounded-2xl p-4 ${game.borderColor} border transition-all duration-300 hover:scale-105 active:scale-95 overflow-hidden cursor-pointer h-full flex flex-col items-center justify-center text-center gap-3`}
    style={{
      background: `linear-gradient(135deg, ${game.bgGlow}, rgba(0,0,0,0.4))`,
    }}
  >
                
                <div className="relative z-10 flex flex-col items-center gap-3 w-full">
                  <IconComponent className={`h-8 w-8 ${game.color}`} />
                  <div>
                    <div className={`text-sm font-medium ${game.color}`}>
                      {game.name}
                    </div>
                  </div>
                  
                  <button
                    className={`mt-2 rounded-full glass px-3 py-1 text-xs font-medium ${game.borderColor} border transition hover:scale-110 active:scale-95`}
                    onClick={(e) => {
                      e.preventDefault();
                    }}
                  >
                    Play
                  </button>
                </div>
              </div>
            </Link>
             );
        })}
      </div>
    </div>
  );
}



function WordMatchGame() {
  const [index, setIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState("Choose the correct translation.");
  const [showGlow, setShowGlow] = useState(false);

  const current = wordPairs[index];
  const progress = `${score}/${index + 1}`;

  const handleSelect = (option: string) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(option);

    const isCorrect = option === current.translation;
    if (isCorrect) {
      setScore((prev) => prev + 1);
      setFeedback("To'g'ri! Ajoyib tanlov.");
      setShowGlow(true);
      window.setTimeout(() => setShowGlow(false), 600);
    } else {
      setFeedback(`Xato. To'g'ri javob: ${current.translation}`);
    }
  };

  const handleNext = () => {
    const nextIndex = index + 1;
    if (nextIndex >= wordPairs.length) {
      setIndex(0);
      setScore(0);
      setFeedback("Yangi raund! Tayyorlaning.");
    } else {
      setIndex(nextIndex);
      setFeedback("Keyingi so'zga o'ting.");
    }
    setSelectedAnswer(null);
  };

  return (
    <div className={`relative glass glass-reflection rounded-3xl p-5 neon-border-green transition ${showGlow ? "shadow-[0_0_30px_rgba(56,255,186,0.7)]" : ""}`}>
      <div className="absolute inset-0 rounded-3xl opacity-30" style={{ background: "radial-gradient(circle at 20% 20%, rgba(56,255,186,0.18), transparent 55%)" }} />
      <div className="relative space-y-4">
        <div className="flex items-center gap-3">
          <Gamepad2 className="h-7 w-7 neon-text-green" />
          <div>
            <div className="font-script text-2xl neon-text-green">O'yin</div>
            <div className="text-[11px] font-display tracking-widest text-muted-foreground">Word Match</div>
          </div>
        </div>

        <div className="rounded-3xl border border-[color:var(--border)] bg-black/25 p-4">
          <div className="text-sm font-display uppercase tracking-widest neon-text-cyan">Inglizcha so'z</div>
          <div className="mt-3 text-3xl font-script neon-text-green">{current.english}</div>
          <div className="mt-3 text-sm text-muted-foreground">Select the matching Uzbek translation.</div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {current.options.map((option) => {
            const isSelected = selectedAnswer === option;
            const isCorrect = option === current.translation;
            return (
              <button
                key={option}
                onClick={() => handleSelect(option)}
                className={`rounded-3xl border px-4 py-3 text-left font-medium transition ${isSelected ? (isCorrect ? "border-green-400 bg-green-500/10 neon-text-green" : "border-pink-500 bg-pink-500/10 neon-text-pink") : "border-[color:var(--border)] bg-white/5 text-foreground hover:bg-white/10"}`}
              >
                {option}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm text-muted-foreground">Score: {progress}</div>
          <button onClick={handleNext} className="rounded-full glass px-4 py-2 neon-border-green hover:scale-[1.02] active:scale-95 transition">
            {index + 1 >= wordPairs.length ? "Restart" : "Next"}
          </button>
        </div>

        <div className="rounded-3xl border border-[color:var(--border)] bg-black/20 p-3 text-sm text-muted-foreground">{feedback}</div>
      </div>
    </div>
  );
}

function QuizBattleGame() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState("Choose one answer and then continue.");

  const current = quizQuestions[currentIndex];
  const progressPercent = Math.round(((currentIndex + 1) / quizQuestions.length) * 100);

  const handleSelect = (option: string) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(option);

    const isCorrect = option === current.answer;
    if (isCorrect) {
      setScore((prev) => prev + 1);
      setFeedback("Correct! You earned a point.");
    } else {
      setFeedback(`Wrong answer. Correct: ${current.answer}`);
    }
  };

  const handleNext = () => {
    const nextIndex = currentIndex + 1;
    if (nextIndex >= quizQuestions.length) {
      setCurrentIndex(0);
      setSelectedAnswer(null);
      setFeedback("Quiz complete! Restart uchun Next tugmasini bosing.");
      setScore(0);
      return;
    }

    setCurrentIndex(nextIndex);
    setSelectedAnswer(null);
    setFeedback("Joriy savoldan keyin yangi savol.");
  };

  return (
    <div className="relative glass glass-reflection rounded-3xl p-5 neon-border-pink transition">
      <div className="absolute inset-0 rounded-3xl opacity-25" style={{ background: "radial-gradient(circle at 80% 10%, rgba(255,107,161,0.18), transparent 55%)" }} />
      <div className="relative space-y-4">
        <div className="flex items-center gap-3">
          <Gamepad2 className="h-7 w-7 neon-text-pink" />
          <div>
            <div className="font-script text-2xl neon-text-pink">O'yin</div>
            <div className="text-[11px] font-display tracking-widest text-muted-foreground">Quiz Battle</div>
          </div>
        </div>

        <div className="rounded-3xl border border-[color:var(--border)] bg-black/25 p-4 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="text-xs font-display uppercase tracking-widest neon-text-cyan">Progress</div>
            <div className="text-sm neon-text-pink">Score: {score}</div>
          </div>
          <div className="h-2 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-pink-500 to-fuchsia-500" style={{ width: `${progressPercent}%` }} />
          </div>
          <div className="text-sm text-muted-foreground">{currentIndex + 1} of {quizQuestions.length}</div>
        </div>

        <div className="rounded-3xl border border-[color:var(--border)] bg-black/20 p-4">
          <div className="text-sm font-display uppercase tracking-widest neon-text-cyan">Question</div>
          <div className="mt-3 text-lg font-medium neon-text-foreground">{current.question}</div>
        </div>

        <div className="grid gap-3">
          {current.options.map((option) => {
            const isSelected = selectedAnswer === option;
            const correct = option === current.answer;
            return (
              <button
                key={option}
                onClick={() => handleSelect(option)}
                className={`rounded-3xl border px-4 py-3 text-left transition ${isSelected ? (correct ? "border-green-400 bg-green-500/10 neon-text-green" : "border-pink-500 bg-pink-500/10 neon-text-pink") : "border-[color:var(--border)] bg-white/5 text-foreground hover:bg-white/10"}`}
              >
                {option}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm text-muted-foreground">{feedback}</div>
          <button
            onClick={handleNext}
            disabled={selectedAnswer === null}
            className="rounded-full glass px-4 py-2 neon-border-pink disabled:opacity-40 hover:scale-[1.02] active:scale-95 transition"
          >
            Next Question
          </button>
        </div>
      </div>
    </div>
  );
}

function MusicSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const activeTrack = songTracks[activeIndex];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio
        .play()
        .catch(() => {
          setIsPlaying(false);
        });
    } else {
      audio.pause();
    }
  }, [isPlaying, activeIndex]);

  const selectTrack = (index: number) => {
    setActiveIndex(index);
    setIsPlaying(true);
  };

  return (
    <div className="relative glass-strong glass-reflection rounded-3xl p-5 neon-border-purple overflow-hidden">
      <div aria-hidden className="absolute -inset-10 opacity-30" style={{ background: "radial-gradient(circle at 70% 30%, var(--neon-purple), transparent 60%)" }} />
      <div className="relative space-y-5">
        <div className="flex items-center gap-3">
          <Music className="h-6 w-6 neon-text-purple animate-neon-pulse" />
          <div>
            <div className="font-script text-2xl neon-text-purple">Musiqa tinglaymiz</div>
            <div className="text-xs text-muted-foreground">Lyrics + talaffuz mashqi</div>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-3xl border border-[color:var(--border)] bg-black/20 p-5 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-display uppercase tracking-widest neon-text-cyan">{activeTrack.level} Track</div>
                <div className="mt-2 text-2xl font-script neon-text-foreground">{activeTrack.title}</div>
                <div className="text-sm text-muted-foreground">{activeTrack.artist}</div>
              </div>
              <button
                onClick={() => setIsPlaying((prev) => !prev)}
                className="flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm font-medium neon-border-purple text-foreground hover:bg-white/10 transition"
              >
                {isPlaying ? <PauseCircle className="h-4 w-4 neon-text-purple" /> : <PlayCircle className="h-4 w-4 neon-text-purple" />}
                {isPlaying ? "Pause" : "Play"}
              </button>
            </div>

            <audio ref={audioRef} src={activeTrack.audioSrc} onEnded={() => setIsPlaying(false)} preload="metadata" />

            <div className="rounded-3xl border border-[color:var(--border)] bg-black/10 p-4 space-y-3">
              <div className="text-xs font-display uppercase tracking-widest neon-text-cyan">Lyrics</div>
              <div className="space-y-2 text-sm text-muted-foreground">
                {activeTrack.lyrics.map((line) => (
                  <p key={line}>&ldquo;{line}&rdquo;</p>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {songTracks.map((track, index) => (
              <button
                key={track.title}
                onClick={() => selectTrack(index)}
                className={`w-full rounded-3xl border px-4 py-4 text-left transition ${index === activeIndex ? "border-purple-400 bg-purple-500/10 neon-text-purple" : "border-[color:var(--border)] bg-white/5 text-foreground hover:bg-white/10"}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="text-sm font-medium">{track.title}</div>
                  <span className="text-[11px] uppercase tracking-widest text-muted-foreground">{track.level}</span>
                </div>
                <div className="mt-2 text-xs text-muted-foreground">{track.artist}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PronunciationHelper() {
  const [recordingIndex, setRecordingIndex] = useState<number | null>(null);
  const [transcript, setTranscript] = useState("");
  const [feedback, setFeedback] = useState("Tap the mic and speak the sentence to get instant pronunciation feedback.");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [recognitionSupported, setRecognitionSupported] = useState(false);
  const recognitionRef = useRef<any>(null);

  const currentPhrase = pronunciationPhrases[phraseIndex];

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    setRecognitionSupported(!!SpeechRecognition);

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
        recognitionRef.current = null;
      }
    };
  }, []);

  const calculateFeedback = (spoken: string) => {
    const normalizedExpected = currentPhrase.toLowerCase().replace(/[^a-z ]/g, "");
    const normalizedSpoken = spoken.toLowerCase().replace(/[^a-z ]/g, "");
    const expectedWords = normalizedExpected.split(" ").filter(Boolean);
    const spokenWords = normalizedSpoken.split(" ").filter(Boolean);
    const matched = expectedWords.filter((word) => spokenWords.includes(word)).length;
    const ratio = expectedWords.length ? matched / expectedWords.length : 0;

    if (!spokenWords.length) {
      return "Speech not detected yet. Speak clearly into the mic.";
    }
    if (ratio > 0.8) {
      return "Ajoyib! Talaffuzingiz tushunarli va aniq.";
    }
    if (ratio > 0.5) {
      return "Yaxshi ish, lekin ba'zi so'zlar aniqlikni talab qiladi.";
    }
    return "Biroz sekinroq ayting va so'zlarni aniqlik bilan talaffuz qiling.";
  };

  const stopRecognition = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
    setRecordingIndex(null);
  };

  const startRecognition = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    if (recognitionRef.current) {
      recognitionRef.current.abort();
      recognitionRef.current = null;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.continuous = true;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event: any) => {
      let latest = "";
      for (let i = 0; i < event.results.length; i += 1) {
        latest += event.results[i][0]?.transcript ?? "";
      }
      setTranscript(latest);
      setFeedback(calculateFeedback(latest));
    };

    recognition.onerror = () => {
      stopRecognition();
    };

    recognition.onend = () => {
      stopRecognition();
    };

    recognitionRef.current = recognition;
    recognition.start();
    setRecordingIndex(0);
    setFeedback("Recording... Say the phrase now.");
  };

  const handleMicClick = () => {
    if (!recognitionSupported) return;
    if (recordingIndex !== null) {
      stopRecognition();
      return;
    }
    startRecognition();
  };

  const handlePhraseChange = (direction: -1 | 1) => {
    setPhraseIndex((prev) => {
      const next = prev + direction;
      if (next < 0) return pronunciationPhrases.length - 1;
      if (next >= pronunciationPhrases.length) return 0;
      return next;
    });
    setTranscript("");
    setFeedback("Tap the mic and speak the new sentence.");
  };

  return (
    <div className="glass rounded-2xl p-5 neon-border-green">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-4">
        <div>
          <div className="font-script text-lg neon-text-green">AI Talaffuz yordamchisi</div>
          <div className="text-[10px] font-display tracking-widest text-muted-foreground">LIVE</div>
        </div>
        <button
          onClick={handleMicClick}
          disabled={!recognitionSupported}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${recognitionSupported ? "glass neon-border-green hover:scale-[1.02] active:scale-95" : "opacity-50 cursor-not-allowed"}`}
        >
          <Mic className={`h-5 w-5 ${recordingIndex !== null ? "neon-text-green" : "neon-text-cyan"}`} />
          {recordingIndex !== null ? "Recording" : "Start Mic"}
        </button>
      </div>

      <div className="rounded-3xl border border-[color:var(--border)] bg-black/15 p-4 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-xs font-display uppercase tracking-widest neon-text-cyan">Say this phrase</div>
            <div className="mt-2 text-lg font-medium neon-text-green">{currentPhrase}</div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => handlePhraseChange(-1)} className="rounded-full glass px-3 py-2 text-xs neon-border-green hover:scale-[1.02] active:scale-95 transition">Prev</button>
            <button onClick={() => handlePhraseChange(1)} className="rounded-full glass px-3 py-2 text-xs neon-border-green hover:scale-[1.02] active:scale-95 transition">Next</button>
          </div>
        </div>

        <div className="rounded-3xl border border-[color:var(--border)] bg-black/10 p-4">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest neon-text-cyan">
            <MessageCircle className="h-4 w-4 neon-text-cyan" /> Recognized Text
          </div>
          <p className="mt-3 text-sm text-muted-foreground min-h-[3rem]">{transcript || "Nothing heard yet."}</p>
        </div>

        <div className="rounded-3xl border border-[color:var(--border)] bg-black/10 p-4">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest neon-text-cyan">
            <CheckCircle2 className="h-4 w-4 neon-text-green" /> AI Feedback
          </div>
          <p className="mt-3 text-sm text-muted-foreground min-h-[3rem]">{feedback}</p>
        </div>

        {!recognitionSupported ? (
          <div className="rounded-3xl border border-pink-500/30 bg-pink-500/10 p-4 text-sm text-pink-200">
            Speech recognition is not supported in this browser. Please use a browser that supports microphone input.
          </div>
        ) : null}
      </div>
    </div>
  );
}
