export interface MediaItem {
  id: string;
  title: string;
  artist: string; // Author, Director, or Musician
  cover: string;
  type: 'book' | 'movie' | 'music';
  description?: string;
  link?: string; // For download or view
  rating?: number;
}

export interface PodcastEpisode {
  id: string;
  title: string;
  date: string;
  duration: string;
  description: string;
  cover: string;
  audioUrl?: string;
}

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  cover: string;
  url: string; // NAS link
}

// 新增：研究课题候选项（用于开题思维链路）
export interface ResearchCandidate {
  id: string;
  topic: string;
  status: 'selected' | 'discarded' | 'backup';
  feasibility: number; // 0-100
  analysis: string; // 可行性分析
  backgroundDoc: string; // 综述文件名
}

export interface ResearchIdea {
  id: string;
  title: string;
  tag: string;
  status: 'pool' | 'filtering' | 'target';
  feasibility: number;
  notes: string;
}

export interface ResearchPaper {
  id?: string;
  title: string;
  category: 'review' | 'clinical' | 'methodology';
  path: string;
}

export interface GraduateMilestone {
  id: string;
  stage: 'proposal' | 'midterm' | 'defense';
  title: string;
  date: string;
  description: string;
  // 仅开题阶段有备选方案
  candidates?: ResearchCandidate[]; 
  // 通用文档链接
  documents: { name: string; url: string; type: 'pdf' | 'data' | 'folder' }[];
}

// 新增：临床资料资源
export interface ClinicalResource {
  id: string;
  category: 'textbook' | 'guideline' | 'drug' | 'personal_notes';
  title: string;
  author?: string;
  format: string; // PDF, EPUB, DOCX
  size: string;
  nasPath: string; // NAS路径
}

export interface MessageNote {
  id: string;
  author: string;
  content: string;
  date: string;
  color: string;
  rotation: number;
  x?: number;
  y?: number;
}

export enum SectionId {
  HERO = 'hero',
  ACADEMIC = 'academic',
  PODCAST = 'podcast',
  LIBRARY = 'library',
  PHOTOGRAPHY = 'photography',
  MESSAGE_BOARD = 'message-board',
}