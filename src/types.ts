export interface Testimonial {
  id: string;
  name: string;
  location: string;
  quote: string;
  rating: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  beforeImage: string;
  afterImage: string;
}

export interface TrustBadge {
  id: string;
  name: string;
  image: string;
}
