import { Metadata } from "next";
import { Reveal } from "@/components/reveal";

const realImage = (filename: string) => `/images/real/${encodeURIComponent(filename)}`;

export const metadata: Metadata = {
  title: "Services | Elegant Interior Works",
  description: "Transforming space into signature legacy. Core capabilities.",
};

export default function ServicesPage() {
  return (
    <div className="pt-20 md:pt-32 pb-24 min-h-screen bg-background text-foreground">
      <main className="max-w-[1440px] mx-auto">
        {/* Hero Section: Editorial Style */}
        <header className="px-5 sm:px-8 lg:px-20 mb-16 md:mb-48">
          <div className="grid grid-cols-12 gap-8">
            <Reveal className="col-span-12 md:col-span-8 lg:col-span-6">
              <span className="font-body text-primary uppercase tracking-[0.2em] text-xs font-bold mb-4 block">OUR CORE CAPABILITIES</span>
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[0.9] text-foreground mb-12">
                TRANSFORMING SPACE INTO <span className="text-primary">SIGNATURE</span> LEGACY.
              </h1>
            </Reveal>
            <Reveal className="col-span-12 md:col-start-8 lg:col-start-9 md:col-span-4 md:pt-24" delay={0.12}>
              <p className="font-body text-lg text-muted-foreground leading-relaxed border-l border-primary pl-8 italic">
                We don’t just design rooms; we curate atmospheres. Our architectural approach ensures every element—from the structural foundation to the final furniture piece—serves a singular aesthetic purpose.
              </p>
            </Reveal>
          </div>
        </header>

        {/* Expertise Sections: Residential, Commercial, Bespoke Furniture */}
        <section className="mb-16 md:mb-32 px-5 sm:px-8 lg:px-20">
          <div className="grid grid-cols-12 auto-rows-auto gap-y-12 mb-20 md:mb-40 gap-x-8">
            {/* Residential */}
            <Reveal className="col-span-12 lg:col-span-7 h-[280px] sm:h-[420px] md:h-[600px] bg-surface overflow-hidden">
              <img 
                alt="Residential lounge with marble media wall and warm wood paneling" 
                className="w-full h-full object-cover" 
                src={realImage("WhatsApp Image 2026-05-09 at 3.08.05 PM (6).jpeg")} 
              />
            </Reveal>
            <Reveal className="col-span-12 lg:col-start-9 lg:col-span-4 flex flex-col justify-center" delay={0.1}>
              <span className="font-body text-muted-foreground uppercase tracking-[0.2em] text-xs font-bold mb-4 block">RESIDENTIAL EXPERTISE</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 tracking-tight">Private Residences</h2>
              <p className="font-body text-muted-foreground mb-8 leading-relaxed">
                Creating sanctuaries that reflect individual identity. Warm timber, sculpted ceilings, and marble feature walls shape the calm, layered mood of a private residence.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 font-body text-[12px] uppercase font-bold tracking-widest text-foreground">
                  <span className="w-4 h-[1px] bg-primary"></span> Luxury Apartments
                </li>
                <li className="flex items-center gap-3 font-body text-[12px] uppercase font-bold tracking-widest text-foreground">
                  <span className="w-4 h-[1px] bg-primary"></span> Vacation Villas
                </li>
                <li className="flex items-center gap-3 font-body text-[12px] uppercase font-bold tracking-widest text-foreground">
                  <span className="w-4 h-[1px] bg-primary"></span> Heritage Restorations
                </li>
              </ul>
            </Reveal>
          </div>

          <div className="grid grid-cols-12 auto-rows-auto gap-y-12 mb-20 md:mb-40 gap-x-8">
            {/* Commercial */}
            <Reveal className="col-span-12 lg:order-2 lg:col-start-6 lg:col-span-7 h-[280px] sm:h-[420px] md:h-[600px] bg-surface overflow-hidden">
              <img 
                alt="Open-plan office with geometric partitions and acoustic lighting" 
                className="w-full h-full object-cover" 
                src={realImage("WhatsApp Image 2026-05-09 at 3.04.12 PM (17).jpeg")} 
              />
            </Reveal>
            <Reveal className="col-span-12 lg:order-1 lg:col-span-4 flex flex-col justify-center" delay={0.1}>
              <span className="font-body text-muted-foreground uppercase tracking-[0.2em] text-xs font-bold mb-4 block">COMMERCIAL STRATEGY</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 tracking-tight">Public &amp; Workspace</h2>
              <p className="font-body text-muted-foreground mb-8 leading-relaxed">
                Elevating brand identity through environmental design. Open-plan workstations, acoustic ceilings, and purposeful lighting guide focus and movement across the studio floor.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 font-body text-[12px] uppercase font-bold tracking-widest text-foreground">
                  <span className="w-4 h-[1px] bg-primary"></span> Boutique Retail
                </li>
                <li className="flex items-center gap-3 font-body text-[12px] uppercase font-bold tracking-widest text-foreground">
                  <span className="w-4 h-[1px] bg-primary"></span> Executive Suites
                </li>
                <li className="flex items-center gap-3 font-body text-[12px] uppercase font-bold tracking-widest text-foreground">
                  <span className="w-4 h-[1px] bg-primary"></span> Concept Showrooms
                </li>
              </ul>
            </Reveal>
          </div>

          <div className="grid grid-cols-12 auto-rows-auto gap-y-12 mb-12 md:mb-24 gap-x-8">
            {/* Bespoke Furniture */}
            <Reveal className="col-span-12 lg:col-span-7 h-[280px] sm:h-[420px] md:h-[600px] bg-surface overflow-hidden">
              <img 
                alt="Live-edge timber table with custom metal base" 
                className="w-full h-full object-cover" 
                src={realImage("WhatsApp Image 2026-05-09 at 3.04.12 PM (13).jpeg")} 
              />
            </Reveal>
            <Reveal className="col-span-12 lg:col-start-9 lg:col-span-4 flex flex-col justify-center" delay={0.1}>
              <span className="font-body text-muted-foreground uppercase tracking-[0.2em] text-xs font-bold mb-4 block">CUSTOM CRAFT</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 tracking-tight">Bespoke Furniture</h2>
              <p className="font-body text-muted-foreground mb-8 leading-relaxed">
                When the market doesn't provide the perfect piece, we create it. Live-edge slabs, sculpted bases, and tailored finishes become the focal point of the room.
              </p>
              <div className="bg-surface p-8 border-l-4 border-primary">
                <p className="font-body text-xs uppercase tracking-widest text-foreground font-bold mb-2">MATERIAL FOCUS</p>
                <p className="font-body text-sm text-muted-foreground">Solid timber slabs, blackened steel, hand-finished joinery, and marble accents.</p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 'The Journey' Process Timeline */}
        <section className="bg-surface py-16 md:py-32 px-5 sm:px-8 lg:px-20 overflow-hidden mb-[-6rem]">
          <Reveal className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <span className="font-body text-primary uppercase tracking-[0.2em] text-xs font-bold mb-4 block">METHODOLOGY</span>
              <h2 className="font-display text-4xl md:text-5xl font-black tracking-tighter">THE JOURNEY</h2>
            </div>
            <p className="font-body text-muted-foreground max-w-md">Our rigorous four-stage process ensures transparency and architectural integrity from the first sketch to the final reveal.</p>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-0 relative">
            {/* Step 1 */}
            <Reveal className="group relative pt-12 md:pr-12 md:border-r border-border transition-all hover:bg-background/50 duration-500 p-8" delay={0.02}>
              <span className="font-display text-7xl md:text-8xl font-black opacity-10 absolute top-4 left-4 group-hover:text-primary transition-colors">01</span>
              <h3 className="font-display text-xl md:text-2xl font-bold mb-6 relative z-10">CONSULTATION</h3>
              <p className="font-body text-muted-foreground text-sm leading-relaxed mb-6">Discovery of your lifestyle, aesthetic preferences, and site potential. We establish the project’s strategic vision.</p>
              <div className="font-body text-xs uppercase font-bold tracking-[0.1em] text-primary">Spatial Audit &amp; Briefing</div>
            </Reveal>
            {/* Step 2 */}
            <Reveal className="group relative pt-12 md:pr-12 md:border-r border-border transition-all hover:bg-background/50 duration-500 p-8" delay={0.08}>
              <span className="font-display text-7xl md:text-8xl font-black opacity-10 absolute top-4 left-4 group-hover:text-primary transition-colors">02</span>
              <h3 className="font-display text-xl md:text-2xl font-bold mb-6 relative z-10">DESIGN</h3>
              <p className="font-body text-muted-foreground text-sm leading-relaxed mb-6">Iterative spatial planning, 3D visualizations, and material selection palettes that define the atmosphere.</p>
              <div className="font-body text-xs uppercase font-bold tracking-[0.1em] text-primary">Concept to Technical Sets</div>
            </Reveal>
            {/* Step 3 */}
            <Reveal className="group relative pt-12 md:pr-12 md:border-r border-border transition-all hover:bg-background/50 duration-500 p-8" delay={0.14}>
              <span className="font-display text-7xl md:text-8xl font-black opacity-10 absolute top-4 left-4 group-hover:text-primary transition-colors">03</span>
              <h3 className="font-display text-xl md:text-2xl font-bold mb-6 relative z-10">PROCUREMENT</h3>
              <p className="font-body text-muted-foreground text-sm leading-relaxed mb-6">Managing global logistics for rare finishes, bespoke furniture commissioning, and artisan coordination.</p>
              <div className="font-body text-xs uppercase font-bold tracking-[0.1em] text-primary">Global Sourcing &amp; QC</div>
            </Reveal>
            {/* Step 4 */}
            <Reveal className="group relative pt-12 md:border-none transition-all hover:bg-background/50 duration-500 p-8" delay={0.2}>
              <span className="font-display text-7xl md:text-8xl font-black opacity-10 absolute top-4 left-4 group-hover:text-primary transition-colors">04</span>
              <h3 className="font-display text-xl md:text-2xl font-bold mb-6 relative z-10">EXECUTION</h3>
              <p className="font-body text-muted-foreground text-sm leading-relaxed mb-6">On-site project management. We oversee every joint and finish until the final handover of your legacy space.</p>
              <div className="font-body text-xs uppercase font-bold tracking-[0.1em] text-primary">Site Build &amp; Styling</div>
            </Reveal>
          </div>
        </section>
      </main>
    </div>
  );
}
