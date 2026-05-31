// src/lib/types.ts
export type Subject = {
  id: string;
  name: string;
  slug: string;
  icon: string;
  color: string;
};

export type Chapter = {
  id: string;
  subjectId: string;
  name: string;
  slug: string;
  isFree: boolean;
  totalMarks: number;
};

export type Topic = {
  id: string;
  name: string;
  weightage: number;        // পরীক্ষায় আসার সম্ভাবনা (%)
  frequency: number;        // গত ৫ বছরে কতবার এসেছে
};

export type CreativeQuestion = {
  id: string;
  chapterId: string;
  question: string;
  marks: number;
  solution: string;         // HTML + LaTeX supported
};

export type MCQ = {
  id: string;
  chapterId: string;
  question: string;
  options: string[];
  correctIndex: number;
  shortcutHack?: string;
  explanation?: string;
};

export type UserProgress = {
  chapterId: string;
  knownTopics: string[];
  mcqScore: number;
  lastStudied: Date;
};