import { Metadata } from "next";
import { Reveal } from "@/components/reveal";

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
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbAYvVXhbyo-9aIEzqoW4fi5KEVQEFKyNVci03S0HPntUMQX2FAUAYvupfMEU079gx5KbQh86ndxa6r-_LSVTxkqcGoI-vbWJ0SG6CjyP5lSXt0kzqzAp7ut-LRs1kkMoA7PeQqdazugaC3xZgRw31fDCliU1XY4rD-CURVV7CthJVwspoMrzEJm-Js5c1fMgrp2Zs3jzi9NMBHDHIAqLRnjGzYk_h_btr43kg4jxBpPsiYkcg5ZTkyP0jb63FVmDE1ewmlAQzeHs" 
              />
            </Reveal>
            <Reveal className="col-span-12 md:col-span-5 md:mt-32 bg-surface h-[240px] sm:h-[360px] md:h-[450px] overflow-hidden" delay={0.1}>
              <img 
                className="w-full h-full object-cover" 
                alt="Close-up of high-end interior textures" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDC-KSEYBWXC97rVD6eY-OpEuSbsLdogsMIUO1829-z8QtyOgjyaVEoGFW52lurpgmUhlSNxXxRISeStuj-dpa7hkxKXB46yt2cSH4TmUX2VS8x8cY6PGaE4EcewvJ54LbnbbJ8T29qbKFwk7fr3eTJspAv-kuV5TcRH6j68rAuJm5HXVzymZdpylnklgsRIxL8tlkayuwRcWrJLvOD2qgXNGIBrTpnsoP4Ccvlnsj5MszF2ghb734bNXSxdllZHPMhQ0yV0G7-2zM" 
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
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgiq0R2eYOkMGK1_1itATo07giftEgaYYfAYs3l8D2hEyt8IqvbPoLaSNJk2wP4m-tjVS6axnGEILkwAR50Oq5EL7L6kP3dy4i5AzTuIDURZi3cdWzQxFI7jyEfy-qUiBRtbIXY6Y6utizild5PeyFMpkodIKYMrik1QLEWofxlwoLqSned8HYnE1WLIkTmcwhKDHGVPB8aJsnO4KewKWgPfvWNlIFP-cOUwkg-Sgi8-AP-BRYynGHNMuHjgeXEPIwctjLavHV9z4" 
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
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLYWs9fNWCgZmhkEzz3hg63d4iV7dPgw-_cJZvAZpITjkwG8hZNSlexkTDlw-d9p0fJzZpqltB1ENnbZK6FmcyUc5Qo3becvaAcgyxVST1MCysysZR20yB4jzT6JZpOYE0xFSSUnsJaeiQb88kpa98kuZRp8nNC2IJ6a-K29IcR6CPHFA5NCXxoGY8LhyT-IHxFJeRXwBsHDqlv2LW94xztZGdSHuFNNxqIjmTSl_A990yEd0P5a9ikDwhoj5hHJvyNm3JHEIFuwA" 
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
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-s8zSooeMnkA42vy18pFKzXV7d7ia6z6vWr29mokghKtZ1COesnL3AimKbfSDFJmzhiWVtQOXlYATT-ZYZyhgIKa6WQZ4N2ZppH9NmEWeYsRdhGsYxmAPSr1GwEPnCLwYPZYvDGz2sLPtV7cijzIjlYxNiPzdU3GP_KkPQ15KE5uRSPpYsF0qeUwSSlRXh7r7OGS79lLU38EQPKVjqvzDyJYV5dEIcBtFIOAzvITVBTyzrP3jtzxXCOmx_NG1fQ_e5lRdCKAtCq0" 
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
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWKvWhrU0fv_KJAIiNchKzhlEA6wvsi9qKE0fA_7FfRBDRNWoucGOg4bGimhwbwA8AdEX4m64lannupCGLEzhOixl8termgzLrxG9HSbZklT8Gl9_KfNWlIPLHirs-UnxrIkG7rEm8aRk0iAbuYCOQUI_eCKu9-Z0qMyqHr2Zm2jndyaEJjx0iGyCNZel-aAcNM5uEaXxyDcp_9L8m2vqnCx4iscEOBa_4ykPjM1jvcskEY5V1Tzn8KURSvBi6DWi7pcajoIwrI90" 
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
