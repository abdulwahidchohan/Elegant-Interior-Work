import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Search, ChevronsDown } from "lucide-react";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Journal | Elegant Interior Works",
  description: "Insights on architectural trends and material innovation.",
};

export default function JournalPage() {
  return (
    <div className="pt-14 md:pt-24 pb-0 min-h-screen bg-background text-foreground">
      {/* Featured Narrative Section */}
      <section className="relative w-full h-[50vw] min-h-[360px] max-h-[870px] overflow-hidden bg-surface">
        <div className="absolute inset-0 z-0">
          <img 
            alt="Minimalist architectural living room" 
            className="w-full h-full object-cover grayscale contrast-125 brightness-75" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKG36Pl0Vi6SxIZFYVpdSZ1aKFlGYgYezyrNrfj6acBH3moZdRnAv-Bf0nDI7E3PPOZqpSbahvfLzMR7d7rNsrDrg8YM0gd6ipxr-3jTkYJ1F8mdIhMlo3koKr7rHfmj0n4-PckqnHEDEMwrxMTwvRKUOvx4qgei9kTr6NkvH0cXql_yFq6GANyxqUvnZpbHp-1coanfDqQcjiE9affvYH9iizJGUvRgineizhWvg6WpGnuK0_36Q1eMkertUD0lze76YSIvUJyQM" 
          />
        </div>
        <div className="relative z-10 h-full flex flex-col justify-end p-5 sm:p-10 md:px-20 md:pb-16 max-w-[1440px] mx-auto text-white w-full">
          <Reveal className="md:w-2/3 lg:w-1/2">
            <span className="font-body uppercase text-xs tracking-[0.2em] mb-4 block text-primary font-bold">
              FEATURED NARRATIVE
            </span>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-[-0.04em] mb-6 leading-none">
              THE PURITY OF VOID: REDEFINING SPACE IN MILAN
            </h1>
            <p className="font-body text-sm md:text-base text-gray-300 max-w-lg mb-8 leading-relaxed opacity-90">
              An exploration of the latest residential project in Milan's historic district, where negative space becomes the primary material of design.
            </p>
            <Link 
              href="/journal" 
              className="inline-flex items-center gap-4 text-xs font-bold tracking-[0.2em] uppercase border-b border-white/20 pb-2 hover:border-primary transition-colors duration-300 font-body"
            >
              READ ARTICLE 
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Editorial Sub-Bar */}
      <Reveal className="bg-surface px-5 sm:px-10 md:px-20 py-4 flex justify-between items-center overflow-x-auto no-scrollbar border-b border-border">
        <div className="flex gap-8 whitespace-nowrap">
          <button type="button" className="font-body text-xs tracking-widest font-bold text-primary">ALL POSTS</button>
          <button type="button" className="font-body text-xs tracking-widest font-bold text-muted-foreground hover:text-primary transition-colors">STUDIO UPDATES</button>
          <button type="button" className="font-body text-xs tracking-widest font-bold text-muted-foreground hover:text-primary transition-colors">DESIGN INSIGHTS</button>
          <button type="button" className="font-body text-xs tracking-widest font-bold text-muted-foreground hover:text-primary transition-colors">ARCHITECTURAL THEORY</button>
        </div>
        <div className="hidden md:flex gap-4">
          <button type="button" aria-label="Search journal" className="text-muted-foreground hover:text-primary transition-colors">
            <Search className="h-5 w-5" />
          </button>
        </div>
      </Reveal>

      {/* Article Grid */}
      <main className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-20 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-24 md:gap-x-12">
          
          {/* Large Secondary Card */}
          <Reveal className="md:col-span-7 flex flex-col gap-6">
            <div className="relative aspect-[16/9] overflow-hidden">
              <img 
                alt="Interior detail" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVX5SXR2zFHvTIoJFNv5woXtZtKpvAvqahKJFxywE-m_KWjW0Ivu0k3bJ6JQ2OUpHI3KKsaOA370LLrlHJvT62CYuFH-aRwgBmfX4IiHA_zofEEUv3KaE0DjmAVp0pjWuNl_BiTwJT6UvQ3OdU9HuQXXV9vO_IP9T1tAJuRBfSt1t3T9xRFNS73kJe3aofeBLblyd-sPlvITl0OJCot7Dl75ljRkb1JuoYt2zq0G-cS8wqIvxv73Vx_-mNLQUNvN813quCUaL1QuY" 
              />
            </div>
            <div className="flex flex-col gap-4">
              <span className="font-body text-xs tracking-widest text-primary font-black uppercase">Design Insights</span>
              <h2 className="font-display text-2xl sm:text-3xl font-black tracking-tight leading-tight uppercase">Tactile Minimalism: The Return of the Handcrafted Edge</h2>
              <p className="font-body text-sm text-muted-foreground leading-relaxed max-w-xl">
                Why the future of ultra-modern interiors lies in the deliberate imperfection of human touch and organic materiality.
              </p>
              <time className="font-body text-xs text-muted-foreground/60 uppercase">March 14, 2026 — 6 Min Read</time>
            </div>
          </Reveal>

          {/* Sidebar Content */}
          <Reveal className="md:col-span-5 flex flex-col gap-16 md:pl-12" delay={0.1}>
            <div className="bg-surface p-8 md:p-12">
              <h3 className="font-display text-xs font-black tracking-[0.2em] uppercase mb-8 border-b border-border pb-4">Studio Updates</h3>
              <div className="flex flex-col gap-8">
                <Link className="group block" href="/journal">
                  <h4 className="font-display text-lg font-bold leading-tight group-hover:text-primary transition-colors">EIW Wins Architectural Review Award for Residential Innovation</h4>
                  <time className="font-body text-xs font-bold text-muted-foreground/50 uppercase mt-2 block">Feb 28, 2026</time>
                </Link>
                <Link className="group block" href="/journal">
                  <h4 className="font-display text-lg font-bold leading-tight group-hover:text-primary transition-colors">Expanding the Canvas: Our New London Atelier Now Open</h4>
                  <time className="font-body text-xs font-bold text-muted-foreground/50 uppercase mt-2 block">Jan 15, 2026</time>
                </Link>
              </div>
            </div>
            
            <div className="flex flex-col gap-6">
              <div className="aspect-square bg-foreground text-background p-8 md:p-12 flex flex-col justify-center text-center">
                <span className="font-body text-xs tracking-widest mb-4">THE NEWSLETTER</span>
                <h3 className="font-display text-2xl font-black mb-6 leading-tight">ARCHITECTURAL INTEGRITY IN YOUR INBOX.</h3>
                <div className="flex flex-col gap-2">
                  <input 
                    className="bg-transparent border-b border-white/20 text-xs py-3 px-0 focus:border-primary outline-none focus:ring-0 text-center uppercase tracking-widest font-body" 
                    placeholder="EMAIL ADDRESS" 
                    type="email" 
                  />
                  <button className="bg-background text-foreground font-body text-xs font-black py-4 mt-4 tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-colors">
                    SUBSCRIBE
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Asymmetric Row */}
          <Reveal className="md:col-span-4 flex flex-col gap-6 mt-12 md:mt-0" delay={0.04}>
            <div className="aspect-[4/5] bg-surface overflow-hidden">
              <img 
                alt="Detail view" 
                className="w-full h-full object-cover grayscale" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0PUHnMQEedBtxV9SxRCMMOovZdpxqbQO5kB0AaHf0gDxstuSwG0ReTnwNxBhi1UqB5jWb4jMRSk8CjgFzYop9NC1Lb6bkQh8XKlGqYaquSS7x6GCsjOO4A5ZJ4Rr8dSBVKW37JWh6-jQYkblB1scxSWCMXu7fC9ylb-KcqV2jjZqLfhL5R3nvraRWjtBfAOBArf3fH4oWiMT2eyGlh0q_FLcjfL9xNP1m3g3H5uojfu83CqV2c4tqkU4ZRATCzDqPlEFYNHzgdus" 
              />
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-body text-xs tracking-widest text-primary font-bold uppercase">Theory</span>
              <h2 className="font-display text-xl font-bold uppercase tracking-tight">The Psychology of Light</h2>
              <time className="font-body text-xs text-muted-foreground/60 uppercase">Jan 10, 2026</time>
            </div>
          </Reveal>
          
          <Reveal className="md:col-span-4 flex flex-col gap-6 md:translate-y-24" delay={0.1}>
            <div className="aspect-[4/5] bg-surface overflow-hidden">
              <img 
                alt="Kitchen interior" 
                className="w-full h-full object-cover grayscale" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsBTosDBIBUfc0P-co-ll3s89q9wvbtHWXCeAns0KLBMj0_7_HHYWTV9j8hZP7W3Y0K1QMr3ZP-T5k9MjnhtHCVfotttFQ_PZ6_zqDMmx2zAP7tgfuP1Z8jj8tEafYYoQ0GJ9eEXB4UXKlgQ_i9V6__8vFO_d-1CH6__g78VwZ9RVVU5MdinvEQZLvekyvNnmUXf1GBnVVN8F0PpWyn6yMNiYmM1xzp0WQew0GbpAoBVFV5Jdr_4MOG5qyJ6esLP0WTfN64rP1Glc" 
              />
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-body text-xs tracking-widest text-primary font-bold uppercase">Design Insights</span>
              <h2 className="font-display text-xl font-bold uppercase tracking-tight">Monolithic Kitchens</h2>
              <time className="font-body text-xs text-muted-foreground/60 uppercase">Dec 18, 2025</time>
            </div>
          </Reveal>
          
          <Reveal className="md:col-span-4 flex flex-col gap-6" delay={0.16}>
            <div className="aspect-[4/5] bg-surface overflow-hidden">
              <img 
                alt="Modern bath" 
                className="w-full h-full object-cover grayscale" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlX-qSntecyH_z5R5-MIBPHaDs6jkfLZXUpkL6n1WSPfdtpsSC-Aod8_yglNwSl4yDjDoXNZRLNceK_aNSfKmLi80l8KUAKGNUWQp0N73x_K03_yO7R1VZovR3kdP3Y-V2N4woHh6yGKbd09Lg4CqfUf_URXlD9rNgpADezEx-iNDDccvWrTPax8zcdCY2PsDWnY-dgzmif25Z75W4Vz9SCI5BETDDsVMQMU996vIdt9E5Ag3yEt0bSyJWr99GQKk4qKwitKy1W2U" 
              />
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-body text-xs tracking-widest text-primary font-bold uppercase">Archive</span>
              <h2 className="font-display text-xl font-bold uppercase tracking-tight">Materials of the Earth</h2>
              <time className="font-body text-xs text-muted-foreground/60 uppercase">Nov 22, 2025</time>
            </div>
          </Reveal>

        </div>
      </main>

      {/* Load More Section */}
      <Reveal className="flex flex-col items-center py-24 border-t border-border mt-12 mb-[-1.5rem]">
        <button type="button" className="group flex flex-col items-center gap-4">
          <span className="font-body text-xs font-black tracking-[0.4em] uppercase group-hover:text-primary transition-colors">Load Older Stories</span>
          <ChevronsDown className="h-8 w-8 group-hover:translate-y-1 transition-transform text-muted-foreground group-hover:text-primary mb-[-2rem]" />
        </button>
      </Reveal>
    </div>
  );
}
