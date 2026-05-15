import { useCallback, useEffect, useState } from "react";

export type VocabItem = { word: string; uz: string };
export type Example = { en: string; uz: string };
export type QuizItem = { q: string; options: string[]; answer: number };

export type Lesson = {
  id: string;
  number: number;
  title: string;
  titleUz: string;
  emoji: string;
  color: "cyan" | "purple" | "green" | "pink" | "orange" | "blue";
  rule: string;
  letters?: { ch: string; sound: string; type: "vowel" | "consonant" }[];
  examples: Example[];
  vocab: VocabItem[];
  quiz: QuizItem[];
  homework: string;
  xp: number;
};

export const LESSONS: Lesson[] = [
  {
    id: "alphabet",
    number: 1,
    title: "Alphabet & Pronunciation",
    titleUz: "Alifbo va talaffuz",
    emoji: "🔤",
    color: "cyan",
    rule:
      "Ingliz alifbosida 26 ta harf bor: 5 ta unli (a, e, i, o, u) va 21 ta undosh harf. 'Y' ba'zan unli sifatida ishlatiladi. Har bir harfning o'z nomi va tovushi bor. To'g'ri talaffuz qilish — ravon gapirish uchun birinchi qadam.",
    letters: [
      { ch: "A", sound: "ey", type: "vowel" },
      { ch: "B", sound: "bi", type: "consonant" },
      { ch: "C", sound: "si", type: "consonant" },
      { ch: "D", sound: "di", type: "consonant" },
      { ch: "E", sound: "i", type: "vowel" },
      { ch: "F", sound: "ef", type: "consonant" },
      { ch: "G", sound: "ji", type: "consonant" },
      { ch: "H", sound: "eych", type: "consonant" },
      { ch: "I", sound: "ay", type: "vowel" },
      { ch: "J", sound: "jey", type: "consonant" },
      { ch: "K", sound: "key", type: "consonant" },
      { ch: "L", sound: "el", type: "consonant" },
      { ch: "M", sound: "em", type: "consonant" },
      { ch: "N", sound: "en", type: "consonant" },
      { ch: "O", sound: "ou", type: "vowel" },
      { ch: "P", sound: "pi", type: "consonant" },
      { ch: "Q", sound: "kyu", type: "consonant" },
      { ch: "R", sound: "ar", type: "consonant" },
      { ch: "S", sound: "es", type: "consonant" },
      { ch: "T", sound: "ti", type: "consonant" },
      { ch: "U", sound: "yu", type: "vowel" },
      { ch: "V", sound: "vi", type: "consonant" },
      { ch: "W", sound: "dabl-yu", type: "consonant" },
      { ch: "X", sound: "eks", type: "consonant" },
      { ch: "Y", sound: "way", type: "consonant" },
      { ch: "Z", sound: "zi", type: "consonant" },
    ],
    examples: [
      { en: "A is for Apple.", uz: "A — Olma." },
      { en: "B is for Book.", uz: "B — Kitob." },
      { en: "C is for Cat.", uz: "C — Mushuk." },
    ],
    vocab: [
      { word: "Apple", uz: "olma" },
      { word: "Book", uz: "kitob" },
      { word: "Cat", uz: "mushuk" },
      { word: "Dog", uz: "it" },
      { word: "Egg", uz: "tuxum" },
      { word: "Fish", uz: "baliq" },
      { word: "Girl", uz: "qiz" },
      { word: "House", uz: "uy" },
      { word: "Ice", uz: "muz" },
      { word: "Juice", uz: "sharbat" },
    ],
    quiz: [
      { q: "Qaysi harf unli?", options: ["B", "E", "K", "M"], answer: 1 },
      { q: "Alifboda nechta harf bor?", options: ["24", "25", "26", "27"], answer: 2 },
      { q: "'Apple' qaysi harf bilan boshlanadi?", options: ["A", "E", "O", "U"], answer: 0 },
      { q: "Quyidagilardan qaysi biri undosh?", options: ["A", "I", "O", "K"], answer: 3 },
      { q: "'Y' harfi qachon unli bo'ladi?", options: ["Hech qachon", "Doimo", "Ba'zan", "So'z boshida"], answer: 2 },
    ],
    homework: "Alifboning 26 ta harfini ovoz chiqarib o'qing va daftaringizga 3 marta yozing.",
    xp: 50,
  },
  {
    id: "greetings",
    number: 2,
    title: "Greetings",
    titleUz: "Salomlashish",
    emoji: "👋",
    color: "green",
    rule:
      "Greetings — bu salomlashish so'zlari. 'Hello' va 'Hi' har qanday vaqtda ishlatiladi. Vaqtga qarab: ertalab — 'Good morning', tushdan keyin — 'Good afternoon', kechqurun — 'Good evening', uxlashdan oldin — 'Good night'. 'How are you?' — hol-ahvol so'rash uchun.",
    examples: [
      { en: "Hello! How are you?", uz: "Salom! Qalaysiz?" },
      { en: "Good morning, teacher.", uz: "Xayrli tong, ustoz." },
      { en: "Good evening, friends.", uz: "Xayrli kech, do'stlar." },
      { en: "I am fine, thank you.", uz: "Yaxshiman, rahmat." },
    ],
    vocab: [
      { word: "Hello", uz: "salom" },
      { word: "Hi", uz: "salom (norasmiy)" },
      { word: "Good morning", uz: "xayrli tong" },
      { word: "Good afternoon", uz: "xayrli kun" },
      { word: "Good evening", uz: "xayrli kech" },
      { word: "Good night", uz: "xayrli tun" },
      { word: "How are you?", uz: "qalaysiz?" },
      { word: "Fine", uz: "yaxshi" },
      { word: "Thank you", uz: "rahmat" },
      { word: "Goodbye", uz: "xayr" },
    ],
    quiz: [
      { q: "Ertalab nima deyiladi?", options: ["Good night", "Good morning", "Good evening", "Goodbye"], answer: 1 },
      { q: "'How are you?' tarjimasi?", options: ["Qalaysiz?", "Kimsiz?", "Qayerdasiz?", "Nima qilyapsiz?"], answer: 0 },
      { q: "Uxlashdan oldin nima aytiladi?", options: ["Hi", "Good morning", "Good night", "Hello"], answer: 2 },
      { q: "Rahmat — inglizcha?", options: ["Sorry", "Please", "Thank you", "Welcome"], answer: 2 },
      { q: "Norasmiy salom:", options: ["Hello", "Hi", "Good day", "Greetings"], answer: 1 },
    ],
    homework: "Oilangiz a'zolari bilan ingliz tilida salomlashing va 5 ta dialog yozing.",
    xp: 60,
  },
  {
    id: "introduction",
    number: 3,
    title: "Self Introduction",
    titleUz: "O'zini tanishtirish",
    emoji: "🙋",
    color: "purple",
    rule:
      "O'zini tanishtirish uchun 'My name is...' yoki 'I am...' ishlatiladi. Birovning ismini so'rash uchun 'What is your name?'. Tanishganda 'Nice to meet you' — 'Tanishganimdan xursandman' deyiladi.",
    examples: [
      { en: "My name is Behruz.", uz: "Mening ismim Behruz." },
      { en: "I am from Uzbekistan.", uz: "Men O'zbekistondanman." },
      { en: "What is your name?", uz: "Ismingiz nima?" },
      { en: "Nice to meet you.", uz: "Tanishganimdan xursandman." },
    ],
    vocab: [
      { word: "Name", uz: "ism" },
      { word: "I am", uz: "men ...man" },
      { word: "You are", uz: "siz ...siz" },
      { word: "From", uz: "...dan" },
      { word: "Country", uz: "davlat" },
      { word: "City", uz: "shahar" },
      { word: "Student", uz: "o'quvchi" },
      { word: "Teacher", uz: "o'qituvchi" },
      { word: "Friend", uz: "do'st" },
      { word: "Nice", uz: "yoqimli" },
    ],
    quiz: [
      { q: "'My name is...' tarjimasi?", options: ["Men keldim", "Mening ismim", "Men yashayman", "Men borman"], answer: 1 },
      { q: "Ismni so'rash:", options: ["How old?", "Where?", "What is your name?", "Who?"], answer: 2 },
      { q: "'Nice to meet you' — ?", options: ["Xayr", "Tanishganimdan xursandman", "Rahmat", "Marhamat"], answer: 1 },
      { q: "'Student' — ?", options: ["o'qituvchi", "o'quvchi", "do'st", "ota"], answer: 1 },
      { q: "'I am from Tashkent' — ?", options: ["Men Toshkentdaman", "Men Toshkentdanman", "Men Toshkentga", "Men Toshkentni bilaman"], answer: 1 },
    ],
    homework: "O'zingiz haqingizda 5 ta gap yozing: ism, yosh, shahar, kasb, sevimli mashg'ulot.",
    xp: 70,
  },
  {
    id: "numbers",
    number: 4,
    title: "Numbers & Age",
    titleUz: "Sonlar va yosh",
    emoji: "🔢",
    color: "orange",
    rule:
      "1–12 alohida so'zlar: one, two, three... 13–19 '-teen' qo'shimchasi: thirteen, fourteen... 20, 30, 40... '-ty' bilan tugaydi: twenty, thirty. Yosh aytish: 'I am 15 years old'. So'rash: 'How old are you?'",
    examples: [
      { en: "I am fifteen years old.", uz: "Men 15 yoshdaman." },
      { en: "How old are you?", uz: "Necha yoshdasiz?" },
      { en: "She is twenty.", uz: "U 20 yoshda." },
      { en: "One, two, three, four, five.", uz: "Bir, ikki, uch, to'rt, besh." },
    ],
    vocab: [
      { word: "One", uz: "bir" },
      { word: "Two", uz: "ikki" },
      { word: "Three", uz: "uch" },
      { word: "Ten", uz: "o'n" },
      { word: "Twenty", uz: "yigirma" },
      { word: "Fifty", uz: "ellik" },
      { word: "Hundred", uz: "yuz" },
      { word: "Age", uz: "yosh" },
      { word: "Year", uz: "yil" },
      { word: "Old", uz: "qari / yoshli" },
    ],
    quiz: [
      { q: "'Three' — ?", options: ["2", "3", "4", "5"], answer: 1 },
      { q: "'Twenty' — ?", options: ["12", "20", "22", "200"], answer: 1 },
      { q: "Yoshni so'rash:", options: ["What name?", "How old are you?", "Where you?", "Who are?"], answer: 1 },
      { q: "'Fifteen' — ?", options: ["5", "50", "15", "55"], answer: 2 },
      { q: "'Hundred' — ?", options: ["10", "100", "1000", "1"], answer: 1 },
    ],
    homework: "1 dan 30 gacha sonlarni inglizcha yozing va ovoz chiqarib o'qing.",
    xp: 70,
  },
  {
    id: "family",
    number: 5,
    title: "Family Members",
    titleUz: "Oila a'zolari",
    emoji: "👨‍👩‍👧",
    color: "pink",
    rule:
      "Oila a'zolari — family members. Mother (ona), Father (ota), Sister (opa/singil), Brother (aka/uka). Buvi va bobo: Grandmother, Grandfather. 'My' so'zi 'mening' degani: 'My mother is kind.'",
    examples: [
      { en: "My mother is kind.", uz: "Onam mehribon." },
      { en: "I have one brother.", uz: "Mening bitta akam bor." },
      { en: "This is my family.", uz: "Bu mening oilam." },
      { en: "My grandfather is old.", uz: "Bobom keksa." },
    ],
    vocab: [
      { word: "Mother", uz: "ona" },
      { word: "Father", uz: "ota" },
      { word: "Sister", uz: "opa / singil" },
      { word: "Brother", uz: "aka / uka" },
      { word: "Grandmother", uz: "buvi" },
      { word: "Grandfather", uz: "bobo" },
      { word: "Son", uz: "o'g'il" },
      { word: "Daughter", uz: "qiz" },
      { word: "Family", uz: "oila" },
      { word: "Parents", uz: "ota-ona" },
    ],
    quiz: [
      { q: "'Mother' — ?", options: ["ota", "ona", "opa", "buvi"], answer: 1 },
      { q: "'Brother' — ?", options: ["singil", "aka", "bobo", "o'g'il"], answer: 1 },
      { q: "Buvi — ?", options: ["Grandfather", "Grandmother", "Mother", "Sister"], answer: 1 },
      { q: "Oila — ?", options: ["Friend", "Family", "Country", "House"], answer: 1 },
      { q: "'Daughter' — ?", options: ["o'g'il", "qiz", "ona", "opa"], answer: 1 },
    ],
    homework: "O'z oilangiz haqida 5 ta gap yozing va har bir a'zoning ismini ayting.",
    xp: 80,
  },
  {
    id: "colors",
    number: 6,
    title: "Colors",
    titleUz: "Ranglar",
    emoji: "🎨",
    color: "purple",
    rule:
      "Ranglar — colors. Asosiy ranglar: red, blue, green, yellow, black, white. Rang sifatdir va otdan oldin keladi: 'a red apple' (qizil olma), 'the blue sky' (ko'k osmon).",
    examples: [
      { en: "The sky is blue.", uz: "Osmon ko'k." },
      { en: "I have a red car.", uz: "Mening qizil mashinam bor." },
      { en: "Snow is white.", uz: "Qor oq." },
      { en: "Grass is green.", uz: "O't yashil." },
    ],
    vocab: [
      { word: "Red", uz: "qizil" },
      { word: "Blue", uz: "ko'k" },
      { word: "Green", uz: "yashil" },
      { word: "Yellow", uz: "sariq" },
      { word: "Black", uz: "qora" },
      { word: "White", uz: "oq" },
      { word: "Orange", uz: "to'q sariq" },
      { word: "Pink", uz: "pushti" },
      { word: "Purple", uz: "binafsha" },
      { word: "Brown", uz: "jigarrang" },
    ],
    quiz: [
      { q: "'Red' — ?", options: ["yashil", "qizil", "ko'k", "sariq"], answer: 1 },
      { q: "Osmon rangi — ?", options: ["Green", "Red", "Blue", "Black"], answer: 2 },
      { q: "'White' — ?", options: ["qora", "oq", "kulrang", "pushti"], answer: 1 },
      { q: "'Yellow' — ?", options: ["sariq", "qizil", "yashil", "binafsha"], answer: 0 },
      { q: "'Pink' — ?", options: ["jigarrang", "pushti", "binafsha", "to'q sariq"], answer: 1 },
    ],
    homework: "5 ta narsa toping va ularning ranglarini inglizcha aytib bering.",
    xp: 60,
  },
  {
    id: "animals",
    number: 7,
    title: "Animals",
    titleUz: "Hayvonlar",
    emoji: "🐶",
    color: "green",
    rule:
      "Hayvonlar — animals. Uy hayvonlari (pets): cat, dog, fish. Yovvoyi hayvonlar (wild animals): lion, tiger, bear. 'I have a cat' — 'Mening mushugim bor'.",
    examples: [
      { en: "I have a cat.", uz: "Mening mushugim bor." },
      { en: "The lion is strong.", uz: "Sher kuchli." },
      { en: "Birds can fly.", uz: "Qushlar ucha oladi." },
      { en: "Fish live in water.", uz: "Baliqlar suvda yashaydi." },
    ],
    vocab: [
      { word: "Cat", uz: "mushuk" },
      { word: "Dog", uz: "it" },
      { word: "Lion", uz: "sher" },
      { word: "Tiger", uz: "yo'lbars" },
      { word: "Bird", uz: "qush" },
      { word: "Fish", uz: "baliq" },
      { word: "Horse", uz: "ot" },
      { word: "Cow", uz: "sigir" },
      { word: "Sheep", uz: "qo'y" },
      { word: "Bear", uz: "ayiq" },
    ],
    quiz: [
      { q: "'Dog' — ?", options: ["mushuk", "it", "qush", "baliq"], answer: 1 },
      { q: "Sher — ?", options: ["Tiger", "Bear", "Lion", "Horse"], answer: 2 },
      { q: "'Fish' qayerda yashaydi?", options: ["Air", "Water", "Tree", "House"], answer: 1 },
      { q: "'Horse' — ?", options: ["sigir", "qo'y", "ot", "ayiq"], answer: 2 },
      { q: "Qaysi hayvon ucha oladi?", options: ["Cow", "Bird", "Fish", "Sheep"], answer: 1 },
    ],
    homework: "10 ta hayvon nomini inglizcha va o'zbekcha yozing.",
    xp: 70,
  },
  {
    id: "routine",
    number: 8,
    title: "Daily Routine",
    titleUz: "Kundalik faoliyat",
    emoji: "📅",
    color: "cyan",
    rule:
      "Daily routine — har kungi takrorlanuvchi ishlar. Present Simple zamonida ishlatiladi: 'I wake up at 7'. Vaqt: at 7 o'clock, in the morning, at night.",
    examples: [
      { en: "I wake up at 7 a.m.", uz: "Men ertalab soat 7 da uyg'onaman." },
      { en: "I go to school at 8.", uz: "Men 8 da maktabga boraman." },
      { en: "I eat breakfast.", uz: "Men nonushta qilaman." },
      { en: "I sleep at 10 p.m.", uz: "Men 10 da uxlayman." },
    ],
    vocab: [
      { word: "Wake up", uz: "uyg'onmoq" },
      { word: "Go to school", uz: "maktabga bormoq" },
      { word: "Eat breakfast", uz: "nonushta qilmoq" },
      { word: "Study", uz: "o'qimoq" },
      { word: "Play", uz: "o'ynamoq" },
      { word: "Read", uz: "o'qimoq (kitob)" },
      { word: "Sleep", uz: "uxlamoq" },
      { word: "Morning", uz: "ertalab" },
      { word: "Evening", uz: "kechqurun" },
      { word: "Night", uz: "tun" },
    ],
    quiz: [
      { q: "'Wake up' — ?", options: ["uxlamoq", "uyg'onmoq", "yemoq", "o'qimoq"], answer: 1 },
      { q: "Nonushta — ?", options: ["Lunch", "Dinner", "Breakfast", "Snack"], answer: 2 },
      { q: "'Sleep' — ?", options: ["uxlamoq", "yurmoq", "ko'rmoq", "kelmoq"], answer: 0 },
      { q: "Ertalab — ?", options: ["Night", "Evening", "Morning", "Afternoon"], answer: 2 },
      { q: "'I go to school' — ?", options: ["Maktabdaman", "Maktabga boraman", "Maktabni yaxshi ko'raman", "Maktab uzoq"], answer: 1 },
    ],
    homework: "Kundalik 7 ta ishingizni inglizcha yozing va vaqtini ko'rsating.",
    xp: 80,
  },
  {
    id: "food",
    number: 9,
    title: "Food & Drinks",
    titleUz: "Ovqat va ichimliklar",
    emoji: "🍔",
    color: "orange",
    rule:
      "Food — ovqat, drinks — ichimliklar. 'I like apples' — 'Men olmani yaxshi ko'raman'. Restoranda buyurtma: 'I want...' yoki 'Can I have...?'",
    examples: [
      { en: "I like apples.", uz: "Men olmani yaxshi ko'raman." },
      { en: "Can I have water, please?", uz: "Iltimos, suv olsam bo'ladimi?" },
      { en: "She drinks tea.", uz: "U choy ichadi." },
      { en: "Bread is delicious.", uz: "Non mazali." },
    ],
    vocab: [
      { word: "Apple", uz: "olma" },
      { word: "Bread", uz: "non" },
      { word: "Water", uz: "suv" },
      { word: "Juice", uz: "sharbat" },
      { word: "Rice", uz: "guruch / palov" },
      { word: "Tea", uz: "choy" },
      { word: "Milk", uz: "sut" },
      { word: "Meat", uz: "go'sht" },
      { word: "Egg", uz: "tuxum" },
      { word: "Sugar", uz: "shakar" },
    ],
    quiz: [
      { q: "'Bread' — ?", options: ["suv", "non", "guruch", "go'sht"], answer: 1 },
      { q: "Sharbat — ?", options: ["Tea", "Milk", "Juice", "Water"], answer: 2 },
      { q: "'Egg' — ?", options: ["tuxum", "shakar", "non", "sut"], answer: 0 },
      { q: "'I drink ___' — choy:", options: ["bread", "tea", "meat", "rice"], answer: 1 },
      { q: "'Apple' — ?", options: ["banan", "uzum", "olma", "anor"], answer: 2 },
    ],
    homework: "Sevimli 5 ta ovqatingizni inglizcha yozing va sababini tushuntiring.",
    xp: 70,
  },
  {
    id: "school",
    number: 10,
    title: "School Things",
    titleUz: "Maktab buyumlari",
    emoji: "🏫",
    color: "blue",
    rule:
      "Maktab buyumlari — school things. 'This is a pen' — 'Bu ruchka'. Ko'plik: 'These are books' — 'Bular kitoblar'. 'My bag is new'.",
    examples: [
      { en: "This is my book.", uz: "Bu mening kitobim." },
      { en: "I have a pen.", uz: "Mening ruchkam bor." },
      { en: "My bag is heavy.", uz: "Mening sumkam og'ir." },
      { en: "Open your notebook.", uz: "Daftaringizni oching." },
    ],
    vocab: [
      { word: "Book", uz: "kitob" },
      { word: "Pen", uz: "ruchka" },
      { word: "Pencil", uz: "qalam" },
      { word: "Bag", uz: "sumka" },
      { word: "Desk", uz: "parta" },
      { word: "Notebook", uz: "daftar" },
      { word: "Eraser", uz: "o'chirg'ich" },
      { word: "Ruler", uz: "chizg'ich" },
      { word: "Board", uz: "doska" },
      { word: "Chair", uz: "stul" },
    ],
    quiz: [
      { q: "'Book' — ?", options: ["ruchka", "kitob", "qalam", "stul"], answer: 1 },
      { q: "Daftar — ?", options: ["Pen", "Notebook", "Bag", "Board"], answer: 1 },
      { q: "'Pencil' — ?", options: ["qalam", "ruchka", "chizg'ich", "o'chirg'ich"], answer: 0 },
      { q: "'Chair' — ?", options: ["parta", "stul", "doska", "sumka"], answer: 1 },
      { q: "'My bag is ___' (og'ir):", options: ["light", "heavy", "small", "new"], answer: 1 },
    ],
    homework: "Sumkangizdagi 10 ta narsani inglizcha nomlab yozing.",
    xp: 80,
  },
];

export function getLesson(id: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === id);
}

/* ===== Pronunciation (Web Speech API) ===== */
export function speak(text: string, rate = 0.95) {
  if (typeof window === "undefined") return;
  const synth = window.speechSynthesis;
  if (!synth) return;
  try {
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = rate;
    u.pitch = 1;
    const voices = synth.getVoices();
    const en = voices.find((v) => /en[-_]US/i.test(v.lang)) ?? voices.find((v) => v.lang.startsWith("en"));
    if (en) u.voice = en;
    synth.speak(u);
  } catch {
    /* noop */
  }
}

/* ===== Progress store ===== */
export type ProgressState = {
  completed: string[]; // lesson ids
  xp: number;
  streak: number;
  homeworkDone: string[];
  homeworkDeadlines: Record<string, number>; // lesson id -> deadline timestamp
};

const PROGRESS_KEY = "teacherai:progress";
const DEFAULT_PROGRESS: ProgressState = { completed: [], xp: 240, streak: 7, homeworkDone: [], homeworkDeadlines: {} };

function readProgress(): ProgressState {
  if (typeof window === "undefined") return DEFAULT_PROGRESS;
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    return raw ? { ...DEFAULT_PROGRESS, ...JSON.parse(raw) } : DEFAULT_PROGRESS;
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function writeProgress(p: ProgressState) {
  if (typeof window === "undefined") return;
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(p));
  window.dispatchEvent(new CustomEvent("teacherai:progress"));
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(DEFAULT_PROGRESS);
  useEffect(() => {
    setProgress(readProgress());
    const h = () => setProgress(readProgress());
    window.addEventListener("teacherai:progress", h);
    return () => window.removeEventListener("teacherai:progress", h);
  }, []);
  const completeLesson = useCallback((id: string, xp: number) => {
    const cur = readProgress();
    if (cur.completed.includes(id)) return;
    const next = { ...cur, completed: [...cur.completed, id], xp: cur.xp + xp };
    writeProgress(next);
    setProgress(next);
  }, []);
  const submitHomework = useCallback((id: string) => {
    const cur = readProgress();
    if (cur.homeworkDone.includes(id)) return;
    const next = { ...cur, homeworkDone: [...cur.homeworkDone, id], xp: cur.xp + 20 };
    writeProgress(next);
    setProgress(next);
  }, []);
  const startHomework = useCallback((id: string) => {
    const cur = readProgress();
    const deadline = Date.now() + 24 * 60 * 60 * 1000;
    const next = { ...cur, homeworkDeadlines: { ...cur.homeworkDeadlines, [id]: deadline } };
    writeProgress(next);
    setProgress(next);
  }, []);
  const getHomeworkTimeRemaining = useCallback((id: string): number => {
    const cur = readProgress();
    const deadline = cur.homeworkDeadlines?.[id];
    if (!deadline) return 0;
    const remaining = deadline - Date.now();
    return remaining > 0 ? remaining : 0;
  }, []);
  return { progress, completeLesson, submitHomework, startHomework, getHomeworkTimeRemaining };
}
