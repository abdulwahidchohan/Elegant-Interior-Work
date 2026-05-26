import { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { siteImages } from "@/lib/site-images";

const studio = siteImages.studio;

export const metadata: Metadata = {
  title: "Studio | Elegant Interior Works",
  description: "About the structural and aesthetic philosophy behind Elegant Interior Works.",
};

export default function StudioPage() {
  return (
    <div className="pt-20 md:pt-32 pb-24 min-h-screen bg-background text-foreground">
      <main className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-20">
        {/* Hero Section: Editorial Title */}
        <section className="mb-32">
          <div className="grid grid-cols-12 gap-8">
            <Reveal className="col-span-12 md:col-span-10">
              <span className="font-body uppercase tracking-[0.2em] text-xs text-primary mb-4 block font-bold">OUR ETHOS</span>
              <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tighter text-foreground leading-[0.9] mb-12">
                Purity of Form.<br />Honesty of Material.
              </h1>
            </Reveal>
            <Reveal className="col-span-12 md:col-start-7 md:col-span-5" delay={0.12}>
              <p className="text-lg text-muted-foreground leading-relaxed font-body">
                Founded on the belief that spaces should be both felt and inhabited, ELEGANT INTERIOR WORKS operates at the intersection of architectural discipline and emotional resonance. We strip away the superfluous to reveal the inherent character of every site.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Asymmetric Gallery */}
        <section className="mb-48">
          <div className="grid grid-cols-12 gap-8">
            <Reveal className="col-span-12 md:col-span-7 bg-surface h-[280px] sm:h-[420px] md:h-[600px] overflow-hidden">
              <img 
                className="w-full h-full object-cover" 
                alt="Minimalist architectural interior with raw concrete walls" 
                src={studio.galleryPrimary} 
              />
            </Reveal>
            <Reveal className="col-span-12 md:col-span-5 md:mt-32 bg-surface h-[240px] sm:h-[360px] md:h-[450px] overflow-hidden" delay={0.1}>
              <img 
                className="w-full h-full object-cover" 
                alt="Close-up of high-end interior textures" 
                src={studio.gallerySecondary} 
              />
            </Reveal>
          </div>
        </section>

        {/* Team Section */}
        <section className="bg-surface py-16 md:py-32 px-5 sm:px-8 lg:px-20 -mx-5 sm:-mx-8 lg:-mx-20">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-20">
            <div className="grid grid-cols-12 mb-24">
              <Reveal className="col-span-12 md:col-span-4">
                <span className="font-body uppercase tracking-[0.2em] text-xs text-primary mb-4 block font-bold">THE PRACTICE</span>
                <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight text-foreground">Visionaries behind the monolith.</h2>
              </Reveal>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              {/* Member 1 */}
              <Reveal className="group border-b pb-8 md:border-b-0 border-border" delay={0.02}>
                <div className="bg-background aspect-[4/5] mb-8 overflow-hidden">
                  <img 
                    className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0" 
                    alt="Professional portrait of Elena Moretti" 
                    src={studio.elenaMoretti} 
                  />
                </div>
                <h3 className="font-display font-bold text-xl mb-1">Elena Moretti</h3>
                <p className="font-body uppercase tracking-widest text-xs text-muted-foreground font-bold">Principal Designer</p>
              </Reveal>
              
              {/* Member 2 */}
              <Reveal className="group md:mt-12 border-b pb-8 md:border-b-0 border-border" delay={0.08}>
                <div className="bg-background aspect-[4/5] mb-8 overflow-hidden">
                  <img 
                    className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0" 
                    alt="Professional portrait of Marcus Thorne" 
                    src={studio.marcusThorne} 
                  />
                </div>
                <h3 className="font-display font-bold text-xl mb-1">Marcus Thorne</h3>
                <p className="font-body uppercase tracking-widest text-xs text-muted-foreground font-bold">Lead Architect</p>
              </Reveal>
              
              {/* Member 3 */}
              <Reveal className="group md:mt-24" delay={0.14}>
                <div className="bg-background aspect-[4/5] mb-8 overflow-hidden">
                  <img 
                    className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0" 
                    alt="Professional portrait of Sophie Chen" 
                    src={studio.sophieChen} 
                  />
                </div>
                <h3 className="font-display font-bold text-xl mb-1">Sophie Chen</h3>
                <p className="font-body uppercase tracking-widest text-xs text-muted-foreground font-bold">Director of Materials</p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Global Reach Section */}
        <section className="py-16 md:py-48 mb-[-6rem]">
          <div className="grid grid-cols-12 items-center gap-8">
            <Reveal className="col-span-12 md:col-span-5 mb-16 md:mb-0 pr-8">
              <span className="font-body uppercase tracking-[0.2em] text-xs text-primary mb-4 block font-bold">GLOBAL REACH</span>
              <h2 className="font-display font-black text-4xl md:text-5xl tracking-tighter mb-12">A presence across the world's design capitals.</h2>
              <div className="space-y-8">
                <div className="border-b border-border pb-4">
                  <h4 className="font-display font-bold text-lg mb-2">New York</h4>
                  <p className="text-muted-foreground text-sm font-body">112 Hudson Street, Tribeca</p>
                </div>
                <div className="border-b border-border pb-4">
                  <h4 className="font-display font-bold text-lg mb-2">Milan</h4>
                  <p className="text-muted-foreground text-sm font-body">Via Monte Napoleone, 8</p>
                </div>
                <div className="border-b border-border pb-4">
                  <h4 className="font-display font-bold text-lg mb-2">London</h4>
                  <p className="text-muted-foreground text-sm font-body">24 Savile Row, Mayfair</p>
                </div>
              </div>
            </Reveal>
            
            <Reveal className="col-span-12 md:col-start-7 md:col-span-6" delay={0.12}>
              <div className="bg-surface h-[280px] sm:h-[420px] md:h-[600px] relative overflow-hidden">
                <img 
                  className="w-full h-full object-cover mix-blend-multiply opacity-80" 
                  alt="Abstract aerial view of a modern city grid at dusk" 
                  src={studio.globalReach} 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface/50 via-transparent to-transparent"></div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </div>
  );
}
