"use client"

import React, { useEffect } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Carousel, CarouselContent, CarouselItem, CarouselApi } from "@/components/ui/carousel";
import { customerReviews } from '@/lib/data';
import { Star } from 'lucide-react';

const ReviewsSection = () => {
    const [api, setApi] = React.useState<CarouselApi>()

    useEffect(() => {
        if (!api) {
          return
        }
    
        const interval = setInterval(() => {
          if (api.canScrollNext()) {
            api.scrollNext()
          } else {
            api.scrollTo(0)
          }
        }, 5000)
    
        return () => clearInterval(interval)
      }, [api])


  return (
    <section id="reviews" className="py-20 md:py-32 bg-secondary">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary text-center mb-12">
          What Our Customers Say
        </h2>
        <Carousel setApi={setApi} opts={{ align: "start", loop: true }} className="w-full">
          <CarouselContent>
            {customerReviews.map((review) => (
              <CarouselItem key={review.id} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-4">
                  <Card className="h-full bg-background">
                    <CardContent className="p-6 flex flex-col justify-between h-full">
                      <div>
                        <div className="flex items-center mb-4">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`w-5 h-5 ${i < review.rating ? 'text-primary fill-current' : 'text-muted-foreground/50'}`} />
                            ))}
                        </div>
                        <blockquote className="italic text-foreground/90">&quot;{review.quote}&quot;</blockquote>
                      </div>
                      <div className="mt-6 flex items-center">
                        <Avatar>
                          <AvatarImage src={review.avatarUrl} alt={review.name} />
                          <AvatarFallback>{review.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="ml-4">
                          <p className="font-semibold font-headline">{review.name}</p>
                          <p className="text-sm text-muted-foreground">{review.location}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};

export default ReviewsSection;
