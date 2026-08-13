export type TemplateCategory =
  | 'Business'
  | 'Restaurant'
  | 'Portfolio'
  | 'Beauty'
  | 'Real Estate'
  | 'Wedding';

export interface WebsiteTemplate {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  category: TemplateCategory;
  description: string;
  shortDescription: string;
  previewImage: string;
  galleryImages: string[];
  demoUrl: string;
  startingPrice: number;
  features: string[];
  technologies: string[];
  tags: string[];
  featured: boolean;
  faq: { question: string; answer: string }[];
}
