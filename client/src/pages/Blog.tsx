import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BlogCard from '@/components/BlogCard';
import TripInquiryModal from '@/components/TripInquiryModal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { blogPosts } from '@/data/mockData';
import { motion } from 'framer-motion';

export default function Blog() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background" data-testid="page-blog">
      <Navbar onInquiryClick={() => setModalOpen(true)} />

      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl font-bold text-foreground mb-4" data-testid="text-blog-page-title">
            Travel Blog
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto" data-testid="text-blog-page-subtitle">
            Tips, guides, and stories from the Silk Road. Stay inspired for your next adventure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <BlogCard post={post} />
            </motion.div>
          ))}
        </div>
      </main>

      <Footer />
      <WhatsAppButton />
      <TripInquiryModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}
