export type ChapterStatus = "free" | "locked" | "coming-soon";

export interface Chapter {
  slug: string;
  name: string;
  bnName: string;
  weight: number; // % weight in board exam
  status: ChapterStatus;
}

export interface Subject {
  slug: string;
  name: string;
  bnName: string;
  emoji: string;
  color: string; // tailwind gradient class
  progress: number; // 0-100
  chapters: Chapter[];
}

export const subjects: Subject[] = [
  {
    slug: "physics",
    name: "Physics",
    bnName: "পদার্থবিজ্ঞান",
    emoji: "⚛️",
    color: "from-fuchsia-500 to-cyan-400",
    progress: 42,
    chapters: [
      { slug: "vectors", name: "Vectors", bnName: "ভেক্টর", weight: 14, status: "free" },
      { slug: "motion", name: "Motion in 1D & 2D", bnName: "গতিবিদ্যা", weight: 12, status: "free" },
      { slug: "newtonian", name: "Newtonian Mechanics", bnName: "নিউটনিয়ান বলবিদ্যা", weight: 15, status: "free" },
      { slug: "gravitation", name: "Gravitation", bnName: "মহাকর্ষ", weight: 8, status: "locked" },
      { slug: "shm", name: "Simple Harmonic Motion", bnName: "সরল ছন্দিত স্পন্দন", weight: 10, status: "locked" },
      { slug: "waves", name: "Waves & Sound", bnName: "তরঙ্গ ও শব্দ", weight: 9, status: "locked" },
      { slug: "heat", name: "Heat & Thermodynamics", bnName: "তাপগতিবিদ্যা", weight: 11, status: "coming-soon" },
    ],
  },
  {
    slug: "chemistry",
    name: "Chemistry",
    bnName: "রসায়ন",
    emoji: "🧪",
    color: "from-emerald-400 to-violet-500",
    progress: 28,
    chapters: [
      { slug: "qualitative", name: "Qualitative Chemistry", bnName: "গুণগত রসায়ন", weight: 16, status: "free" },
      { slug: "organic", name: "Organic Chemistry", bnName: "জৈব রসায়ন", weight: 18, status: "locked" },
      { slug: "electro", name: "Electrochemistry", bnName: "তড়িৎ রসায়ন", weight: 12, status: "locked" },
      { slug: "thermo", name: "Chemical Thermodynamics", bnName: "রাসায়নিক তাপগতিবিদ্যা", weight: 9, status: "coming-soon" },
    ],
  },
  {
    slug: "higher-math",
    name: "Higher Math",
    bnName: "উচ্চতর গণিত",
    emoji: "📐",
    color: "from-orange-400 to-pink-500",
    progress: 51,
    chapters: [
      { slug: "vectors", name: "Vectors", bnName: "ভেক্টর", weight: 11, status: "free" },
      { slug: "matrices", name: "Matrices & Determinants", bnName: "ম্যাট্রিক্স", weight: 13, status: "free" },
      { slug: "complex", name: "Complex Numbers", bnName: "জটিল সংখ্যা", weight: 10, status: "locked" },
      { slug: "calculus", name: "Differential Calculus", bnName: "ক্যালকুলাস", weight: 18, status: "locked" },
    ],
  },
  {
    slug: "biology",
    name: "Biology",
    bnName: "জীববিজ্ঞান",
    emoji: "🧬",
    color: "from-lime-400 to-teal-500",
    progress: 19,
    chapters: [
      { slug: "cell", name: "Cell & Cell Division", bnName: "কোষ ও কোষ বিভাজন", weight: 14, status: "free" },
      { slug: "genetics", name: "Genetics & Evolution", bnName: "জীনতত্ত্ব", weight: 16, status: "locked" },
      { slug: "physiology", name: "Human Physiology", bnName: "মানব শারীরবিদ্যা", weight: 20, status: "coming-soon" },
    ],
  },
];

export function getSubject(slug: string) {
  return subjects.find((s) => s.slug === slug);
}

export function getChapter(subjectSlug: string, chapterSlug: string) {
  const s = getSubject(subjectSlug);
  return { subject: s, chapter: s?.chapters.find((c) => c.slug === chapterSlug) };
}

/* ----------------- Per-chapter content (mocked) ----------------- */

export interface TopicWeight {
  topic: string;
  bn: string;
  weight: number;
  year2020: number;
  year2021: number;
  year2022: number;
  year2023: number;
  year2024: number;
}

export interface CQ {
  id: string;
  scenario: string;
  questions: { label: string; q: string; marks: number }[];
  solution: { label: string; steps: string[] }[];
}

export interface MCQ {
  id: string;
  q: string;
  options: string[];
  answer: number;
  hack: string;
}

export interface ChapterContent {
  topics: TopicWeight[];
  cqs: CQ[];
  mcqs: MCQ[];
}

// Default mock content that any chapter falls back to.
export const defaultChapterContent: ChapterContent = {
  topics: [
    { topic: "Cross & Dot Product", bn: "ক্রস ও ডট গুণফল", weight: 28, year2020: 6, year2021: 5, year2022: 7, year2023: 5, year2024: 5 },
    { topic: "Unit Vector & Components", bn: "একক ভেক্টর", weight: 22, year2020: 5, year2021: 4, year2022: 4, year2023: 5, year2024: 4 },
    { topic: "Vector Addition (Triangle/Parallelogram)", bn: "ভেক্টর যোগ", weight: 18, year2020: 3, year2021: 4, year2022: 3, year2023: 4, year2024: 4 },
    { topic: "Resolution of Vectors", bn: "ভেক্টর বিভাজন", weight: 14, year2020: 3, year2021: 3, year2022: 2, year2023: 3, year2024: 3 },
    { topic: "Scalar Triple Product", bn: "স্কেলার ত্রিগুণ", weight: 10, year2020: 2, year2021: 2, year2022: 2, year2023: 2, year2024: 2 },
    { topic: "Gradient & Divergence", bn: "গ্র্যাডিয়েন্ট", weight: 8, year2020: 1, year2021: 2, year2022: 2, year2023: 1, year2024: 2 },
  ],
  cqs: [
    {
      id: "cq1",
      scenario:
        "দুটি বল $\\vec{A} = 3\\hat{i} + 4\\hat{j}$ এবং $\\vec{B} = 4\\hat{i} - 3\\hat{j}$ একটি বিন্দুতে ক্রিয়াশীল।",
      questions: [
        { label: "ক", q: "একক ভেক্টর কাকে বলে?", marks: 1 },
        { label: "খ", q: "$\\vec{A}$ এর মান নির্ণয় করো।", marks: 2 },
        { label: "গ", q: "$\\vec{A} \\cdot \\vec{B}$ নির্ণয় করে দেখাও যে এরা পরস্পর লম্ব।", marks: 3 },
        { label: "ঘ", q: "$\\vec{A} \\times \\vec{B}$ এর মান ও দিক নির্ণয় করো।", marks: 4 },
      ],
      solution: [
        { label: "ক", steps: ["যে ভেক্টরের মান একক, তাকে একক ভেক্টর বলে। $\\hat{a} = \\vec{a}/|\\vec{a}|$"] },
        { label: "খ", steps: ["$|\\vec{A}| = \\sqrt{3^2 + 4^2} = \\sqrt{9+16} = \\sqrt{25} = 5$ একক"] },
        {
          label: "গ",
          steps: [
            "$\\vec{A} \\cdot \\vec{B} = (3)(4) + (4)(-3) = 12 - 12 = 0$",
            "যেহেতু $\\vec{A} \\cdot \\vec{B} = 0$, সুতরাং $\\vec{A} \\perp \\vec{B}$ (প্রমাণিত)।",
          ],
        },
        {
          label: "ঘ",
          steps: [
            "$\\vec{A} \\times \\vec{B} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 3 & 4 & 0 \\\\ 4 & -3 & 0 \\end{vmatrix}$",
            "$= \\hat{k}(3 \\cdot -3 - 4 \\cdot 4) = -25\\hat{k}$",
            "মান = $25$ একক, দিক: $-\\hat{k}$ বরাবর (কাগজের ভিতরে)।",
          ],
        },
      ],
    },
    {
      id: "cq2",
      scenario: "$\\vec{P} = 2\\hat{i} + \\hat{j} + 2\\hat{k}$ এবং $\\vec{Q} = \\hat{i} - 2\\hat{j} + 2\\hat{k}$",
      questions: [
        { label: "ক", q: "স্কেলার গুণফল কী?", marks: 1 },
        { label: "খ", q: "$\\vec{P}$ এর একক ভেক্টর বের করো।", marks: 2 },
        { label: "গ", q: "$\\vec{P}$ ও $\\vec{Q}$ এর মধ্যবর্তী কোণ নির্ণয় করো।", marks: 3 },
        { label: "ঘ", q: "$\\vec{P} \\times \\vec{Q}$ এর সাহায্যে গঠিত সামান্তরিকের ক্ষেত্রফল বের করো।", marks: 4 },
      ],
      solution: [
        { label: "ক", steps: ["দুটি ভেক্টরের গুণফল যদি একটি স্কেলার রাশি হয়, তাকে স্কেলার গুণফল বলে।"] },
        { label: "খ", steps: ["$|\\vec{P}| = \\sqrt{4+1+4} = 3$", "$\\hat{P} = \\frac{1}{3}(2\\hat{i}+\\hat{j}+2\\hat{k})$"] },
        {
          label: "গ",
          steps: [
            "$\\vec{P} \\cdot \\vec{Q} = 2 - 2 + 4 = 4$",
            "$|\\vec{Q}| = \\sqrt{1+4+4} = 3$",
            "$\\cos\\theta = \\frac{4}{3 \\times 3} = \\frac{4}{9}$, $\\theta \\approx 63.6°$",
          ],
        },
        {
          label: "ঘ",
          steps: [
            "$\\vec{P}\\times\\vec{Q} = 6\\hat{i} - 2\\hat{j} - 5\\hat{k}$",
            "ক্ষেত্রফল $= |\\vec{P}\\times\\vec{Q}| = \\sqrt{36+4+25} = \\sqrt{65} \\approx 8.06$ বর্গ একক",
          ],
        },
      ],
    },
    {
      id: "cq3",
      scenario: "একটি কণার উপর $\\vec{F} = 5\\hat{i} + 3\\hat{j} - 2\\hat{k}$ N বল প্রয়োগ করায় কণাটি $\\vec{d} = 2\\hat{i} - \\hat{j} + 3\\hat{k}$ m সরে।",
      questions: [
        { label: "ক", q: "কাজ কী?", marks: 1 },
        { label: "খ", q: "$\\vec{F}$ এর মান নির্ণয় করো।", marks: 2 },
        { label: "গ", q: "$\\vec{F}$ এর দ্বারা সম্পাদিত কাজ নির্ণয় করো।", marks: 3 },
        { label: "ঘ", q: "$\\vec{F}$ এর দ্বারা সৃষ্ট টর্ক $\\vec{\\tau} = \\vec{d} \\times \\vec{F}$ বের করো।", marks: 4 },
      ],
      solution: [
        { label: "ক", steps: ["বল ও সরণের ডট গুণফলকে কাজ বলে: $W = \\vec{F} \\cdot \\vec{d}$"] },
        { label: "খ", steps: ["$|\\vec{F}| = \\sqrt{25+9+4} = \\sqrt{38} \\approx 6.16$ N"] },
        { label: "গ", steps: ["$W = \\vec{F}\\cdot\\vec{d} = 10 - 3 - 6 = 1$ J"] },
        {
          label: "ঘ",
          steps: [
            "$\\vec{\\tau} = \\vec{d}\\times\\vec{F} = \\begin{vmatrix} \\hat{i}&\\hat{j}&\\hat{k} \\\\ 2&-1&3 \\\\ 5&3&-2 \\end{vmatrix}$",
            "$= \\hat{i}((-1)(-2)-(3)(3)) - \\hat{j}((2)(-2)-(3)(5)) + \\hat{k}((2)(3)-(-1)(5))$",
            "$= -7\\hat{i} + 19\\hat{j} + 11\\hat{k}$ N·m",
          ],
        },
      ],
    },
  ],
  mcqs: Array.from({ length: 20 }).map((_, i) => ({
    id: `m${i + 1}`,
    q: [
      "$\\hat{i} \\cdot \\hat{j}$ এর মান কত?",
      "$\\hat{i} \\times \\hat{j}$ এর মান কত?",
      "$|\\vec{A}\\times\\vec{B}|$ সর্বোচ্চ হয় কখন?",
      "ডট গুণফল কোন ধরনের রাশি?",
      "স্কেলার ত্রিগুণ গুণফল কোন আকৃতির আয়তন দেয়?",
      "যদি $\\vec{A}\\cdot\\vec{B}=0$, তবে $\\vec{A}$ ও $\\vec{B}$—",
      "$\\vec{A}\\times\\vec{A}$ এর মান—",
      "$\\hat{j}\\times\\hat{k}$ = ?",
      "$3\\hat{i}+4\\hat{j}$ ভেক্টরের মান—",
      "একক ভেক্টরের মান—",
      "$\\vec{A}\\cdot\\vec{B} = |A||B|\\cos\\theta$, $\\theta = ?$",
      "$\\vec{A}\\times\\vec{B}$ কোন দিকে?",
      "নাল ভেক্টরের মান—",
      "$\\hat{k}\\times\\hat{i}$ = ?",
      "$(\\vec{A}+\\vec{B})\\cdot(\\vec{A}-\\vec{B})$ = ?",
      "$\\vec{F}\\cdot\\vec{d}$ কী নির্দেশ করে?",
      "$\\vec{r}\\times\\vec{F}$ কী?",
      "Parallelogram-এর ক্ষেত্রফল = ?",
      "Gradient অপারেটর = ?",
      "Divergence কোন রাশি?",
    ][i],
    options: [
      ["0", "1", "$\\hat{k}$", "$-1$"],
      ["$\\hat{k}$", "0", "1", "$-\\hat{k}$"],
      ["$\\theta=0$", "$\\theta=90°$", "$\\theta=180°$", "$\\theta=45°$"],
      ["ভেক্টর", "স্কেলার", "দুটোই", "কোনোটি নয়"],
      ["সামান্তরিক", "ত্রিভুজ", "Parallelepiped", "Cube"],
      ["সমান্তরাল", "লম্ব", "বিপরীত", "একই"],
      ["$A^2$", "0", "$2A$", "$A$"],
      ["$\\hat{i}$", "$\\hat{j}$", "$\\hat{k}$", "0"],
      ["3", "4", "5", "7"],
      ["0", "1", "$\\infty$", "যেকোনো"],
      ["$A$ ও $B$ মধ্যবর্তী কোণ", "$90°$", "$0°$", "$180°$"],
      ["সমতলে", "লম্ব দিকে", "একই দিকে", "বিপরীতে"],
      ["1", "$\\infty$", "0", "অনির্দিষ্ট"],
      ["$\\hat{j}$", "$-\\hat{j}$", "$\\hat{i}$", "0"],
      ["$A^2-B^2$", "$A^2+B^2$", "0", "$2AB$"],
      ["কাজ", "শক্তি", "ভর", "ত্বরণ"],
      ["টর্ক", "কাজ", "বেগ", "ভর"],
      ["$|\\vec{A}\\times\\vec{B}|$", "$\\vec{A}\\cdot\\vec{B}$", "$AB$", "$A+B$"],
      ["$\\nabla$", "$\\Delta$", "$\\partial$", "$\\Sigma$"],
      ["স্কেলার", "ভেক্টর", "টেনসর", "কোনোটি নয়"],
    ][i],
    answer: [0, 0, 1, 1, 2, 1, 1, 0, 2, 1, 0, 1, 2, 0, 0, 0, 0, 0, 0, 0][i],
    hack: [
      "Same axis dot = 1, different axis = 0।",
      "Right-hand rule: i→j→k cycle।",
      "Cross max at 90°, dot max at 0°।",
      "Dot = Scalar, Cross = Vector। মনে রাখো!",
      "Triple product → volume of box।",
      "Dot = 0 মানে perpendicular, সবসময়।",
      "Any vector × itself = 0, always।",
      "i→j→k→i cycle, opposite হলে negative।",
      "Pythagoras: $\\sqrt{3^2+4^2}=5$ চিনে রাখো।",
      "Unit vector mean magnitude = 1।",
      "θ = angle between, definition।",
      "Cross product ⟂ both vectors, RHR।",
      "Null vector = zero magnitude।",
      "k×i = j (cycle), মনে থাকবে।",
      "$(A+B)(A-B)=A^2-B^2$ algebra।",
      "F·d = Work, scalar quantity।",
      "r×F = Torque, vector।",
      "|A×B| = area of parallelogram।",
      "Nabla ∇ = gradient operator।",
      "Div = scalar, Curl = vector।",
    ][i],
  })),
};