import { Testimonial, Project } from './types';

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah MacGillivary',
    location: 'Halifax Peninsula',
    quote: 'The team was incredibly professional. They treated our property with such care, and the site was spotless when they left. It really did feel like a surgical operation.',
    rating: 5
  },
  {
    id: '2',
    name: 'David Henderson',
    location: 'Dartmouth',
    quote: 'Responsive, insured, and certified. These guys are the gold standard for tank removal in NS. I wouldn’t trust anyone else with such a high-risk job.',
    rating: 5
  },
  {
    id: '3',
    name: 'Janet Ross',
    location: 'Bedford',
    quote: 'Excellent communication from start to finish. The free quote was accurate, and the timeline was perfectly followed. Peace of mind guaranteed.',
    rating: 5
  }
];

export const projects: Project[] = [
  {
    id: '1',
    title: 'Peninsula Tank Upgrade',
    description: 'Removed a 40-year-old basement tank and installed a modern double-walled safety tank.',
    beforeImage: 'https://images.unsplash.com/photo-1516515429572-1f9976a0bccd?q=80&w=800&auto=format&fit=crop', // Rusty context
    afterImage: 'https://images.unsplash.com/photo-1590486803833-ffc6f700438c?q=80&w=800&auto=format&fit=crop' // Clean metal
  },
  {
    id: '2',
    title: 'Exterior Oil Removal',
    description: 'Clean excavation and removal of an underground storage tank with soil remediation.',
    beforeImage: 'https://images.unsplash.com/photo-1532155297171-3ad198c67913?q=80&w=800&auto=format&fit=crop', // Construction pit
    afterImage: 'https://images.unsplash.com/photo-1589939705384-5185138a04b4?q=80&w=800&auto=format&fit=crop' // Clean yard
  },
  {
    id: '3',
    title: 'Industrial Remediation',
    description: 'Hazardous material containment and safe transport from a light commercial site.',
    beforeImage: 'https://images.unsplash.com/photo-1541888941255-2964c58d2039?q=80&w=800&auto=format&fit=crop', // Construction/Crew
    afterImage: 'https://images.unsplash.com/photo-1503387762-592dea58f230?q=80&w=800&auto=format&fit=crop' // Clean architecture
  }
];
