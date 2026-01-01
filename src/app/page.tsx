import Header from "@/components/layout/header";
import HeroSection from "@/components/home/hero-section";
import BrandStorySection from "@/components/home/brand-story-section";
import SpecialtiesSection from "@/components/home/specialties-section";
import WhyChooseUsSection from "@/components/home/why-choose-us-section";
import StoresSection from "@/components/home/stores-section";
import ReviewsSection from "@/components/home/reviews-section";
import FaqSection from "@/components/home/faq-section";
import CtaSection from "@/components/home/cta-section";
import Footer from "@/components/layout/footer";
import BackToTopButton from "@/components/layout/back-to-top-button";
import ScrollProgressBar from "@/components/layout/scroll-progress-bar";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <BrandStorySection />
        <SpecialtiesSection />
        <WhyChooseUsSection />
        <StoresSection />
        <ReviewsSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
      <BackToTopButton />
      <ScrollProgressBar />
    </div>
  );
}
