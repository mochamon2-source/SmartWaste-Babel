export type View = 
  | 'home' 
  | 'login' 
  | 'register' 
  | 'dashboard' 
  | 'payment' 
  | 'simulation'
  | 'programs'
  | 'pricing'
  | 'testimonials'
  | 'contact'
  | 'services';

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface WasteProduct {
  id: string;
  name: string;
  price: number;
  unit: string;
  image: string;
  category: 'plastic' | 'paper' | 'metal' | 'organic';
}

export interface Program {
  id: string;
  title: string;
  description: string;
  icon: string;
  schedule?: string;
  duration?: string;
  location?: string;
  curriculum?: string[];
  audience?: string;
}

export interface PartnerType {
  id: string;
  title: string;
  description: string;
  icon: string;
  collaborationValue?: string;
  howItWorks?: string[];
}
