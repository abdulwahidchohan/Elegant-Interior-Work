import { Metadata } from "next";
import { Reveal } from "@/components/reveal";

const realImage = (filename: string) => `/images/real/${encodeURIComponent(filename)}`;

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
                alt="Skylit residential atrium with soft daylight" 
                src={realImage("WhatsApp Image 2026-05-09 at 3.04.12 PM (8).jpeg")} 
              />
            </Reveal>
            <Reveal className="col-span-12 md:col-span-5 md:mt-32 bg-surface h-[240px] sm:h-[360px] md:h-[450px] overflow-hidden" delay={0.1}>
              <img 
                className="w-full h-full object-cover" 
                alt="Biophilic detail with geometric wall panels" 
                src={realImage("WhatsApp Image 2026-05-09 at 3.04.12 PM (14).jpeg")} 
              />
            </Reveal>
          </div>
        </section>

        {/* Team Section */}
        <section className="bg-surface py-16 md:py-32 px-5 sm:px-8 lg:px-20 -mx-5 sm:-mx-8 lg:-mx-20">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-20">
            <div className="grid grid-cols-12 mb-24">
              <Reveal className="col-span-12 md:col-span-4">
                <span className="font-body uppercase tracking-[0.2em] text-xs text-primary mb-4 block font-bold">SIGNATURE SPACES</span>
                <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight text-foreground">Spaces that define our studio language.</h2>
              </Reveal>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              {/* Feature 1 */}
              <Reveal className="group border-b pb-8 md:border-b-0 border-border" delay={0.02}>
                <div className="bg-background aspect-[4/5] mb-8 overflow-hidden">
                  <img 
                    className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0" 
                    alt="Chandelier stairwell with glass balustrade" 
                    src={realImage("WhatsApp Image 2026-05-09 at 3.08.05 PM (1).jpeg")} 
                  />
                </div>
                <h3 className="font-display font-bold text-xl mb-1">Chandelier Stairwell</h3>
                <p className="font-body uppercase tracking-widest text-xs text-muted-foreground font-bold">Residential Atrium</p>
              </Reveal>
              
              {/* Feature 2 */}
              <Reveal className="group md:mt-12 border-b pb-8 md:border-b-0 border-border" delay={0.08}>
                <div className="bg-background aspect-[4/5] mb-8 overflow-hidden">
                  <img 
                    className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0" 
                    alt="Timber screen partition with warm finish" 
                    src={realImage("WhatsApp Image 2026-05-09 at 3.08.05 PM (4).jpeg")} 
                  />
                </div>
                <h3 className="font-display font-bold text-xl mb-1">Timber Screen Partition</h3>
                <p className="font-body uppercase tracking-widest text-xs text-muted-foreground font-bold">Custom Joinery</p>
              </Reveal>
              
              {/* Feature 3 */}
              <Reveal className="group md:mt-24" delay={0.14}>
                <div className="bg-background aspect-[4/5] mb-8 overflow-hidden">
                  <img 
                    className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0" 
                    alt="Marble landing with glass railing" 
                    src={realImage("WhatsApp Image 2026-05-09 at 3.04.12 PM (6).jpeg")} 
                  />
                </div>
                <h3 className="font-display font-bold text-xl mb-1">Marble Landing</h3>
                <p className="font-body uppercase tracking-widest text-xs text-muted-foreground font-bold">Stone Detailing</p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Global Reach Section */}
        <section className="py-16 md:py-48 mb-[-6rem]">
          <div className="grid grid-cols-12 items-center gap-8">
            <Reveal className="col-span-12 md:col-span-5 mb-16 md:mb-0 pr-8">
              <span className="font-body uppercase tracking-[0.2em] text-xs text-primary mb-4 block font-bold">BUILT FOOTPRINT</span>
              <h2 className="font-display font-black text-4xl md:text-5xl tracking-tighter mb-12">A residential and civic footprint shaped by light and stone.</h2>
              <div className="space-y-8">
                <div className="border-b border-border pb-4">
                  <h4 className="font-display font-bold text-lg mb-2">Residential Facades</h4>
                  <p className="text-muted-foreground text-sm font-body">Layered lighting, balcony rhythm, and crafted stone trims.</p>
                </div>
                <div className="border-b border-border pb-4">
                  <h4 className="font-display font-bold text-lg mb-2">Commercial Workspaces</h4>
                  <p className="text-muted-foreground text-sm font-body">Open-plan studios with acoustic ceilings and warm timber accents.</p>
                </div>
                <div className="border-b border-border pb-4">
                  <h4 className="font-display font-bold text-lg mb-2">Civic Interiors</h4>
                  <p className="text-muted-foreground text-sm font-body">Grand volumes balanced with quiet, reverent light.</p>
                </div>
              </div>
            </Reveal>
            
            <Reveal className="col-span-12 md:col-start-7 md:col-span-6" delay={0.12}>
              <div className="bg-surface h-[280px] sm:h-[420px] md:h-[600px] relative overflow-hidden">
                <img 
                  className="w-full h-full object-cover mix-blend-multiply opacity-80" 
                  alt="Modern residential facade with stone and timber detailing" 
                  src={realImage("WhatsApp Image 2026-05-09 at 3.04.12 PM (7).jpeg")} 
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
