"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { pushToast } from "@/components/ui/toaster";

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubmittingNewsletter, setIsSubmittingNewsletter] = useState(false);

  const handleNewsletterSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!newsletterEmail.trim()) {
      pushToast({
        variant: "error",
        title: "Email required",
        description: "Please enter a valid email address.",
      });
      return;
    }

    setIsSubmittingNewsletter(true);

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: newsletterEmail.trim() }),
      });

      if (!response.ok) {
        throw new Error("Newsletter signup failed");
      }

      const result = (await response.json()) as { alreadySubscribed?: boolean };

      setNewsletterEmail("");
      pushToast({
        variant: "success",
        title: result.alreadySubscribed ? "Already subscribed" : "Subscription confirmed",
        description: result.alreadySubscribed
          ? "You are already on our newsletter list."
          : "You will receive design insights and project updates.",
      });
    } catch (error) {
      console.error(error);
      pushToast({
        variant: "error",
        title: "Subscription failed",
        description: "Please try again shortly.",
      });
    } finally {
      setIsSubmittingNewsletter(false);
    }
  };

  return (
    <footer className="bg-foreground text-background pt-24 pb-10 border-t border-[#2a2a2a]">
      <div className="max-w-[1440px] mx-auto px-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-4 text-background mb-6">
              <div className="size-20 flex items-center justify-center">
                <Image 
                  src="/logo.png" 
                  alt="Elegant Interior Works Logo" 
                  width={80} 
                  height={80} 
                  className="w-full h-full object-contain" 
                />
              </div>
              <h2 className="text-xl font-display font-bold uppercase tracking-widest text-[#FDFCFA]">EIW</h2>
            </div>
            <p className="text-[#8A8A85] max-w-sm text-sm leading-relaxed font-body">
              Designing spaces that tell a story. An architectural interior design studio focused on rigorous structures and elevated details.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[2px] text-[#8A8A85] mb-6 font-display">Explore</h4>
            <ul className="flex flex-col gap-4 font-body">
              <li><Link className="text-sm hover:text-primary transition-colors text-[#FDFCFA]" href="/portfolio">Portfolio</Link></li>
              <li><Link className="text-sm hover:text-primary transition-colors text-[#FDFCFA]" href="/studio">Studio</Link></li>
              <li><Link className="text-sm hover:text-primary transition-colors text-[#FDFCFA]" href="/services">Services</Link></li>
              <li><Link className="text-sm hover:text-primary transition-colors text-[#FDFCFA]" href="/journal">Journal</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[2px] text-[#8A8A85] mb-6 font-display">Contact</h4>
            <ul className="flex flex-col gap-4 font-body">
              <li className="text-sm text-[#8A8A85]">hello@elegantinteriorworks.com</li>
              <li className="text-sm text-[#8A8A85]">+1 (555) 123-4567</li>
              <li className="text-sm text-[#8A8A85] mt-2">123 Design District,<br />New York, NY 10001</li>
            </ul>
          </div>
        </div>

        {/* Newsletter / CTA */}
        <div className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-[#2a2a2a] pt-12">
          <div className="flex flex-col">
            <h4 className="text-xs font-bold uppercase tracking-[2px] text-[#8A8A85] mb-6 font-display">The Journal</h4>
            <p className="font-body text-lg text-[#FDFCFA]">Insights on architectural trends, material innovation, and the evolution of interior psychology.</p>
          </div>
          <div className="flex flex-col md:flex-row gap-0 w-full mb-auto mt-auto">
            <form onSubmit={handleNewsletterSubmit} className="flex w-full">
              <input
                type="email"
                placeholder="EMAIL ADDRESS"
                value={newsletterEmail}
                onChange={(event) => setNewsletterEmail(event.target.value)}
                required
                className="flex-1 bg-transparent border-b-2 border-[#2a2a2a] px-6 py-4 font-display text-xs tracking-widest focus:outline-none focus:border-primary transition-colors text-[#FDFCFA]"
              />
              <button
                type="submit"
                disabled={isSubmittingNewsletter}
                className="bg-[#FDFCFA] text-foreground px-12 py-4 font-display text-xs font-bold tracking-widest hover:bg-primary hover:text-white transition-colors"
              >
                {isSubmittingNewsletter ? "..." : "SUBSCRIBE"}
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-[#2a2a2a] text-xs text-[#8A8A85] uppercase tracking-widest font-body">
          <p>© 2026 Elegant Interior Works. All Rights Reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link className="hover:text-white transition-colors" href="#">Instagram</Link>
            <Link className="hover:text-white transition-colors" href="#">Pinterest</Link>
            <Link className="hover:text-white transition-colors" href="#">LinkedIn</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
