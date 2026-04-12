import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Studio | Elegant Interior Works",
  description: "About the structural and aesthetic philosophy behind Elegant Interior Works.",
};

export default function StudioPage() {
  return (
    <div className="pt-[88px] min-h-screen bg-background text-foreground">
      <div className="max-w-[1440px] mx-auto px-10 lg:px-20 py-24">
        <div className="w-16 h-1 bg-primary mb-10" />
        <h1 className="font-display font-bold text-5xl lg:text-[72px] leading-[1.1] tracking-tight mb-8">
          The Studio.
        </h1>
        <div className="max-w-2xl font-body text-lg text-muted-foreground leading-relaxed">
          <p className="mb-6">
            Elegant Interior Works was founded on the principle that architectural spaces must do more than simply shelter; they must inspire, comfort, and align perfectly with the daily rituals of the people who inhabit them.
          </p>
          <p>
            We focus on rigorous geometric structures, uncompromising material quality, and a profound respect for natural light, delivering editorial-quality interior narratives across residential and commercial sectors.
          </p>
        </div>
      </div>
    </div>
  );
}
