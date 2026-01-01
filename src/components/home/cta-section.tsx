import React from 'react';
import { Button } from '@/components/ui/button';
import { placeholderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

const CtaSection = () => {
  const ctaImage = placeholderImages.find(p => p.id === 'cta-background');

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-card text-card-foreground">
        {ctaImage && (
            <Image
                src={ctaImage.imageUrl}
                alt={ctaImage.description}
                fill
                data-ai-hint={ctaImage.imageHint}
                className="object-cover"
            />
        )}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>
      <div className="relative container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-5xl font-headline font-bold text-white">
          Ready to Experience Authentic Biryani?
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-white/80">
          Order now and get it delivered hot in traditional handis, sealed with flavor and tradition.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
          <Button variant="outline" size="lg" className="bg-transparent text-primary border-2 border-primary hover:bg-primary hover:text-primary-foreground w-full sm:w-auto">
            View Full Menu
          </Button>
          <Button size="lg" className="w-full sm:w-auto">Order Now</Button>
        </div>
        <div className="mt-8">
            <div className="inline-block bg-accent text-accent-foreground font-bold py-2 px-4 rounded-full text-sm">
                First Order: 20% OFF
            </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
