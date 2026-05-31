import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export type Database = {
  public: {
    Tables: {
      subjects: {
        Row: {
          id: string;
          name: string;
          slug: string;
          emoji: string;
          bn_name: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          emoji: string;
          bn_name: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          emoji?: string;
          bn_name?: string;
          created_at?: string;
        };
      };
      chapters: {
        Row: {
          id: string;
          subject_id: string;
          name: string;
          slug: string;
          bn_name: string;
          weight: number;
          status: 'free' | 'locked' | 'coming-soon';
          created_at: string;
        };
        Insert: {
          id?: string;
          subject_id: string;
          name: string;
          slug: string;
          bn_name: string;
          weight: number;
          status?: 'free' | 'locked' | 'coming-soon';
          created_at?: string;
        };
        Update: {
          id?: string;
          subject_id?: string;
          name?: string;
          slug?: string;
          bn_name?: string;
          weight?: number;
          status?: 'free' | 'locked' | 'coming-soon';
          created_at?: string;
        };
      };
      mcqs: {
        Row: {
          id: string;
          chapter_id: string;
          question: string;
          options: string[];
          correct_index: number;
          explanation: string | null;
          shortcut_hack: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          chapter_id: string;
          question: string;
          options: string[];
          correct_index: number;
          explanation?: string | null;
          shortcut_hack?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          chapter_id?: string;
          question?: string;
          options?: string[];
          correct_index?: number;
          explanation?: string | null;
          shortcut_hack?: string | null;
          created_at?: string;
        };
      };
      creative_questions: {
        Row: {
          id: string;
          chapter_id: string;
          question: string;
          marks: number;
          solution: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          chapter_id: string;
          question: string;
          marks: number;
          solution: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          chapter_id?: string;
          question?: string;
          marks?: number;
          solution?: string;
          created_at?: string;
        };
      };
      user_progress: {
        Row: {
          id: string;
          user_id: string;
          chapter_id: string;
          mcq_score: number;
          cq_score: number;
          known_topics: string[];
          last_studied: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          chapter_id: string;
          mcq_score?: number;
          cq_score?: number;
          known_topics?: string[];
          last_studied?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          chapter_id?: string;
          mcq_score?: number;
          cq_score?: number;
          known_topics?: string[];
          last_studied?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
};

export type Tables = Database['public']['Tables'];
export type SubjectsRow = Tables['subjects']['Row'];
export type ChaptersRow = Tables['chapters']['Row'];
export type MCQsRow = Tables['mcqs']['Row'];
export type CreativeQuestionsRow = Tables['creative_questions']['Row'];
export type UserProgressRow = Tables['user_progress']['Row'];
