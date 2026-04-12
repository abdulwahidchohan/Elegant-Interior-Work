import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Journal | Elegant Interior Works",
  description: "Insights on architectural trends and material innovation.",
};

export default function JournalPage() {
  return (
    <div className="pt-[88px] min-h-screen bg-background text-foreground">
      <div className="max-w-[1440px] mx-auto px-10 lg:px-20 py-24">
        <div className="w-16 h-1 bg-primary mb-10" />
        <h1 className="font-display font-bold text-5xl lg:text-[72px] leading-[1.1] tracking-tight mb-8">
          The Journal.
        </h1>
        <p className="max-w-2xl font-body text-lg text-muted-foreground leading-relaxed mb-16">
          Curated thoughts, case studies, and perspectives on the intersection of architecture, interior styling, and the psychology behind beautiful spaces.
        </p>
        
        <div className="grid grid-cols-1 border-t border-border mt-12">
          {[1, 2, 3].map((post) => (
             <div key={post} className="py-12 border-b border-border flex flex-col md:flex-row gap-8 items-start hover:bg-surface transition-colors px-4 -mx-4 group">
               <div className="w-32 flex-shrink-0">
                 <p className="font-body text-xs font-bold uppercase tracking-widest text-primary">Oct {post * 10}, 2026</p>
               </div>
               <div className="flex-1">
                 <h2 className="font-display text-3xl font-bold mb-4 group-hover:text-primary transition-colors">The evolution of light in modern minimalism</h2>
                 <p className="font-body text-muted-foreground max-w-2xl">
                   Discover how rigorous planning around natural and artificial light can entirely transform the presence of a room, adding volume without square footage.
                 </p>
               </div>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
}
