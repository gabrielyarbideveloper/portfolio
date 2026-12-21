export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProjectSection {
  title: string;
  body: string;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  role: string;
  period: string;
  stack: string[];
  highlights: string[];
  sections: ProjectSection[];
  cover: ProjectImage;
  screenshot?: ProjectImage;
  links?: ProjectLink[];
  featured?: boolean;
}
