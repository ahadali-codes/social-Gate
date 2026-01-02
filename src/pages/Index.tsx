import { lazy, Suspense } from "react";
import ProfileCard from "@/components/ProfileCard";
import SocialLinks from "@/components/SocialLinks";
import CallButton from "@/components/CallButton";

const FloatingParticles = lazy(() => import("@/components/FloatingParticles"));

const Index = () => {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-4 py-10 overflow-hidden relative">
      {/* Floating Particles Background - Lazy loaded */}
      <Suspense fallback={null}>
        <FloatingParticles />
      </Suspense>

      {/* Simplified ambient background gradient */}
      <div className="fixed inset-0 pointer-events-none">
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            background: 'radial-gradient(ellipse 80% 50% at 50% 50%, hsl(var(--copper) / 0.08) 0%, transparent 60%)',
          }}
        />
      </div>


      {/* Main Card Container */}
      <article className="card-container relative w-full max-w-md rounded-3xl p-8 md:p-10 border border-border/30 z-10 animate-fade-up">
        {/* Simplified top glow line */}
        <div className="absolute inset-x-0 -top-px h-px overflow-hidden">
          <div 
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(90deg, transparent 0%, hsl(var(--copper) / 0.4) 50%, transparent 100%)',
            }}
          />
        </div>

        <div className="relative z-10 flex flex-col items-center gap-8">
          {/* Profile Section */}
          <header>
            <ProfileCard />
          </header>

          {/* Social Links Section */}
          <nav className="w-full" aria-label="Social media links">
            <SocialLinks />
          </nav>

          {/* Simplified Divider */}
          <div className="w-full h-px relative">
            <div className="absolute inset-0 bg-border/30" />
            <div 
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-copper/60"
            />
          </div>

          {/* Call to Action */}
          <section className="w-full">
            <CallButton />
          </section>
        </div>
      </article>

    </main>
  );
};

export default Index;