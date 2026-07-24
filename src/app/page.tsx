import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import ExploitsSection from "@/components/home/ExploitsSection";
import DisciplinesSection from "@/components/home/DisciplinesSection";
import GoalsSection from "@/components/home/GoalsSection";
import ImpactSection from "@/components/home/ImpactSection";
import GallerySection from "@/components/home/GallerySection";
import SocialFeedSection from "@/components/home/SocialFeedSection";
import CurrentSupportersSection from "@/components/home/CurrentSupportersSection";
import WhyPartnerSection from "@/components/home/WhyPartnerSection";
import CTASection from "@/components/home/CTASection";
import PageWrapper from "@/components/layout/PageWrapper";

export default function Home() {
  return (
    <PageWrapper>
      <main className="min-h-screen bg-[#16140F]">
        <Header />
        <HeroSection />
        <StatsSection />
        <ExploitsSection />
        <DisciplinesSection />
        <GoalsSection />
        <ImpactSection />
        <GallerySection />
        <SocialFeedSection />
        <CurrentSupportersSection />
        <WhyPartnerSection />
        <CTASection />
        <Footer />
      </main>
    </PageWrapper>
  );
}
