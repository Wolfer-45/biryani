"use client";

import React, { useRef, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useFrameAnimation } from "@/hooks/use-frame-animation";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const FRAME_COUNT = 189;
const getFrameUrl = (frame: number) =>
  `https://raw.githubusercontent.com/Wolfer-45/biryanibykillotry/main/biryani-frames/hero/frame_${String(
    frame
  ).padStart(3, "0")}.webp`;


const LoadingScreen = ({ progress }: { progress: number }) => (
  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-background">
    <div className="text-center">
      <h2 className="text-3xl font-bold text-primary mb-2">Biryani By Kilo</h2>
      <p className="text-muted-foreground mb-6">Heating up the handi...</p>
      <Progress value={progress} className="w-64 mx-auto" />
      <p className="text-sm mt-2 text-muted-foreground">{Math.round(progress)}%</p>
    </div>
  </div>
);

const HeroSection = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { progress, isLoaded } = useFrameAnimation(canvasRef, FRAME_COUNT, getFrameUrl);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (isLoaded) {
      // Minimum display time for branding
      const timer = setTimeout(() => {
        setIsReady(true);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isLoaded]);

  return (
    <section id="home" className="relative h-[200vh] overflow-hidden bg-background">
      <div className={cn("fixed inset-0 z-30 transition-opacity duration-1000", isReady ? "opacity-0 pointer-events-none" : "opacity-100")}>
        <LoadingScreen progress={progress} />
      </div>
      
      <canvas ref={canvasRef} className="sticky top-0 left-0 w-full h-screen object-cover" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-full">
        <div className="relative flex h-full items-center justify-center text-center text-white">
            <div className="max-w-3xl mx-auto px-4">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-2xl">
                COOKED IN HANDI
            </h1>
            <p className="mt-4 text-lg md:text-xl text-white/90 drop-shadow-lg">
                Authentic flavors sealed with tradition
            </p>
            <p className="mt-6 max-w-xl mx-auto text-base md:text-lg text-white/80">
                Experience India&apos;s most authentic biryani, slow-cooked in traditional handis and delivered fresh to your doorstep.
            </p>
            <div className="mt-10 flex justify-center gap-4">
                <Button variant="outline" size="lg" className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                Explore Menu
                </Button>
                <Button size="lg">Order Now</Button>
            </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
