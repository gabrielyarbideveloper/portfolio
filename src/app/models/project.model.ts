export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  role: string;
  period: string;
  stack: string[];
  highlights: string[];
  links?: ProjectLink[];
  cover: string;
}
