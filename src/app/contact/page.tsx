import { Metadata } from "next";
import { ContactSection } from "@/components/contact-section";

export const metadata: Metadata = {
  title: "Contact | Elegant Interior Works",
  description: "Get in touch with Elegant Interior Works for your next architectural project.",
};

export default function ContactPage() {
  return (
    <div className="pt-[88px] min-h-screen bg-background text-foreground">
      <div className="max-w-[1440px] mx-auto px-10 lg:px-20 pt-24 pb-12">
        <div className="w-16 h-1 bg-primary mb-10" />
        <h1 className="font-display font-bold text-5xl lg:text-[72px] leading-[1.1] tracking-tight mb-8">
          Contact Us.
        </h1>
        <p className="max-w-2xl font-body text-lg text-muted-foreground leading-relaxed">
          We welcome inquiries for new commissions globally. Please provide a brief overview of your spatial requirements below, and our team will be in touch.
        </p>
      </div>
      <ContactSection />
    </div>
  );
}
