export interface SubTopic {
  id: string;
  title: string;
  completed: boolean;
}

export interface Chapter {
  id: string;
  title: string;
  topics: SubTopic[];
}

export interface Subject {
  id: string;
  name: string;
  icon: string; // Lucide icon name or emoji
  chapters: Chapter[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isError?: boolean;
}

export type ViewState = 'dashboard' | 'syllabus' | 'tutor' | 'routine';
