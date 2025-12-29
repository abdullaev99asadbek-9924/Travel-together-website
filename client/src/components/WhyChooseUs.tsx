import { Building2, Globe, Settings, MessageCircle, LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { whyChooseUs, companyInfo } from '@/data/mockData';
import { motion } from 'framer-motion';

const iconMap: Record<string, LucideIcon> = {
  Building2,
  Globe,
  Settings,
  MessageCircle
};

export default function WhyChooseUs() {
  return (
    <section className="py-16 px-4" data-testid="section-why-choose-us">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-why-title">
            Why Travel With {companyInfo.name}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto" data-testid="text-why-subtitle">
            We are dedicated to creating unforgettable travel experiences that go beyond the ordinary
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseUs.map((item, index) => {
            const Icon = iconMap[item.icon] || Building2;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center h-full hover-elevate" data-testid={`card-why-${item.id}`}>
                  <CardContent className="p-6">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3
                      className="font-semibold text-lg text-foreground mb-2"
                      data-testid={`text-why-title-${item.id}`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="text-muted-foreground text-sm"
                      data-testid={`text-why-desc-${item.id}`}
                    >
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
