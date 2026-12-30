export type NavTab = 'overview' | 'prompt-team' | 'sessions' | 'troubleshoot' | 'checklist';

export type SessionId = '4' | '5' | '6' | '7';

export interface ArchiveDesignCard {
  role: string;
  siteName: string;
  schoolLevel: string;
  subject: string;
  themeMood: string;
  adminEmail: string;
  repoName: string;
  vercelUrl: string;
  firebaseProjectId: string;
  initialItems: string;
}

export interface GeneratedPrompts {
  samReview: string;
  jennyReview: string;
  willReview: string;
  prompt1: string;
  prompt2: string;
  prompt3: string;
  generatedAt: string;
}

export interface ReflectionNotes {
  biggestShift: string;
  nextSemesterAction: string;
  startDate: string;
}

export interface WorkshopState {
  designCard: ArchiveDesignCard;
  workOrderText: string;
  generatedPrompts: GeneratedPrompts | null;
  completedStepIds: string[];
  firebaseConfigRaw: string;
  reflection: ReflectionNotes;
}

export interface ExternalToolInfo {
  id: string;
  name: string;
  metaphor: string;
  sessionLabel: string;
  purpose: string;
  preCheck: string;
  url: string;
  actionLabel: string;
}

export interface SessionStepItem {
  id: string;
  actor: 'user' | 'ai' | 'both';
  title: string;
  summary: string;
  details: string[];
  toolLink?: {
    label: string;
    url: string;
  };
  tip?: string;
}
