import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { features } from '@/lib/data';
import * as Icons from '@/components/icons';

const WhyChooseUsSection = () => {
  return (
    <section id="features" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
          Why Choose Biryani By Kilo?
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = Icons[feature.icon as keyof typeof Icons] || Icons.HandiIcon;
            return (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow bg-secondary/30 border-border/50">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 p-4 rounded-full w-20 h-20 flex items-center justify-center mb-4">
                     <IconComponent className="h-10 w-10 text-primary" />
                  </div>
                  <CardTitle className="text-foreground/90">{feature.title}</CardTitle>
                  <CardDescription className="pt-2 text-muted-foreground">{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
