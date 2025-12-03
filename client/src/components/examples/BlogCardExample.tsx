import BlogCard from '../BlogCard';
import { blogPosts } from '@/data/mockData';

export default function BlogCardExample() {
  return <BlogCard post={blogPosts[0]} />;
}
