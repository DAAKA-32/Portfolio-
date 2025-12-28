import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import ExploitsSection from "@/components/home/ExploitsSection";
import DisciplinesSection from "@/components/home/DisciplinesSection";
import GoalsSection from "@/components/home/GoalsSection";
import WhyPartnerSection from "@/components/home/WhyPartnerSection";
import CTASection from "@/components/home/CTASection";
import PageWrapper from "@/components/layout/PageWrapper";

export default function Home() {
  return (
    <PageWrapper>
      <main className="min-h-screen bg-[#09090B]">
        <Header />
        <HeroSection />
        <StatsSection />
        <ExploitsSection />
        <GoalsSection />
        <DisciplinesSection />
        <WhyPartnerSection />
        <CTASection />
        <Footer />
      </main>
    </PageWrapper>
  );
}
