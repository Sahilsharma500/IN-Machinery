export interface Author {
  name: string;
  role: string;
  image: string;
  company?: string;
  quote?: string; // Used for "Industry Voices" profile cards
}

export type CategorySlug = 'cnc-machining' | 'pcb-electronics' | 'automation' | 'made-in-india';

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
}

export interface Article {
  slug: string;
  title: string;
  category: CategorySlug;
  author: string;
  authorRole: string;
  authorImage: string;
  date: string;
  excerpt: string;
  coverImage: string;
  tags: string[];
  featured?: boolean;
  secondaryFeatured?: boolean;
  readTime: string;
  content: string;
}

export interface IndustrialEvent {
  title: string;
  date: string;
  location: string;
  description: string;
  status: 'upcoming' | 'past';
  link: string;
}
