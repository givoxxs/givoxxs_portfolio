export interface Project {
  title: string;
  description: string;
  tags: string[];
  icon: React.ElementType;
  highlight?: boolean;
  repoUrl?: string;
}

export interface Book {
  title: string;
  author: string;
  coverUrl: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: React.ElementType;
}

export interface Experience {
  role: string;
  at: string;
  description: string;
}