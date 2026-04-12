import { Metadata } from "next";
import { PortfolioGrid } from "@/components/portfolio/portfolio-grid";
import { portfolioProjects } from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "Portfolio | Elegant Interior Works",
  description: "Curated interiors with measurable transformation and material precision.",
};

export default function PortfolioPage() {
  return (
    <div className="pt-20 md:pt-32 pb-24 min-h-screen bg-background text-foreground">
      <main className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-20">
        <section className="py-12 md:py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-4xl">
              <span className="font-body uppercase tracking-[0.2em] text-[0.6875rem] text-primary mb-4 block font-bold">
                Archive 2020-2026
              </span>
              <h1 className="text-5xl md:text-8xl font-display font-black tracking-tighter leading-[0.9] text-foreground">
                CURATED <br /> ENVIRONMENTS
              </h1>
            </div>
            <div className="max-w-sm pb-2">
              <p className="text-muted-foreground text-sm leading-relaxed border-l-2 border-primary pl-6 font-body">
                Explore our complete body of work with live filtering by category, search by context,
                and case-study depth for each project.
              </p>
            </div>
          </div>
        </section>

        <section className="pb-20">
          <PortfolioGrid projects={portfolioProjects} />
        </section>
      </main>
    </div>
  );
}
