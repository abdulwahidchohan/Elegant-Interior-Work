import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio | Elegant Interior Works",
  description: "A selection of our latest architectural interior interventions.",
};

export default function PortfolioPage() {
  return (
    <div className="pt-[88px] min-h-screen bg-background text-foreground">
      <div className="max-w-[1440px] mx-auto px-10 lg:px-20 py-24">
        <div className="w-16 h-1 bg-primary mb-10" />
        <h1 className="font-display font-bold text-5xl lg:text-[72px] leading-[1.1] tracking-tight mb-8">
          The Portfolio.
        </h1>
        <p className="max-w-2xl font-body text-lg text-muted-foreground leading-relaxed mb-16">
          A selection of our latest architectural interior interventions across the world, highlighting rigorous grid systems, premium materials, and abundant natural light.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border border-border">
          {/* Placeholder grid representing masonry or strict column grid from design */}
          {[1, 2, 3, 4, 5, 6].map((i) => (
             <div key={i} className={`aspect-[4/5] bg-surface border-b md:border-b-0 border-r border-border hover:bg-[#E8E6DF] transition-colors flex items-center justify-center p-8 ${i > 3 ? 'border-t' : ''}`}>
               <p className="font-display font-bold text-xl opacity-50">Project {i}</p>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
}
