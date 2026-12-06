export type RoutePath =
  | '/'
  | '/okullar'
  | '/sertifikalar'
  | '/is-deneyimi'
  | '/projeler'
  | '/iletisim'
  | '/cv'
  | '/gelecek-planlarim'
  | '/hobilerim';

export type SkillLevel =
  | 'Başlangıç Seviyesi'
  | 'Proje Deneyimi'
  | 'Gelişim Aşamasında'
  | 'İlgi Alanı';

export interface SkillItem {
  name: string;
  level: SkillLevel;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'code' | 'brain' | 'gamepad' | 'palette' | 'wrench' | 'users';
  items: SkillItem[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  statusNote?: string;
  description: string[];
  schoolImage: string | null;
  diplomaImage: string | null;
  diplomaTitle: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  description: string;
  imageUrl: string | null;
  documentUrl: string | null;
  downloadFileName?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  status: string;
  description: string[];
  highlights: string[];
  companyLogo: string | null;
  workplacePhotos: string[];
}

export interface ProjectLayerDoc {
  file: string;
  layer: string;
  summary: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  category: string;
  status: string;
  published: boolean;
  featured?: boolean;
  description: string[];
  technologies: string[];
  highlights: string[];
  imageUrl: string | null;
  demoUrl?: string;
  zipUrl?: string;
  zipFileName?: string;
  sourceLayers?: ProjectLayerDoc[];
}

export interface RoadmapHorizon {
  id: string;
  title: string;
  subtitle: string;
  horizonLabel: string;
  goals: string[];
}

export interface HobbyItem {
  id: string;
  title: string;
  description: string;
  iconName: 'cpu' | 'sparkles' | 'gamepad' | 'music' | 'globe' | 'languages' | 'video';
  accentClass: string;
}
