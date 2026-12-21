export interface WorkExperience {
  role: string;
  company: string;
  context?: string;
  period: string;
  location: string;
  highlights: string[];
  stack: string[];
  projectSlug?: string;
  current?: boolean;
}
