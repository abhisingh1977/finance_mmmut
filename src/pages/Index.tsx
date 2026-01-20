import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutSection } from "@/components/home/AboutSection";
import { EventsSection } from "@/components/home/EventsSection";
import { ArthavyaSection } from "@/components/home/ArthavyaSection";
import { SponsorsSection } from "@/components/home/SponsorsSection";
import { ContactSection } from "@/components/home/ContactSection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <AboutSection />
      <EventsSection />
      <ArthavyaSection />
      <SponsorsSection />
      <ContactSection />
    </Layout>
  );
};

export default Index;
