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
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsletterEmail.trim() }),
      });

      if (!response.ok) throw new Error("Newsletter signup failed");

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
    <footer className="bg-foreground text-background pt-16 md:pt-24 pb-10 border-t border-border">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10">
        {/* Top grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-12 mb-16 md:mb-20">
          {/* Brand */}
          <div className="sm:col-span-2">
            <div className="mb-6">
              <Link href="/">
                <div className="h-16 w-36 relative">
                  <Image
                    src="/logo.png"
                    alt="Elegant Interior Works Logo"
                    fill
                    sizes="200px"
                    className="object-contain object-left"
                  />
                </div>
              </Link>
            </div>
            <p className="text-muted-foreground max-w-sm text-sm leading-relaxed font-body">
              Designing spaces that tell a story. An architectural interior design studio focused on rigorous structures and elevated details.
            </p>
          </div>

          {/* Explore links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[2px] text-muted-foreground mb-5 font-display">
              Explore
            </h4>
            <ul className="flex flex-col gap-3 font-body">
              {[
                { href: "/portfolio", label: "Portfolio" },
                { href: "/studio", label: "Studio" },
                { href: "/services", label: "Services" },
                { href: "/journal", label: "Journal" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    className="text-sm hover:text-primary transition-colors text-background/90"
                    href={l.href}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[2px] text-muted-foreground mb-5 font-display">
              Contact
            </h4>
            <ul className="flex flex-col gap-3 font-body">
              <li className="text-sm text-muted-foreground">hello@elegantinteriorworks.com</li>
              <li className="text-sm text-muted-foreground">+1 (555) 123-4567</li>
              <li className="text-sm text-muted-foreground mt-2">
                123 Design District,<br />New York, NY 10001
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mb-16 md:mb-20 grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-border/30 pt-12">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[2px] text-muted-foreground mb-5 font-display">
              The Journal
            </h4>
            <p className="font-body text-base md:text-lg text-background/90 leading-relaxed">
              Insights on architectural trends, material innovation, and the evolution of interior psychology.
            </p>
          </div>
          <div className="flex flex-col justify-center">
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row w-full gap-0">
              <input
                type="email"
                placeholder="EMAIL ADDRESS"
                value={newsletterEmail}
                onChange={(event) => setNewsletterEmail(event.target.value)}
                required
                className="flex-1 bg-transparent border-b-2 border-border/30 px-4 py-4 font-display text-xs tracking-widest focus:outline-none focus:border-primary transition-colors text-background placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                disabled={isSubmittingNewsletter}
                className="bg-background text-foreground px-8 py-4 font-display text-xs font-bold tracking-widest hover:bg-primary hover:text-primary-foreground transition-colors disabled:opacity-50 whitespace-nowrap mt-2 sm:mt-0"
              >
                {isSubmittingNewsletter ? "..." : "SUBSCRIBE"}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-border/30 gap-4 text-xs text-muted-foreground uppercase tracking-widest font-body">
          <p>© 2026 Elegant Interior Works. All Rights Reserved.</p>
          <div className="flex gap-5">
            <a className="hover:text-primary transition-colors" href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a className="hover:text-primary transition-colors" href="https://pinterest.com" target="_blank" rel="noopener noreferrer">Pinterest</a>
            <a className="hover:text-primary transition-colors" href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
