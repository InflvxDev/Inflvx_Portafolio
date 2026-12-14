export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  id: string;
  title: string;
  group: 'ohi' | 'publico' | 'academico';
  platform: 'Web' | 'Móvil' | 'Escritorio' | 'Script';
  description: string;
  tags: string[];
  images: ProjectImage[];
  coverPosition: string;
  isNew?: boolean;
  web?: string;
  repo?: string;
}

export interface Experience {
  company: string;
  position: string;
  start: { year: number; month: string };
  end: { year: number; month: string } | null;
  description: string;
  technologies: string[];
  tools?: string[];
  achievements: { text: string; projectId?: string }[];
}
