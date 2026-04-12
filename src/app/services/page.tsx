import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | Elegant Interior Works",
  description: "Comprehensive interior architecture and styling services.",
};

export default function ServicesPage() {
  return (
    <div className="pt-[88px] min-h-screen bg-background text-foreground">
      <div className="max-w-[1440px] mx-auto px-10 lg:px-20 py-24">
        <div className="w-16 h-1 bg-primary mb-10" />
        <h1 className="font-display font-bold text-5xl lg:text-[72px] leading-[1.1] tracking-tight mb-8">
          Our Services.
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16 font-body text-lg border-t border-border pt-12">
          <div>
            <h2 className="font-display text-3xl font-bold mb-4">Residential Design</h2>
            <p className="text-muted-foreground">
              Comprehensive interior architecture and styling for luxury homes, tailored to the unique lifestyle and aesthetic of each client.
            </p>
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold mb-4">Commercial Spaces</h2>
            <p className="text-muted-foreground">
              Strategic spatial planning and branding integration for boutique hotels, corporate offices, and premium retail environments.
            </p>
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold mb-4">Spatial Planning</h2>
            <p className="text-muted-foreground">
              Optimization of flow, light, and utility ensuring the environment functions flawlessly before aesthetic finishing.
            </p>
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold mb-4">Custom Furniture</h2>
            <p className="text-muted-foreground">
              Bespoke furniture design and curation, sourcing rare materials and collaborating with master craftsmen.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
