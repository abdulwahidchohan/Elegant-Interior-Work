import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Portfolio | Elegant Interior Works",
  description: "Curated environments and spatial harmony.",
};

export default function PortfolioPage() {
  return (
    <div className="pt-20 md:pt-32 pb-24 min-h-screen bg-background text-foreground">
      <main className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-20">
        {/* Header Section */}
        <section className="py-12 md:py-24">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8">
            <div className="max-w-3xl">
              <span className="font-body uppercase tracking-[0.2em] text-[0.6875rem] text-primary mb-4 block font-bold">
                Archive 2020—2026
              </span>
              <h1 className="text-5xl md:text-8xl font-display font-black tracking-tighter leading-[0.9] text-foreground">
                CURATED <br /> ENVIRONMENTS
              </h1>
            </div>
            <div className="max-w-xs pb-4">
              <p className="text-muted-foreground text-sm leading-relaxed border-l-2 border-primary pl-6 font-body">
                An exploration of spatial harmony, where architectural precision meets artisanal texture. Each project is a dedicated monograph of design integrity.
              </p>
            </div>
          </div>
        </section>

        {/* Filter Bar */}
        <section className="mb-16">
          <div className="flex flex-wrap gap-4 border-b border-border pb-8 font-body">
            <button className="bg-primary text-white px-6 py-2 text-[11px] font-bold uppercase tracking-widest transition-all">All Works</button>
            <button className="bg-surface text-muted-foreground px-6 py-2 text-[11px] font-bold uppercase tracking-widest hover:bg-border transition-all">Residential</button>
            <button className="bg-surface text-muted-foreground px-6 py-2 text-[11px] font-bold uppercase tracking-widest hover:bg-border transition-all">Commercial</button>
            <button className="bg-surface text-muted-foreground px-6 py-2 text-[11px] font-bold uppercase tracking-widest hover:bg-border transition-all">Hospitality</button>
          </div>
        </section>

        {/* Gallery Grid (Asymmetric Editorial Layout) */}
        <section className="pb-32">
          <div className="grid grid-cols-12 gap-8">
            {/* Project 1: Large Feature */}
            <div className="col-span-12 md:col-span-7 group cursor-pointer">
              <Link href="/portfolio/1" className="block">
                <div className="relative overflow-hidden aspect-[4/5] bg-surface">
                  <img 
                    alt="The Nordic Residence" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEo5Z5SIiWQyFJLM59T-f0c7jS4yuNeOJb_FrdKUEqBqWrVavYVC7-ZcKCeN_j3AvAT_TZyt_ZKDBgvgWIXz-_V8wQZV617uurncIaLfb00IaQf7NBqtlun8buYyfYesYNrjRcV38Gyg0JdTPb9oRAxIn_7aXZRCE-vQZU5pFK_ais09tw15OVJEeTSPddYSu2PuidQDSCmigrReyI7wuv5DnqdxBsxkJldju3ZIjn2NwuG5fqKdVIj75jvrhfDYYFqXgklfTprQo" 
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500"></div>
                </div>
                <div className="mt-6 flex justify-between items-start">
                  <div>
                    <span className="font-body uppercase tracking-widest text-[10px] text-muted-foreground font-bold">Residential • Copenhagen</span>
                    <h3 className="text-xl font-display font-bold tracking-tight mt-1 text-foreground">The Nordic Residence</h3>
                  </div>
                  <span className="material-symbols-outlined text-primary">arrow_outward</span>
                </div>
              </Link>
            </div>

            {/* Project 2: Side Vertical */}
            <div className="col-span-12 md:col-span-5 pt-0 md:pt-32 group cursor-pointer">
              <Link href="/portfolio/2" className="block">
                <div className="relative overflow-hidden aspect-[3/4] bg-surface">
                  <img 
                    alt="Obsidian Creative Hub" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWMTSbDd4liKRCr7lkBQoZf6PNjuZAWaxYmSEs_JJqbb_jiMClF1LwSThDy-Z4h58FIZ-VZZwpt6AOqOLJdCk9Y86NC0c2ykBavgORuitsr_LChBr1eSs_1bGRc8IpkLHqgvX6dqhb0DecYlwe2FMdS-kTT4JdRoCyuFGdB7KyN8q243Nb2HXafW_mm4DjWkyAzdoFicI-j5BeIZUntXGj0ttsFLp-qJzALLHntVKisd0q1g615Nkbpmo3U3YGfjZ_mJev99bR5pE" 
                  />
                </div>
                <div className="mt-6 flex justify-between items-start">
                  <div>
                    <span className="font-body uppercase tracking-widest text-[10px] text-muted-foreground font-bold">Commercial • Berlin</span>
                    <h3 className="text-xl font-display font-bold tracking-tight mt-1 text-foreground">Obsidian Creative Hub</h3>
                  </div>
                  <span className="material-symbols-outlined text-primary">arrow_outward</span>
                </div>
              </Link>
            </div>

            {/* Project 3: Wide Horizontal */}
            <div className="col-span-12 md:col-span-8 group cursor-pointer -mt-8 md:-mt-16">
              <Link href="/portfolio/3" className="block">
                <div className="relative overflow-hidden aspect-[16/9] bg-surface">
                  <img 
                    alt="Aurelia Wellness Suite" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqdP56Egd-yLRDIgR0dXuCEKhMyvN54Gh2yj5oXZv6macm844U14imUA68PuSJ9Ms5azLs7xqCk71ZqsFYlbIwxswiRf6DFkaIuxooS66i4rAXj5hDs7LLpMGRwfityetlvj4PQQG8bcYQDHaoLxmnXQCgq_DStB0hsWcV2cCmnG5y3UQDDZB-qIpOVF0YKHCCELbOQt2XJKVqj0dGmQQnYQQT-i8gqfJn3PWse3eCsUY_e3OAf3LPjXuh6DSnO5iae-FEmuq1eao" 
                  />
                </div>
                <div className="mt-6 flex justify-between items-start">
                  <div>
                    <span className="font-body uppercase tracking-widest text-[10px] text-muted-foreground font-bold">Hospitality • Milan</span>
                    <h3 className="text-xl font-display font-bold tracking-tight mt-1 text-foreground">Aurelia Wellness Suite</h3>
                  </div>
                  <span className="material-symbols-outlined text-primary">arrow_outward</span>
                </div>
              </Link>
            </div>

            {/* Project 4: Square Detail */}
            <div className="col-span-12 md:col-span-4 self-center group cursor-pointer">
              <Link href="/portfolio/4" className="block">
                <div className="relative overflow-hidden aspect-square bg-surface">
                  <img 
                    alt="Kensho Kitchen Loft" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkk7aRHIilc1BjI9j_nJ5hvpPu0_JDuq3uazZqI31DD8wKplz5y_ceZ4c4hEJE2LQpIp9JxHOikE3Fy_EctI9FdkN7sOxkB6756S5WCx4DiwVJKFqJipzeWHAaNTovYDTwbInvfQwowbfQk3ID8Op1bQCZoeMcjj1N_KQxuOfC5zZ1N2FIjFMuGBj23ScwJAFX7hCUS4dhUn9ycXHiUpPQkbSNO_dmIqgD0Nh0WmWOEM6N-uYANVcXRvRjolyuzff0rf_kfO61gBA" 
                  />
                </div>
                <div className="mt-6 flex justify-between items-start">
                  <div>
                    <span className="font-body uppercase tracking-widest text-[10px] text-muted-foreground font-bold">Residential • Tokyo</span>
                    <h3 className="text-xl font-display font-bold tracking-tight mt-1 text-foreground">Kensho Kitchen Loft</h3>
                  </div>
                  <span className="material-symbols-outlined text-primary">arrow_outward</span>
                </div>
              </Link>
            </div>

            {/* Project 5: Offset Vertical */}
            <div className="col-span-12 md:col-span-6 md:col-start-4 group cursor-pointer pt-12">
              <Link href="/portfolio/5" className="block">
                <div className="relative overflow-hidden aspect-[4/5] bg-surface">
                  <img 
                    alt="The Earth House" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDD7Pfo6wYCLbqkCzXyCPD1w_w8DAv3hSHUswBU_F6e5ioyfg6fuBVRv7ReE6CwFbV6oVGk8EBVyACrOe-_wEGwVAH52YYoUeu5wTVgOhlXmC-r82EAX_725k63cioI8LH6Nw5-yXlnJLNwESCDGVbOFppTX-qp4uaDFaURC_Z6v4maOxuYa_wn-KzqdAhcDvVNggJxM9hcJxGRGsIVFVnJZ61OMJBfRhlhUxqxBBNIjU99kZsctYDkggNq4-LktoIQNuitngkI2_Q" 
                  />
                </div>
                <div className="mt-6 flex justify-between items-start">
                  <div>
                    <span className="font-body uppercase tracking-widest text-[10px] text-muted-foreground font-bold">Residential • Marrakech</span>
                    <h3 className="text-xl font-display font-bold tracking-tight mt-1 text-foreground">The Earth House</h3>
                  </div>
                  <span className="material-symbols-outlined text-primary">arrow_outward</span>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-surface -mx-5 sm:-mx-8 lg:-mx-20 px-5 sm:px-8 lg:px-20 text-center border-t border-border mt-12 mb-[-6rem]">
          <h2 className="text-4xl md:text-6xl font-display font-black tracking-tighter mb-8 max-w-4xl mx-auto text-foreground">
            READY TO DEFINE YOUR <span className="text-primary">SPATIAL IDENTITY?</span>
          </h2>
          <p className="text-muted-foreground mb-12 max-w-xl mx-auto text-sm leading-relaxed font-body">
            Our studio operates at the intersection of architecture and emotion. Let's discuss your next landmark project.
          </p>
          <Link href="/contact" className="inline-block bg-primary text-white px-12 py-4 font-body font-bold text-sm tracking-[0.2em] hover:bg-foreground transition-all">
            START A CONVERSATION
          </Link>
        </section>
      </main>
    </div>
  );
}
