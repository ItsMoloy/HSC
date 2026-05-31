import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import type { ChaptersRow, MCQsRow, CreativeQuestionsRow } from '@/lib/supabase';

export function useChapterData(chapterId: string) {
  const chapterQuery = useQuery({
    queryKey: ['chapter', chapterId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('chapters')
        .select('*')
        .eq('id', chapterId)
        .single();
      
      if (error) throw error;
      return data as ChaptersRow;
    },
  });

  const mcqsQuery = useQuery({
    queryKey: ['mcqs', chapterId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('mcqs')
        .select('*')
        .eq('chapter_id', chapterId);
      
      if (error) throw error;
      return data as MCQsRow[];
    },
    enabled: !!chapterId,
  });

  const creativeQuestionsQuery = useQuery({
    queryKey: ['creative-questions', chapterId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('creative_questions')
        .select('*')
        .eq('chapter_id', chapterId);
      
      if (error) throw error;
      return data as CreativeQuestionsRow[];
    },
    enabled: !!chapterId,
  });

  const userProgressQuery = useQuery({
    queryKey: ['user-progress', chapterId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('user_progress')
        .select('*')
        .eq('chapter_id', chapterId)
        .single();
      
      if (error && error.code !== 'PGRST116') throw error;
      return data;
    },
    enabled: !!chapterId,
  });

  return {
    chapter: chapterQuery.data,
    mcqs: mcqsQuery.data,
    creativeQuestions: creativeQuestionsQuery.data,
    userProgress: userProgressQuery.data,
    isLoading: chapterQuery.isLoading || mcqsQuery.isLoading || creativeQuestionsQuery.isLoading,
    error: chapterQuery.error || mcqsQuery.error || creativeQuestionsQuery.error,
  };
}
