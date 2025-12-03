import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import type { BlogPost } from '@/data/mockData';

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      <Card
        className="overflow-hidden group cursor-pointer h-full flex flex-col"
        data-testid={`card-blog-${post.id}`}
      >
        <div className="relative h-48 overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <Badge className="absolute top-3 left-3" data-testid={`badge-category-${post.id}`}>
            {post.category}
          </Badge>
        </div>
        <CardContent className="p-4 flex flex-col flex-1">
          <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
            <Calendar className="h-4 w-4" />
            <span data-testid={`text-blog-date-${post.id}`}>{post.date}</span>
            <span>by {post.author}</span>
          </div>
          <h3
            className="font-serif text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors"
            data-testid={`text-blog-title-${post.id}`}
          >
            {post.title}
          </h3>
          <p
            className="text-muted-foreground text-sm mb-4 line-clamp-2 flex-1"
            data-testid={`text-blog-excerpt-${post.id}`}
          >
            {post.excerpt}
          </p>
          <Link href={`/blog/${post.id}`} className="inline-flex items-center gap-1 text-primary font-medium text-sm group-hover:gap-2 transition-all" data-testid={`link-blog-read-${post.id}`}>
            Read More
            <ArrowRight className="h-4 w-4" />
          </Link>
        </CardContent>
      </Card>
    </motion.div>
  );
}
