import React from 'react';
import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { biryaniVariants } from '@/lib/data';
import { placeholderImages } from '@/lib/placeholder-images';
import { Flame } from 'lucide-react';

const SpecialtiesSection = () => {
  return (
    <section id="menu" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
          Our Signature Biryanis
        </h2>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {biryaniVariants.map((biryani) => {
              const image = placeholderImages.find(p => p.id === biryani.imageId);
              return (
                <CarouselItem key={biryani.id} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="overflow-hidden group hover:shadow-2xl transition-shadow duration-300 bg-secondary/30 border-border/50">
                      <CardContent className="p-0">
                        {image && (
                          <div className="overflow-hidden">
                             <Image
                                src={image.imageUrl}
                                alt={biryani.name}
                                width={600}
                                height={400}
                                data-ai-hint={image.imageHint}
                                className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out"
                              />
                          </div>
                        )}
                        <div className="p-6">
                          <h3 className="text-xl font-bold text-foreground/90">{biryani.name}</h3>
                          <p className="text-sm text-muted-foreground mb-3">{biryani.type}</p>
                          <p className="text-sm h-14 text-muted-foreground">{biryani.description}</p>
                          <div className="my-4 flex flex-wrap gap-2">
                            {biryani.ingredients.map((ingredient, i) => (
                              <div key={i} className="flex items-center gap-1.5 text-xs bg-background/50 text-foreground/80 px-2 py-1 rounded-full border border-border/50">
                                <Flame className="w-3 h-3 text-primary" />
                                <span>{ingredient}</span>
                              </div>
                            ))}
                          </div>
                          <div className="flex justify-between items-center mt-4">
                            <p className="text-lg font-bold text-primary">₹{biryani.price}</p>
                            <Button size="sm">Add to Cart</Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
};

export default SpecialtiesSection;
