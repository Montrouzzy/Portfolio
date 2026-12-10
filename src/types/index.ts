export interface Media { src: string; alt: string; }
export interface Project {
  id: string; category: string; title: string; summary: string; role: string;
  situation: string; task: string; actions: string; result: string;
  skills: string[]; technologies: string[]; plannedTechnologies: string[];
  repository: string; screenshots: Media[];
}
export interface Certificate extends Media { title: string; issuer?: string; date?: string; }
export interface Review { text: string; author: string; position: string; }
export interface Contact { label: string; url: string; }
