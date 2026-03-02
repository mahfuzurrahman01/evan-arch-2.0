export interface Project {
  id: number;
  title: string;
  category: string;
  location: string;
  year: string;
  services: string[];
  description: string;
  image: string;
  gallery: string[];
}

export interface Service {
  id: number;
  number: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: number;
  name: string;
  company: string;
  role: string;
  quote: string;
  rating: number;
}

export interface Article {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: string;
}

export interface Stat {
  value: string;
  numericValue: number;
  label: string;
  suffix: string;
}
