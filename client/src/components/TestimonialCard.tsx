import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';
import type { Testimonial } from '@/data/mockData';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <Card className="h-full" data-testid={`card-testimonial-${testimonial.id}`}>
      <CardContent className="p-6">
        <Quote className="h-8 w-8 text-primary/30 mb-4" />
        <p
          className="text-foreground mb-6 leading-relaxed"
          data-testid={`text-testimonial-comment-${testimonial.id}`}
        >
          {testimonial.comment}
        </p>
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center border-2 border-primary/20">
            <span className="text-primary font-semibold text-lg">
              {testimonial.name.charAt(0)}
            </span>
          </div>
          <div className="flex-1">
            <h4
              className="font-semibold text-foreground"
              data-testid={`text-testimonial-name-${testimonial.id}`}
            >
              {testimonial.name}
            </h4>
            <p
              className="text-muted-foreground text-sm"
              data-testid={`text-testimonial-location-${testimonial.id}`}
            >
              {testimonial.location}
            </p>
          </div>
          <div className="flex gap-0.5">
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-primary text-primary" />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
