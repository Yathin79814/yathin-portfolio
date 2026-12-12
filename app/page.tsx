import { GlobalSpaceCanvas } from "@/components/GlobalSpaceCanvas";
import { Preloader } from "@/components/Preloader";
import { Hero } from "@/components/Hero";
import { WordMarquee } from "@/components/WordMarquee";
import { ToolMarquee } from "@/components/ToolMarquee";
import { Services } from "@/components/Services";
import { Pricing } from "@/components/Pricing";
import { LatestWork } from "@/components/LatestWork";
import { Testimonials } from "@/components/Testimonials";
import { WorkVideos } from "@/components/WorkVideos";
import { UGCVideos } from "@/components/UGCVideos";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Achievements } from "@/components/Achievements";
import { Experience } from "@/components/Experience";
import { CTA } from "@/components/CTA";
import { TopButton } from "@/components/TopButton";

export default function Home() {
  return (
    <main className="relative bg-[#121212] min-h-screen selection:bg-[var(--color-accent)] selection:text-white">
      {/* Futuristic Preloader Curtain */}
      <Preloader />

      {/* Global 3D Space Canvas spanning across all sections */}
      <GlobalSpaceCanvas />

      <Hero />
      <WordMarquee />

      <div className="relative bg-transparent z-20 pt-6 pb-12">
        <ToolMarquee />
        <LatestWork />
        <Testimonials />
        <Services />
        <Pricing />
        <WorkVideos />
        <UGCVideos />
        <About />
        <Experience />
        <Achievements />
        <Skills />
      </div>

      <CTA />
      <TopButton />
    </main>
  );
}
