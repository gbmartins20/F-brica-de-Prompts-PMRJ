export interface PromptRequest {
  subject: string;
  topic: string;
}

export interface GeneratedData {
  subtopics: string;
  finalPrompt: string;
}

export enum AppStatus {
  IDLE = 'IDLE',
  GENERATING_SUBTOPICS = 'GENERATING_SUBTOPICS',
  ASSEMBLING = 'ASSEMBLING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}