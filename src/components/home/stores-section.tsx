import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { storeLocations } from '@/lib/data';
import { MapPin, Phone, Clock, Compass } from 'lucide-react';

const StoresSection = () => {
  return (
    <section id="stores" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
          Find Us Near You
        </h2>
        <Accordion type="single" collapsible className="w-full max-w-4xl mx-auto">
          {Object.entries(storeLocations).map(([city, stores]) => (
            <AccordionItem key={city} value={city} className="border-border/50">
              <AccordionTrigger className="text-xl hover:text-primary hover:no-underline">
                <div className="flex items-center gap-3">
                  <MapPin className="w-6 h-6 text-primary" />
                  {city} ({stores.length} locations)
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="grid md:grid-cols-2 gap-6 pt-4">
                  {stores.map((store, index) => (
                    <Card key={index} className="bg-secondary/30 border-border/50">
                      <CardContent className="p-6 space-y-3">
                        <h3 className="font-bold">{store.name}</h3>
                        <p className="text-sm text-muted-foreground flex items-start gap-2">
                          <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                          <span>{store.address}</span>
                        </p>
                        <p className="text-sm text-muted-foreground flex items-center gap-2">
                          <Phone className="w-4 h-4 shrink-0" />
                          <span>{store.phone}</span>
                        </p>
                        <p className="text-sm text-muted-foreground flex items-center gap-2">
                          <Clock className="w-4 h-4 shrink-0" />
                          <span>{store.hours}</span>
                        </p>
                        <div className="flex gap-2 pt-2">
                          <Button size="sm" variant="outline">
                            <Compass className="w-4 h-4 mr-2" />
                            Get Directions
                          </Button>
                          <Button size="sm">Order Now</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default StoresSection;
