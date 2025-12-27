export enum PageView {
  TOP = 'TOP',
  INTERVIEWS = 'INTERVIEWS',
  TRAINING = 'TRAINING',
  ENTRY = 'ENTRY'
}

export interface InterviewProfile {
  id: number;
  name: string;
  role: string;
  image: string;
  quote: string;
  description: string;
}

export interface TrainingStep {
  title: string;
  duration: string;
  description: string;
  iconType: 'book' | 'users' | 'award';
}
