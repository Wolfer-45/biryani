"use client"

import { useEffect, useRef, useState } from 'react';
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { brandStory, brandStats } from "@/lib/data";
import { placeholderImages } from "@/lib/placeholder-images";
import { Users, MapPin, Star } from 'lucide-react';

const statIcons = [Users, MapPin, Star];

const BrandStorySection = () => {
  const imageRef = useRef<HTMLDivElement>(null);
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (imageRef.current) {
        const rect = imageRef.current.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        // Start parallax when the image is in view
        if (rect.top < viewportHeight && rect.bottom > 0) {
          const scrollPercent = (viewportHeight - rect.top) / (viewportHeight + rect.height);
          setParallaxY((scrollPercent - 0.5) * 50); // Adjust multiplier for effect strength
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const storyImage = placeholderImages.find(p => p.id === 'brand-story-handi');

  return (
    <section id="about" className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-5 gap-12 items-center">
          <div className="md:col-span-3">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              {brandStory.headline}
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              {brandStory.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <div className="mt-12 grid sm:grid-cols-3 gap-6">
              {brandStats.map((stat, i) => {
                const Icon = statIcons[i];
                return (
                  <Card key={i} className="p-6 text-center bg-background/50 border-border/50 shadow-lg">
                    <Icon className="h-10 w-10 text-primary mx-auto mb-3"/>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </Card>
                );
              })}
            </div>
          </div>
          <div className="md:col-span-2 h-96 md:h-[32rem] overflow-hidden rounded-lg shadow-2xl" ref={imageRef}>
            {storyImage && (
              <Image
                src={storyImage.imageUrl}
                alt={storyImage.description}
                width={600}
                height={800}
                data-ai-hint={storyImage.imageHint}
                className="w-full h-full object-cover transition-transform duration-300 ease-out"
                style={{ transform: `scale(1.1) translateY(${parallaxY}px)` }}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandStorySection;
