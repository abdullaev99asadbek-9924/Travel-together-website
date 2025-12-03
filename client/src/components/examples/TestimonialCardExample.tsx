import TestimonialCard from '../TestimonialCard';
import { testimonials } from '@/data/mockData';

export default function TestimonialCardExample() {
  return <TestimonialCard testimonial={testimonials[0]} />;
}
