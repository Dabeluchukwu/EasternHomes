import Hero from "@/components/home/Hero";
import StatsBar from "@/components/home/StatsBar";
import PropertyPreview from "@/components/home/PropertyPreview";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Testimonials from "@/components/home/Testimonials";
import CTABanner from "@/components/home/CTABanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <PropertyPreview />
      <WhyChooseUs />
      <Testimonials />
      <CTABanner />
    </>
  );
}