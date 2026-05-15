import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useRef, type ComponentType } from "react";
import { AppShell } from "@/components/AppShell";
import { PenLine, BookOpen, Mic, Headphones, BookA } from "lucide-react";

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export const Route = createFileRoute("/skills")({
  head: () => ({ meta: [{ title: "Ko'nikmalar — TeacherAI" }, { name: "description", content: "Writing, Reading, Speaking, Listening va Vocabulary." }] }),
  component: SkillsPage,
});

const skills = [
  { name: "Writing", color: "purple", Icon: PenLine },
  { name: "Reading", color: "pink", Icon: BookOpen },
  { name: "Speaking", color: "green", Icon: Mic },
  { name: "Listening", color: "blue", Icon: Headphones },
] as const;

const writingQuestions = [
  "Describe your favorite meal and explain why you like it.",
  "Write about a memorable trip you took with friends or family.",
  "Explain your daily routine in the morning in detail.",
  "Describe your favorite hobby and how it makes you feel.",
  "Tell a short story about a time when you helped someone.",
  "Write about a place in your city that you recommend to visitors.",
  "Describe your ideal weekend from Friday evening to Sunday night.",
  "Write about a goal you have for this year and how you will achieve it.",
  "Describe your favorite book or movie and why it is special to you.",
  "Explain what makes a good friend and give examples.",
  "Write about a childhood memory that still makes you smile.",
  "Describe your dream job and why you want it.",
  "Write about how you celebrate your favorite holiday.",
  "Explain a problem you solved recently and what you learned.",
  "Describe your school or workplace and the people there.",
  "Write about the last time you tried something new.",
  "Explain why learning English is important to you.",
  "Describe your favorite season and what activities you enjoy then.",
  "Write a short letter inviting a friend to visit your town.",
  "Describe your morning or evening routine during a special event.",
] as const;

const speakingQuestions = [
  "Introduce yourself and say what you like to do after school.",
  "Describe your favorite holiday and why it is special.",
  "Explain how you prepare for a test or exam.",
  "Talk about a book you enjoyed reading recently.",
  "Describe your ideal weekend with family or friends.",
  "Explain your favorite sport or physical activity.",
  "Talk about a place you want to visit in the future.",
  "Describe a meal you cooked or want to cook.",
  "Explain why learning English is helpful for you.",
  "Talk about a hobby you would like to try.",
  "Describe your morning routine on a school day.",
  "Explain how you celebrate your favorite festival.",
  "Talk about a time you helped someone.",
  "Describe your favorite movie or TV show.",
  "Explain what makes a good friend.",
  "Talk about your favorite subject at school.",
  "Describe a challenge you faced and how you solved it.",
  "Explain the rules of a game you like to play.",
  "Talk about a dream you have for the future.",
  "Describe your hometown and what people can do there.",
] as const;

const readingExercises = [
  {
    story: "Anna woke up early to prepare breakfast for her family. She gently opened the kitchen door and saw sunlight pouring through the window. The smell of coffee and fresh bread made her smile.",
    question: "Why was Anna smiling?",
    options: ["She liked the sunlight.", "She saw her family sleeping.", "She enjoyed the smell of coffee and bread.", "She prepared lunch."],
    answer: 2,
  },
  {
    story: "The city park was full of children playing with colorful kites. A gentle breeze lifted the kites higher, and the sound of laughter filled the air. Parents sat on benches, watching happily.",
    question: "What helped the kites rise?",
    options: ["The city park.", "A gentle breeze.", "The benches.", "The sound of laughter."],
    answer: 1,
  },
  {
    story: "Mark walked to the bookstore after school. He wanted to buy a new adventure book. The shelves were stacked with bright covers and interesting titles.",
    question: "Where did Mark go after school?",
    options: ["To the library.", "To the bookstore.", "To the park.", "To the cinema."],
    answer: 1,
  },
  {
    story: "Sara loves to paint landscapes. She uses blue and green colors to show the river and trees. Her paintings always look calm and bright.",
    question: "What does Sara like to paint?",
    options: ["Portraits.", "Landscapes.", "Animals.", "Cars."],
    answer: 1,
  },
  {
    story: "Tom practices soccer every afternoon. He kicks the ball and runs quickly across the field. His coach says he has improved a lot.",
    question: "How often does Tom practice soccer?",
    options: ["Every morning.", "Every afternoon.", "Every night.", "Once a week."],
    answer: 1,
  },
  {
    story: "The teacher asked the students to write a letter. Anna carefully chose words and checked her spelling before handing in the paper.",
    question: "What did Anna do before handing in her paper?",
    options: ["She erased everything.", "She checked her spelling.", "She wrote her name again.", "She ran outside."],
    answer: 1,
  },
  {
    story: "A small bird landed on the windowsill and sang a lovely song. The children listened quietly and smiled.",
    question: "What did the children do?",
    options: ["They sang along.", "They listened quietly.", "They opened the window.", "They ran outside."],
    answer: 1,
  },
  {
    story: "The weather was warm and sunny. People walked slowly in the market and bought fresh fruit for dinner.",
    question: "Why did people buy fresh fruit?",
    options: ["For breakfast.", "For dinner.", "For a party.", "For working."],
    answer: 1,
  },
  {
    story: "Jason found a lost puppy by the road. He took it home, fed it, and made a comfortable bed. The puppy wagged its tail happily.",
    question: "What did Jason do for the puppy?",
    options: ["He took it to the vet.", "He fed it and made a bed.", "He put it back on the road.", "He ignored it."],
    answer: 1,
  },
  {
    story: "Maya practiced the piano every evening. Her notes became smoother, and her mother clapped after each song.",
    question: "When did Maya practice the piano?",
    options: ["Every morning.", "Every evening.", "Every weekend.", "Every hour."],
    answer: 1,
  },
  {
    story: "A group of friends prepared a picnic near the lake. They brought sandwiches, fruits, and a blanket to sit on.",
    question: "Where did the friends have the picnic?",
    options: ["At the park.", "At the lake.", "At school.", "At the cinema."],
    answer: 1,
  },
  {
    story: "The museum had many old paintings. Visitors read the descriptions and learned about the artists.",
    question: "What did visitors do?",
    options: ["They painted new pictures.", "They read the descriptions.", "They wrote stories.", "They bought souvenirs."],
    answer: 1,
  },
  {
    story: "Emma liked to help her grandmother in the garden. She watered the flowers and picked ripe tomatoes.",
    question: "What did Emma pick?",
    options: ["Apples.", "Ripe tomatoes.", "Bananas.", "Chairs."],
    answer: 1,
  },
  {
    story: "The train arrived at the station on time. Passengers carried their bags and found their seats.",
    question: "What did passengers do?",
    options: ["They cooked food.", "They found their seats.", "They played games.", "They painted."],
    answer: 1,
  },
  {
    story: "A boy shared his umbrella with a friend during the rain. Both of them stayed dry and happy.",
    question: "Why were they happy?",
    options: ["Because they shared the umbrella.", "Because it was sunny.", "Because they were running.", "Because they ate."],
    answer: 0,
  },
  {
    story: "The bakery offered fresh bread every morning. Customers arrived early to buy warm rolls.",
    question: "When did customers arrive?",
    options: ["Late at night.", "Early in the morning.", "In the afternoon.", "After dinner."],
    answer: 1,
  },
  {
    story: "The children drew a big rainbow on the classroom wall with chalk. Their teacher praised their colorful work.",
    question: "What did the teacher do?",
    options: ["She punished them.", "She praised their work.", "She erased the drawing.", "She left the room."],
    answer: 1,
  },
  {
    story: "Lily packed her bag and wrote her shopping list carefully. She did not want to forget anything important.",
    question: "What did Lily write?",
    options: ["A homework essay.", "A shopping list.", "A letter.", "A recipe."],
    answer: 1,
  },
  {
    story: "The river flowed gently past the village. People sat by the bank and watched the boats moving slowly.",
    question: "What were people watching?",
    options: ["Cars.", "Boats.", "Buses.", "Planes."],
    answer: 1,
  },
  {
    story: "A young chef cooked a spicy soup for her family. The smell of herbs filled the kitchen.",
    question: "What did the chef cook?",
    options: ["Salad.", "Spicy soup.", "Cake.", "Sandwiches."],
    answer: 1,
  },
] as const;

const listeningExercises: ListeningExercise[] = [
  {
    title: "Morning Bus Ride",
    audioText: "Good morning. I need a ticket to the city center, please. I have exact change. Thank you.",
    question: "Where does the speaker want to go?",
    options: ["The airport", "The city center", "The train station", "The museum"],
    answer: 1,
  },
  {
    title: "School Lunch Plan",
    audioText: "At lunchtime, I usually eat a sandwich and an apple. Today my friend wants to try the new cafeteria salad.",
    question: "What does the speaker usually eat for lunch?",
    options: ["A sandwich and an apple", "Pizza and soda", "Pasta and salad", "Soup and bread"],
    answer: 0,
  },
  {
    title: "Travel Directions",
    audioText: "Go straight for two blocks, then turn left at the bakery. The museum is next to the blue building.",
    question: "What should the listener do after two blocks?",
    options: ["Turn right", "Turn left", "Stop at the bakery", "Cross the street"],
    answer: 1,
  },
  {
    title: "Phone Call",
    audioText: "Hello, this is John. I'm calling to check if the meeting is still at three o'clock this afternoon.",
    question: "Why is John calling?",
    options: ["To cancel a meeting", "To confirm the meeting time", "To ask for directions", "To order food"],
    answer: 1,
  },
  {
    title: "Weather Report",
    audioText: "Tomorrow will be sunny with a light breeze. Temperatures will be around twenty degrees, so a jacket is optional.",
    question: "What is the weather forecast for tomorrow?",
    options: ["Rainy and cold", "Sunny with a breeze", "Snowy and windy", "Foggy and hot"],
    answer: 1,
  },
  {
    title: "Shopping for Shoes",
    audioText: "Do you have the blue trainers in size seven? I would like to try them on before I buy them.",
    question: "What is the customer looking for?",
    options: ["A red jacket", "Size seven trainers", "A new bag", "A hat"],
    answer: 1,
  },
  {
    title: "Ordering Food",
    audioText: "I'll have the chicken sandwich with fries and a glass of water, please. Can I also get the dessert menu?",
    question: "What does the speaker want to drink?",
    options: ["Tea", "Soda", "Water", "Juice"],
    answer: 2,
  },
  {
    title: "Podcast Interview",
    audioText: "Today we are speaking with Sara about her new art project. She paints city scenes in bright colors.",
    question: "What does Sara paint?",
    options: ["Animals", "City scenes", "Portraits", "Landscapes"],
    answer: 1,
  },
  {
    title: "Train Conversation",
    audioText: "Excuse me, is this seat free? My train arrives in thirty minutes and I'm going to visit my cousin in town.",
    question: "Why is the speaker traveling?",
    options: ["For a meeting", "To visit a cousin", "To go shopping", "To see a movie"],
    answer: 1,
  },
  {
    title: "Hobby Talk",
    audioText: "I like to paint on Saturdays and I also go jogging in the park with my brother.",
    question: "Which hobby does the speaker mention?",
    options: ["Swimming", "Painting", "Cooking", "Singing"],
    answer: 1,
  },
  {
    title: "Hotel Check-in",
    audioText: "Hi, I have a reservation for tonight under the name Lewis. Could I get a room with a quiet view?",
    question: "What kind of room does the guest ask for?",
    options: ["A noisy room", "A quiet room", "A room with breakfast", "A room with a balcony"],
    answer: 1,
  },
  {
    title: "Emergency Call",
    audioText: "There is a small fire in the kitchen. Please send help quickly and do not open the door.",
    question: "What is the emergency?",
    options: ["A broken window", "A fire", "A water leak", "A lost child"],
    answer: 1,
  },
  {
    title: "Weekend Plans",
    audioText: "On Sunday, my family will visit the museum and then have lunch at a cafe near the river.",
    question: "Where will the family eat lunch?",
    options: ["At home", "At a cafe", "At the museum", "At the park"],
    answer: 1,
  },
  {
    title: "Bookstore Request",
    audioText: "I'm looking for a beginner English book. Do you have something with audio and exercises?",
    question: "What kind of book does the customer want?",
    options: ["A travel guide", "A recipe book", "A beginner English book", "A history book"],
    answer: 2,
  },
  {
    title: "Gym Membership",
    audioText: "The gym is open from six in the morning until ten at night. You can sign up for a monthly plan today.",
    question: "How long is the gym open each day?",
    options: ["Fourteen hours", "Ten hours", "Eight hours", "Twelve hours"],
    answer: 0,
  },
  {
    title: "Airport Announcement",
    audioText: "Flight 452 to London is boarding at gate five. Passengers should have passports ready.",
    question: "Where is flight 452 going?",
    options: ["Paris", "London", "New York", "Rome"],
    answer: 1,
  },
  {
    title: "Clinic Appointment",
    audioText: "Your appointment is at two thirty. Please arrive ten minutes early and bring your health card.",
    question: "What should the listener bring?",
    options: ["A passport", "A health card", "A photo", "A book"],
    answer: 1,
  },
  {
    title: "Park Meeting",
    audioText: "Let's meet by the big oak tree near the playground at four o'clock.",
    question: "Where will they meet?",
    options: ["By the big oak tree", "At the bus stop", "At the library", "At the cafe"],
    answer: 0,
  },
  {
    title: "Road Trip",
    audioText: "During our trip we will stop at a small village, eat lunch, and take photos of the river.",
    question: "What will they do in the village?",
    options: ["Go shopping", "Eat lunch", "Watch a movie", "Visit a museum"],
    answer: 1,
  },
  {
    title: "Phone Message",
    audioText: "Hi, this is Anna. Call me back when you have a moment. I need to discuss the exam schedule.",
    question: "What does Anna want to discuss?",
    options: ["A party plan", "The exam schedule", "A travel ticket", "The weather"],
    answer: 1,
  },
];

type WritingResult = {
  score: number;
  correctedAnswer: string;
  feedback: string;
};

type ReadingResult = {
  correct: boolean;
  score: number;
  explanation: string;
};

type ListeningExercise = {
  title: string;
  audioText: string;
  question: string;
  options: [string, string, string, string];
  answer: number;
};

type SkillProps = { name: string; color: string; Icon: ComponentType<{ className?: string }>; onClick?: () => void };

function SkillsPage() {
  const [activeView, setActiveView] = useState<
  "menu" | "writing" | "reading" | "speaking" | "listening" | "vocabulary"
>("menu");

  return (
    <AppShell>
      {activeView === "menu" ? (
        <div className="space-y-5">
          <div className="text-xs font-display tracking-widest neon-text-cyan text-center">// KO'NIKMALARNI RIVOJLANTIRISH</div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {skills.slice(0, 2).map(({ name, color, Icon }) => (
              <SkillCard
                key={name}
                name={name}
                color={color}
                Icon={Icon}
                onClick={name === "Writing" ? () => setActiveView("writing") : name === "Reading" ? () => setActiveView("reading") : undefined}
              />
            ))}
          </div>

          <div className="relative flex items-center justify-center my-2">
            <div className="absolute inset-x-6 h-px" style={{ background: "linear-gradient(90deg, transparent, var(--neon-pink), transparent)" }} />
            <button
  onClick={() => setActiveView("vocabulary")}
  className="relative px-8 py-3 rounded-full glass neon-border-pink animate-neon-pulse flex items-center gap-2 active:scale-95 transition"
>
              <BookA className="h-5 w-5 neon-text-pink" />
              <span className="font-script text-2xl neon-text-pink">Vocabulary</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {skills.slice(2).map(({ name, color, Icon }) => (
              <SkillCard
                key={name}
                name={name}
                color={color}
                Icon={Icon}
                onClick={
  name === "Writing"
    ? () => setActiveView("writing")
    : name === "Reading"
    ? () => setActiveView("reading")
    : name === "Speaking"
    ? () => setActiveView("speaking")
    : name === "Listening"
    ? () => setActiveView("listening")
    : undefined
}
              />
            ))}
          </div>

          <div className="glass rounded-2xl p-4 neon-border-cyan">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <div className="text-xs font-display tracking-widest neon-text-cyan">UMUMIY DARAJA</div>
                <div className="font-script text-2xl text-foreground">Intermediate</div>
              </div>
              <div className="font-display text-3xl neon-text-green">B1</div>
            </div>
            <div className="mt-3 h-2 rounded-full bg-secondary overflow-hidden">
              <div className="h-full rounded-full" style={{ width: "62%", background: "linear-gradient(90deg, var(--neon-cyan), var(--neon-purple), var(--neon-pink))", boxShadow: "0 0 12px var(--neon-purple)" }} />
            </div>
          </div>
        </div>
      ) : activeView === "writing" ? (
  <WritingPracticePage onBack={() => setActiveView("menu")} />
) : activeView === "speaking" ? (
  <SpeakingPracticePage onBack={() => setActiveView("menu")} />
) : activeView === "listening" ? (
  <ListeningPracticePage onBack={() => setActiveView("menu")} />
) : activeView === "reading" ? (
  <ReadingPracticePage onBack={() => setActiveView("menu")} />
) : (
  <VocabularyPracticePage onBack={() => setActiveView("menu")} />
)}
    </AppShell>
  );
}

function WritingPracticePage({ onBack }: { onBack: () => void }) {
  const [answers, setAnswers] = useState<string[]>(() => Array(writingQuestions.length).fill(""));
  const [files, setFiles] = useState<(File | null)[]>(() => Array(writingQuestions.length).fill(null));
  const [results, setResults] = useState<Array<WritingResult | null>>(() => Array(writingQuestions.length).fill(null));
  const [loadingIndex, setLoadingIndex] = useState<number | null>(null);
  const [error, setError] = useState<string>("");

  const handleAnswerChange = (index: number, value: string) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  const handleFileChange = (index: number, file: File | null) => {
    setFiles((prev) => {
      const next = [...prev];
      next[index] = file;
      return next;
    });
  };

  const handleCheck = async (index: number) => {
    setError("");
    setLoadingIndex(index);

    try {
      const question = writingQuestions[index];
      const answer = answers[index].trim();
      if (!answer) {
        setError("Iltimos, javob yozing.");
        setLoadingIndex(null);
        return;
      }

      const file = files[index];
      const imageNote = file ? `The student attached an image named ${file.name}. Use it only to acknowledge context if relevant.` : "";
      const prompt = `You are a skilled English teacher. Check the student's answer for grammar, spelling, vocabulary, and sentence structure. Provide ONLY valid JSON with keys: score, correctedAnswer, feedback. score must be an integer from 0 to 10. correctedAnswer must be the corrected response, and feedback must be a short explanation of changes and improvement tips. Question: ${question}. Student answer: ${answer}. ${imageNote}`;

      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const result = await response.json();
      const text = typeof result?.text === "string" ? result.text : JSON.stringify(result);
      const parsed = JSON.parse(text.replace(/^[^{]*({[\s\S]*})[^}]*$/m, "$1"));

      if (typeof parsed.score !== "number" || typeof parsed.correctedAnswer !== "string" || typeof parsed.feedback !== "string") {
        throw new Error("No valid writing result returned.");
      }

      setResults((prev) => {
        const next = [...prev];
        next[index] = {
          score: Math.min(10, Math.max(0, Math.round(parsed.score))),
          correctedAnswer: parsed.correctedAnswer,
          feedback: parsed.feedback,
        };
        return next;
      });
    } catch (err) {
      setError("AI tekshiruvi muvaffaqiyatsiz bo'ldi. Iltimos, qayta urinib ko'ring.");
    } finally {
      setLoadingIndex(null);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <button onClick={onBack} className="rounded-full glass px-4 py-2 neon-border-cyan text-sm text-foreground hover:scale-[1.02] active:scale-95 transition">
          ← Ortga
        </button>
        <div className="space-y-2 text-center flex-1">
          <div className="text-xs font-display tracking-widest neon-text-purple">WRITING PRACTICE</div>
          <div className="font-script text-3xl neon-text-purple">20 English Writing Tasks</div>
          <div className="text-sm text-muted-foreground">Har bir savol uchun matn kiriting, rasm yuklang va AI bilan tekshiring.</div>
        </div>
      </div>

      {error ? <div className="glass rounded-2xl p-4 neon-border-pink text-sm text-pink-300">⚠ {error}</div> : null}

      {writingQuestions.map((question, index) => {
        const result = results[index];
        return (
          <div key={question} className="glass glass-reflection rounded-3xl p-5 neon-border-purple">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-2">
                <div className="text-xs font-display tracking-widest neon-text-purple">QUESTION {index + 1}</div>
                <div className="text-sm leading-relaxed text-foreground">{question}</div>
              </div>
              <div className="rounded-full border border-[color:var(--border)] px-4 py-2 text-sm font-display neon-text-cyan">Score: {result ? `${result.score}/10` : "--/10"}</div>
            </div>

            <textarea
              value={answers[index]}
              onChange={(event) => handleAnswerChange(index, event.target.value)}
              placeholder="Your answer..."
              className="mt-4 w-full min-h-[120px] rounded-3xl border border-[color:var(--border)] bg-black/30 p-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none resize-none"
            />

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <label className="inline-flex items-center gap-2 rounded-full border border-[color:var(--border)] px-4 py-2 text-sm text-foreground hover:border-neon-purple transition cursor-pointer glass">
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(event) => handleFileChange(index, event.target.files?.[0] ?? null)}
                />
                <span>{files[index]?.name ?? "Upload image"}</span>
              </label>
              <button
                onClick={() => handleCheck(index)}
                disabled={!answers[index].trim() || loadingIndex === index}
                className="rounded-full bg-gradient-to-r from-neon-purple to-neon-cyan px-5 py-3 text-sm font-semibold text-black transition hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loadingIndex === index ? "Checking..." : "AI Check"}
              </button>
            </div>

            {result ? (
              <div className="mt-4 space-y-4 rounded-3xl border border-[color:var(--border)] bg-black/25 p-4">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="text-xs font-display tracking-widest neon-text-cyan">Corrected Answer</div>
                    <p className="mt-2 text-sm leading-relaxed text-foreground">{result.correctedAnswer}</p>
                  </div>
                </div>
                <div>
                  <div className="text-xs font-display tracking-widest neon-text-cyan">Feedback</div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{result.feedback}</p>
                </div>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

function ReadingPracticePage({ onBack }: { onBack: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number | null>(null);
  const [results, setResults] = useState<Array<ReadingResult | null>>(() => Array(readingExercises.length).fill(null));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const [xp, setXp] = useState(0);
  const [completed, setCompleted] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentExercise = readingExercises[currentIndex];
  const progress = Math.round(((currentIndex + (results[currentIndex] ? 1 : 0)) / readingExercises.length) * 100);
  const totalScore = results.reduce((sum, item) => sum + (item?.score ?? 0), 0);

  const handleSelect = (index: number) => {
    if (loading) return;
    setSelectedAnswers(index);
  };

  const handleCheck = async () => {
    setError("");
    if (selectedAnswers === null) {
      setError("Iltimos, javob tanlang.");
      return;
    }

    setLoading(true);
    try {
      const prompt = `You are an English teacher. A student read the paragraph: "${currentExercise.story}". The question is: "${currentExercise.question}". The possible answers are: ${currentExercise.options.map((option, i) => `${i + 1}: ${option}`).join(", ")}. The student selected option ${selectedAnswers + 1}: "${currentExercise.options[selectedAnswers]}". Return ONLY valid JSON with keys: correct (boolean), score (integer 0-10), explanation (short sentence). If the student's answer is correct, score should be 10, otherwise 0 or a low score. Also mention the correct answer if the student is wrong.`;

      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const result = await response.json();
      const text = typeof result?.text === "string" ? result.text : JSON.stringify(result);
      const parsed = JSON.parse(text.replace(/^[^{]*({[\s\S]*})[^}]*$/m, "$1"));

      if (typeof parsed.correct !== "boolean" || typeof parsed.score !== "number" || typeof parsed.explanation !== "string") {
        throw new Error("Invalid reading AI response.");
      }

      const isCorrect = parsed.correct;
      const score = Math.min(10, Math.max(0, Math.round(parsed.score)));
      const earnedXp = isCorrect ? 5 : 0;

      setResults((prev) => {
        const next = [...prev];
        next[currentIndex] = { correct: isCorrect, score, explanation: parsed.explanation };
        return next;
      });
      setXp((prev) => prev + earnedXp);
      setCompleted((prev) => prev + 1);
    } catch {
      setError("AI tekshiruvi muvaffaqiyatsiz bo'ldi. Iltimos, qayta urinib ko'ring.");
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    setError("");
    setSelectedAnswers(null);
    if (currentIndex + 1 >= readingExercises.length) {
      setFinished(true);
      return;
    }
    setCurrentIndex((prev) => prev + 1);
  };

  if (finished) {
    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <button onClick={onBack} className="rounded-full glass px-4 py-2 neon-border-cyan text-sm text-foreground hover:scale-[1.02] active:scale-95 transition">
            ← Ortga
          </button>
          <div className="space-y-2 text-center flex-1">
            <div className="text-xs font-display tracking-widest neon-text-pink">READING RESULTS</div>
            <div className="font-script text-3xl neon-text-pink">Sizning yakuniy natijangiz</div>
          </div>
        </div>

        <div className="glass rounded-3xl p-6 neon-border-pink space-y-4">
          <div className="text-sm text-muted-foreground">Total score based on AI checks and correct answers.</div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="glass rounded-3xl p-4 neon-border-cyan">
              <div className="text-xs font-display tracking-widest neon-text-cyan">TOTAL SCORE</div>
              <div className="font-script text-4xl neon-text-cyan">{totalScore}</div>
            </div>
            <div className="glass rounded-3xl p-4 neon-border-green">
              <div className="text-xs font-display tracking-widest neon-text-green">EARNED XP</div>
              <div className="font-script text-4xl neon-text-green">+{xp}</div>
            </div>
          </div>
          <div className="glass rounded-3xl p-4 neon-border-purple">
            <div className="text-xs font-display tracking-widest neon-text-purple">COMPLETED EXERCISES</div>
            <div className="font-script text-3xl neon-text-purple">{readingExercises.length}/{readingExercises.length}</div>
          </div>
        </div>

        <div className="glass rounded-3xl p-5 neon-border-cyan text-sm text-muted-foreground">
          Natijalar ekrani yakunlandi. Keyingi mashqlar uchun Asosiy menyuga qayting yoki qayerda xato qilganingizni qayta ko‘rib chiqing.
        </div>
      </div>
    );
  }

  const currentResult = results[currentIndex];

  return (
    <div className="space-y-5">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <button onClick={onBack} className="rounded-full glass px-4 py-2 neon-border-cyan text-sm text-foreground hover:scale-[1.02] active:scale-95 transition">
            ← Ortga
          </button>
          <div className="text-center flex-1">
            <div className="text-xs font-display tracking-widest neon-text-pink">READING PRACTICE</div>
            <div className="font-script text-3xl neon-text-pink">20 Reading Exercises</div>
            <div className="text-sm text-muted-foreground">Choose the correct answer, then let AI verify your choice.</div>
          </div>
        </div>

        <div className="glass rounded-3xl p-4 neon-border-cyan">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <div className="text-xs font-display tracking-widest neon-text-cyan">PROGRESS</div>
              <div className="font-script text-xl neon-text-cyan">{currentIndex + 1} / {readingExercises.length}</div>
            </div>
            <div className="text-xs font-display tracking-widest neon-text-green">XP: +{xp}</div>
          </div>
          <div className="mt-4 h-3 rounded-full bg-secondary overflow-hidden">
            <div className="h-full rounded-full transition-all duration-500" style={{ width: `${Math.min(100, Math.max(0, progress))}%`, background: "linear-gradient(90deg, var(--neon-pink), var(--neon-purple), var(--neon-cyan))" }} />
          </div>
        </div>
      </div>

      {error ? <div className="glass rounded-2xl p-4 neon-border-pink text-sm text-pink-300">⚠ {error}</div> : null}

      <div className="glass glass-reflection rounded-3xl p-5 neon-border-pink animate-fade-up">
        <div className="space-y-4">
          <div className="text-xs font-display tracking-widest neon-text-pink">PASSAGE</div>
          <p className="text-sm leading-relaxed text-foreground">{currentExercise.story}</p>
          <div>
            <div className="text-xs font-display tracking-widest neon-text-cyan">QUESTION {currentIndex + 1}</div>
            <div className="mt-2 text-base text-foreground">{currentExercise.question}</div>
          </div>
          <div className="grid gap-3">
            {currentExercise.options.map((option, index) => {
              const isSelected = selectedAnswers === index;
              const isAnswer = currentResult && currentExercise.answer === index;
              const isIncorrect = currentResult && selectedAnswers === index && !isAnswer;
              return (
                <button
                  key={option}
                  onClick={() => handleSelect(index)}
                  disabled={!!currentResult}
                  className={`w-full rounded-3xl border p-4 text-left transition ${isSelected ? "border-neon-purple bg-white/10" : "border-[color:var(--border)] bg-black/40"} ${isAnswer && currentResult ? "border-neon-green bg-neon-green/10" : ""} ${isIncorrect ? "border-neon-pink bg-neon-pink/10" : ""}`}
                >
                  <div className="text-sm font-display text-muted-foreground">Option {index + 1}</div>
                  <div className="mt-1 text-sm text-foreground">{option}</div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              onClick={handleCheck}
              disabled={loading || selectedAnswers === null || !!currentResult}
              className="rounded-full bg-gradient-to-r from-neon-purple to-neon-cyan px-6 py-3 text-sm font-semibold text-black transition hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Checking..." : currentResult ? "Checked" : "AI Check"}
            </button>
            <button
              onClick={handleNext}
              disabled={!currentResult}
              className="rounded-full glass px-6 py-3 text-sm font-semibold neon-border-cyan text-foreground hover:scale-[1.02] active:scale-95 transition"
            >
              {currentIndex + 1 >= readingExercises.length ? "Show Results" : "Next Question"}
            </button>
          </div>

          {currentResult ? (
            <div className="mt-4 rounded-3xl border border-[color:var(--border)] bg-black/25 p-4 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <div className={`font-display text-sm ${currentResult.correct ? "neon-text-green" : "neon-text-pink"}`}>{currentResult.correct ? "Correct" : "Incorrect"}</div>
                <div className="font-script text-xl neon-text-cyan">Score: {currentResult.score}/10</div>
              </div>
              <div>
                <div className="text-xs font-display tracking-widest neon-text-purple">Explanation</div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{currentResult.explanation}</p>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function SpeakingPracticePage({ onBack }: { onBack: () => void }) {
  const [transcripts, setTranscripts] = useState<string[]>(() => Array(speakingQuestions.length).fill(""));
  const [recordingIndex, setRecordingIndex] = useState<number | null>(null);
  const [recognitionSupported, setRecognitionSupported] = useState(false);
  const recognitionRef = useRef<any>(null);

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

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
    setRecordingIndex(null);
  };

  const startRecording = (index: number) => {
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
      let transcript = "";
      for (let i = 0; i < event.results.length; i += 1) {
        transcript += event.results[i][0]?.transcript ?? "";
      }
      setTranscripts((prev) => {
        const next = [...prev];
        next[index] = transcript;
        return next;
      });
    };

    recognition.onerror = () => {
      stopRecording();
    };

    recognition.onend = () => {
      stopRecording();
    };

    recognitionRef.current = recognition;
    recognition.start();
    setRecordingIndex(index);
  };

  const handleMicClick = (index: number) => {
    if (!recognitionSupported) return;
    if (recordingIndex === index) {
      stopRecording();
      return;
    }
    startRecording(index);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <button onClick={onBack} className="rounded-full glass px-4 py-2 neon-border-cyan text-sm text-foreground hover:scale-[1.02] active:scale-95 transition">
          ← Ortga
        </button>
        <div className="space-y-2 text-center flex-1">
          <div className="text-xs font-display tracking-widest neon-text-green">SPEAKING PRACTICE</div>
          <div className="font-script text-3xl neon-text-green">20 Speaking Prompts</div>
          <div className="text-sm text-muted-foreground">Tap the mic and speak your answer. Your speech will appear live in the preview.</div>
        </div>
      </div>

      {!recognitionSupported ? (
        <div className="glass rounded-3xl p-4 neon-border-pink text-sm text-pink-300">
          Your browser does not support speech recognition. Please use a compatible browser to try this practice.
        </div>
      ) : null}

      <div className="grid gap-4">
        {speakingQuestions.map((question, index) => {
          const isRecording = recordingIndex === index;
          return (
            <div key={question} className="glass glass-reflection rounded-3xl p-5 neon-border-green">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <div className="text-xs font-display tracking-widest neon-text-green">QUESTION {index + 1}</div>
                  <div className="mt-2 text-sm leading-relaxed text-foreground">{question}</div>
                </div>
                <button
                  onClick={() => handleMicClick(index)}
                  disabled={!recognitionSupported}
                  className={`inline-flex items-center justify-center gap-2 rounded-full p-4 transition ring-1 ring-[color:var(--border)] ${isRecording ? "bg-neon-green/15 text-neon-green ring-neon-green/50 shadow-[0_0_20px_rgba(56,255,185,0.35)] animate-pulse" : "bg-black/30 text-foreground hover:bg-black/50"} disabled:opacity-50 disabled:cursor-not-allowed`}
                  aria-label={isRecording ? "Stop recording" : "Start recording"}
                >
                  <Mic className={`h-6 w-6 ${isRecording ? "neon-text-green" : "neon-text-cyan"}`} />
                  <span className="text-sm font-semibold">
                    {isRecording ? "Stop Recording" : "Start Recording"}
                  </span>
                </button>
              </div>

              <div className="mt-4 rounded-3xl border border-[color:var(--border)] bg-black/25 p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-xs font-display tracking-widest neon-text-cyan">Answer Preview</div>
                  {isRecording ? <span className="text-xs neon-text-green">Listening...</span> : null}
                </div>
                <p className="mt-2 min-h-[4rem] text-sm leading-relaxed text-foreground break-words">
                  {transcripts[index] || "Your spoken answer will appear here after recording."}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
function ListeningPracticePage({ onBack }: { onBack: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number | null>(null);
  const [results, setResults] = useState<Array<ReadingResult | null>>(() => Array(listeningExercises.length).fill(null));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const [xp, setXp] = useState(0);
  const [completed, setCompleted] = useState(0);
  const [finished, setFinished] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const currentExercise = listeningExercises[currentIndex];
  const progress = Math.round(((currentIndex + (results[currentIndex] ? 1 : 0)) / listeningExercises.length) * 100);
  const totalScore = results.reduce((sum, item) => sum + (item?.score ?? 0), 0);

  const getDifficulty = (index: number): "Beginner" | "Intermediate" | "Advanced" => {
    if (index < 8) return "Beginner";
    if (index < 16) return "Intermediate";
    return "Advanced";
  };

  const getDifficultyColor = (difficulty: "Beginner" | "Intermediate" | "Advanced") => {
    switch (difficulty) {
      case "Beginner":
        return "neon-border-green";
      case "Intermediate":
        return "neon-border-cyan";
      case "Advanced":
        return "neon-border-pink";
    }
  };

  const getDifficultyTextColor = (difficulty: "Beginner" | "Intermediate" | "Advanced") => {
    switch (difficulty) {
      case "Beginner":
        return "neon-text-green";
      case "Intermediate":
        return "neon-text-cyan";
      case "Advanced":
        return "neon-text-pink";
    }
  };

  const handleSelect = (index: number) => {
    if (loading) return;
    setSelectedAnswers(index);
  };

  const handleCheck = async () => {
    setError("");
    if (selectedAnswers === null) {
      setError("Iltimos, javob tanlang.");
      return;
    }

    setLoading(true);
    try {
      const prompt = `You are an English teacher. A student listened to: "${currentExercise.audioText}". The question is: "${currentExercise.question}". The possible answers are: ${currentExercise.options.map((option, i) => `${i + 1}: ${option}`).join(", ")}. The student selected option ${selectedAnswers + 1}: "${currentExercise.options[selectedAnswers]}". Return ONLY valid JSON with keys: correct (boolean), score (integer 0-10), explanation (short sentence). If the student's answer is correct, score should be 10, otherwise 0 or a low score. Also mention the correct answer if the student is wrong.`;

      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const result = await response.json();
      const text = typeof result?.text === "string" ? result.text : JSON.stringify(result);
      const parsed = JSON.parse(text.replace(/^[^{]*({[\s\S]*})[^}]*$/m, "$1"));

      if (typeof parsed.correct !== "boolean" || typeof parsed.score !== "number" || typeof parsed.explanation !== "string") {
        throw new Error("Invalid listening AI response.");
      }

      const isCorrect = parsed.correct;
      const score = Math.min(10, Math.max(0, Math.round(parsed.score)));
      const earnedXp = isCorrect ? 10 : 0;

      setResults((prev) => {
        const next = [...prev];
        next[currentIndex] = { correct: isCorrect, score, explanation: parsed.explanation };
        return next;
      });
      setXp((prev) => prev + earnedXp);
      setCompleted((prev) => prev + 1);
    } catch {
      setError("AI tekshiruvi muvaffaqiyatsiz bo'ldi. Iltimos, qayta urinib ko'ring.");
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    setError("");
    setSelectedAnswers(null);
    setIsPlaying(false);
    if (currentIndex + 1 >= listeningExercises.length) {
      setFinished(true);
      return;
    }
    setCurrentIndex((prev) => prev + 1);
  };

  if (finished) {
    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <button onClick={onBack} className="rounded-full glass px-4 py-2 neon-border-cyan text-sm text-foreground hover:scale-[1.02] active:scale-95 transition">
            ← Ortga
          </button>
          <div className="space-y-2 text-center flex-1">
            <div className="text-xs font-display tracking-widest neon-text-blue">LISTENING RESULTS</div>
            <div className="font-script text-3xl neon-text-blue">Sizning yakuniy natijangiz</div>
          </div>
        </div>

        <div className="glass rounded-3xl p-6 neon-border-blue space-y-4">
          <div className="text-sm text-muted-foreground">Total score based on AI checks and correct answers.</div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="glass rounded-3xl p-4 neon-border-cyan">
              <div className="text-xs font-display tracking-widest neon-text-cyan">TOTAL SCORE</div>
              <div className="font-script text-4xl neon-text-cyan">{totalScore}</div>
            </div>
            <div className="glass rounded-3xl p-4 neon-border-green">
              <div className="text-xs font-display tracking-widest neon-text-green">EARNED XP</div>
              <div className="font-script text-4xl neon-text-green">+{xp}</div>
            </div>
          </div>
          <div className="glass rounded-3xl p-4 neon-border-purple">
            <div className="text-xs font-display tracking-widest neon-text-purple">COMPLETED EXERCISES</div>
            <div className="font-script text-3xl neon-text-purple">{listeningExercises.length}/{listeningExercises.length}</div>
          </div>
        </div>

        <div className="glass rounded-3xl p-5 neon-border-cyan text-sm text-muted-foreground">
          Natijalar ekrani yakunlandi. Keyingi mashqlar uchun Asosiy menyuga qayting yoki qayerda xato qilganingizni qayta ko'rib chiqing.
        </div>
      </div>
    );
  }

  const currentResult = results[currentIndex];
  const difficulty = getDifficulty(currentIndex);
  const difficultyColor = getDifficultyColor(difficulty);
  const difficultyTextColor = getDifficultyTextColor(difficulty);

  return (
    <div className="space-y-5">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <button onClick={onBack} className="rounded-full glass px-4 py-2 neon-border-cyan text-sm text-foreground hover:scale-[1.02] active:scale-95 transition">
            ← Ortga
          </button>
          <div className="text-center flex-1">
            <div className="text-xs font-display tracking-widest neon-text-blue">LISTENING PRACTICE</div>
            <div className="font-script text-3xl neon-text-blue">English Listening Tasks</div>
            <div className="text-sm text-muted-foreground">Listen carefully and choose the correct answer.</div>
          </div>
        </div>

        <div className="glass rounded-3xl p-4 neon-border-blue">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <div className="text-xs font-display tracking-widest neon-text-blue">PROGRESS</div>
              <div className="font-script text-xl neon-text-blue">{currentIndex + 1} / {listeningExercises.length}</div>
            </div>
            <div className="text-xs font-display tracking-widest neon-text-green">XP: +{xp}</div>
          </div>
          <div className="mt-4 h-3 rounded-full bg-secondary overflow-hidden">
            <div className="h-full rounded-full transition-all duration-500" style={{ width: `${Math.min(100, Math.max(0, progress))}%`, background: "linear-gradient(90deg, var(--neon-blue), var(--neon-cyan), var(--neon-purple))" }} />
          </div>
        </div>
      </div>

      {error ? <div className="glass rounded-2xl p-4 neon-border-pink text-sm text-pink-300">⚠ {error}</div> : null}

      <div className="glass glass-reflection rounded-3xl p-5 neon-border-blue animate-fade-up">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex-1">
              <div className="text-xs font-display tracking-widest neon-text-blue">TASK {currentIndex + 1}</div>
              <div className="font-script text-2xl neon-text-white">{currentExercise.title}</div>
            </div>
            <div className={`rounded-full px-3 py-2 text-[11px] font-display uppercase tracking-widest border ${difficultyColor} ${difficultyTextColor}`}>
              {difficulty}
            </div>
          </div>

          <button
  onClick={() => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(
        currentExercise.audioText
      );

      utterance.lang = "en-US";
      utterance.rate = 0.9;

      
      utterance.onstart = () => {
        setIsPlaying(true);
      };

      utterance.onend = () => {
        setIsPlaying(false);
      };

      speechSynthesis.cancel();
      speechSynthesis.speak(utterance);
    }
  }}
  disabled={currentResult !== null}
  className={`w-full rounded-[2rem] py-4 px-6 flex items-center justify-center gap-3 transition ${
    isPlaying
      ? "glass neon-border-cyan bg-white/5"
      : "glass neon-border-blue hover:bg-white/5"
  } ${currentResult ? "opacity-50 cursor-not-allowed" : ""}`}
>
            
            <Headphones className={`h-6 w-6 ${isPlaying ? "neon-text-cyan animate-pulse" : "neon-text-blue"}`} />
            <span className="font-display text-sm uppercase tracking-wider text-white">
              {isPlaying ? "▶ LISTENING..." : "▶ PLAY AUDIO"}
            </span>
          </button>

          <div className="rounded-[2rem] bg-white/5 p-4 border border-white/10">
            <div className="text-xs font-display uppercase tracking-widest text-muted-foreground mb-2">Audio Content</div>
            <p className="text-sm leading-relaxed text-muted-foreground italic">"{currentExercise.audioText}"</p>
          </div>

          <div>
            <div className="text-xs font-display tracking-widest neon-text-cyan">QUESTION {currentIndex + 1}</div>
            <div className="mt-2 text-base text-foreground">{currentExercise.question}</div>
          </div>

          <div className="grid gap-3">
            {currentExercise.options.map((option, index) => {
              const isSelected = selectedAnswers === index;
              const isAnswer = currentResult && currentExercise.answer === index;
              const isIncorrect = currentResult && selectedAnswers === index && !isAnswer;
              return (
                <button
                  key={option}
                  onClick={() => handleSelect(index)}
                  disabled={!!currentResult}
                  className={`w-full rounded-3xl border p-4 text-left transition ${isSelected ? "border-neon-blue bg-white/10" : "border-[color:var(--border)] bg-black/40"} ${isAnswer && currentResult ? "border-neon-green bg-neon-green/10" : ""} ${isIncorrect ? "border-neon-pink bg-neon-pink/10" : ""}`}
                >
                  <div className="text-sm font-display text-muted-foreground">Option {index + 1}</div>
                  <div className="mt-1 text-sm text-foreground">{option}</div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              onClick={handleCheck}
              disabled={loading || selectedAnswers === null || !!currentResult || !isPlaying}
              className="rounded-full bg-gradient-to-r from-neon-blue to-neon-cyan px-6 py-3 text-sm font-semibold text-black transition hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Checking..." : currentResult ? "Checked" : "Submit Answer"}
            </button>
            <button
              onClick={handleNext}
              disabled={!currentResult}
              className="rounded-full glass px-6 py-3 text-sm font-semibold neon-border-blue text-foreground hover:scale-[1.02] active:scale-95 transition"
            >
              {currentIndex + 1 >= listeningExercises.length ? "Show Results" : "Next Task"}
            </button>
          </div>

          {currentResult ? (
            <div className="mt-4 rounded-3xl border border-[color:var(--border)] bg-black/25 p-4 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <div className={`font-display text-sm ${currentResult.correct ? "neon-text-green" : "neon-text-pink"}`}>{currentResult.correct ? "Correct" : "Incorrect"}</div>
                <div className="font-script text-xl neon-text-cyan">Score: {currentResult.score}/10</div>
              </div>
              <div>
                <div className="text-xs font-display tracking-widest neon-text-purple">Explanation</div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{currentResult.explanation}</p>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

const vocabularyWords = [
  {
    word: "Adventure",
    meaning: "An exciting experience or journey",
    example: "We went on an adventure in the mountains.",
  },
  {
    word: "Brilliant",
    meaning: "Very smart or very bright",
    example: "She is a brilliant student.",
  },
  {
    word: "Confident",
    meaning: "Feeling sure about yourself",
    example: "He felt confident before the exam.",
  },
  {
    word: "Discover",
    meaning: "To find something new",
    example: "They discovered a beautiful lake.",
  },
  {
    word: "Energetic",
    meaning: "Full of energy",
    example: "The children are very energetic today.",
  },
  {
  word: "Journey",
  meaning: "A trip from one place to another",
  example: "Their journey was very long.",
},
{
  word: "Creative",
  meaning: "Having good imagination",
  example: "She is a very creative designer.",
},
{
  word: "Improve",
  meaning: "To become better",
  example: "He wants to improve his English.",
},
{
  word: "Knowledge",
  meaning: "Information and understanding",
  example: "Reading increases knowledge.",
},
{
  word: "Success",
  meaning: "Achieving a goal",
  example: "Hard work brings success.",
},
];

function VocabularyPracticePage({ onBack }: { onBack: () => void }) {
  const speakWord = (text: string) => {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  speechSynthesis.speak(utterance);
};
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <button
          onClick={onBack}
          className="rounded-full glass px-4 py-2 neon-border-cyan text-sm text-foreground"
        >
          ← Ortga
        </button>

        <div className="space-y-2 text-center flex-1">
          <div className="text-xs font-display tracking-widest neon-text-pink">
            VOCABULARY PRACTICE
          </div>

          <div className="font-script text-3xl neon-text-pink">
            English Vocabulary
          </div>

          <div className="text-sm text-muted-foreground">
            Learn new English words with meanings and examples.
          </div>
        </div>
      </div>

      <div className="grid gap-4">
        {vocabularyWords.map((item, index) => (
          <div
            key={item.word}
            className="glass glass-reflection rounded-3xl p-5 neon-border-pink"
          >
            <div className="text-xs font-display tracking-widest neon-text-pink">
              WORD {index + 1}
            </div>

            <div className="mt-2 flex items-center gap-3">
  <div className="font-script text-3xl neon-text-cyan">
    {item.word}
  </div>

  <button
    onClick={() => speakWord(item.word)}
    className="text-2xl"
  >
    🔊
  </button>
</div>

            <div className="mt-3 text-sm text-foreground">
              <span className="neon-text-green">Meaning:</span>{" "}
              {item.meaning}
            </div>

            <div className="mt-2 text-sm text-muted-foreground italic">
              "{item.example}"
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SkillCard({ name, color, Icon, onClick }: SkillProps) {
  return (
    <button
      onClick={onClick}
      className={`group relative glass glass-reflection rounded-3xl aspect-square p-4 flex flex-col items-center justify-center neon-border-${color} hover:scale-[1.04] active:scale-95 transition-transform ${onClick ? "cursor-pointer" : "cursor-default"}`}
    >
      <div aria-hidden className="absolute inset-0 rounded-3xl opacity-30" style={{ background: `radial-gradient(circle at 30% 20%, var(--neon-${color}), transparent 60%)` }} />
      <Icon className={`relative h-7 w-7 neon-text-${color}`} />
      <span className={`relative font-script text-2xl neon-text-${color} mt-3`}>{name}</span>
    </button>
  );
}
