
export interface NavItem {
  label: string;
  href: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  status?: 'on-track' | 'at-risk' | 'off-track';
  tag?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  stars?: number;
}

export interface PricingPlan {
  name: string;
  price: string;
  interval: string;
  description: string;
  features: string[];
  cta: string;
  isPopular?: boolean;
}
