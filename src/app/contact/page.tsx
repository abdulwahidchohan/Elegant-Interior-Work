"use client";

import { useState } from "react";
import { pushToast } from "@/components/ui/toaster";
import { Reveal } from "@/components/reveal";

const realImage = (filename: string) => `/images/real/${encodeURIComponent(filename)}`;

const initialFormState = {
  name: "",
  email: "",
  service: "RESIDENTIAL",
  timeline: "IMMEDIATE",
  message: "",
};

export default function ContactPage() {
  const [formState, setFormState] = useState(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const payload = {
        name: formState.name,
        email: formState.email,
        service: formState.service,
        message: `Timeline: ${formState.timeline}\n\n${formState.message}`,
      };

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Contact submission failed");
      }

      setFormState(initialFormState);
      pushToast({
        variant: "success",
        title: "Inquiry Received",
        description: "Our design team will contact you within 24 hours.",
      });
    } catch (error) {
      console.error(error);
      pushToast({
        variant: "error",
        title: "Submission Error",
        description: "Please verify your information and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-background text-foreground">
      <main className="w-full">
        {/* Hero Section: Client Voices */}
        <section className="min-h-[360px] md:min-h-[716px] flex items-center px-5 sm:px-10 md:px-24 py-16 md:py-20 bg-background max-w-[1920px] mx-auto">
          <Reveal className="w-full md:w-2/3">
            <p className="font-body text-xs uppercase tracking-[0.2em] text-primary mb-8 font-bold">CLIENT VOICES</p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[0.9] text-foreground mb-12">
              "THEIR ATTENTION TO MATERIAL INTEGRITY TRANSFORMED OUR SPACE INTO A LIVING MONOGRAPH."
            </h1>
            <div className="flex items-center gap-6">
              <div className="w-16 h-[1px] bg-border"></div>
              <div>
                <p className="font-display font-bold text-lg">MARCUS &amp; ELENA VANCE</p>
                <p className="font-body text-xs uppercase tracking-widest text-muted-foreground font-bold">PRIVATE RESIDENCE, ZURICH</p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Main Split Content: Form and Secondary Testimonials */}
        <section className="grid grid-cols-1 lg:grid-cols-12 bg-surface min-h-screen">
          {/* Left: Contact Form */}
          <Reveal className="col-span-12 lg:col-span-7 bg-background p-5 sm:p-10 md:p-24 flex flex-col justify-center border-t border-border">
            <div className="max-w-2xl w-full mx-auto lg:ml-auto lg:mr-0">
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter mb-4 text-foreground">START YOUR PROJECT</h2>
              <p className="font-body text-muted-foreground mb-16 leading-relaxed max-w-md">
                We accept a limited number of commissions annually to ensure architectural excellence and meticulous execution.
              </p>
              
              <form className="space-y-12" onSubmit={handleSubmit}>
                <div className="group relative">
                  <label className="font-body text-xs uppercase tracking-widest text-muted-foreground font-bold block mb-2 group-focus-within:text-primary transition-colors">NAME</label>
                  <input 
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-border focus:border-primary focus:ring-0 px-0 py-4 font-body outline-none transition-all placeholder:text-muted-foreground/30 font-bold" 
                    placeholder="Johnathan Doe" 
                    type="text" 
                  />
                </div>
                
                <div className="group relative">
                  <label className="font-body text-xs uppercase tracking-widest text-muted-foreground font-bold block mb-2 group-focus-within:text-primary transition-colors">EMAIL ADDRESS</label>
                  <input 
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-border focus:border-primary focus:ring-0 px-0 py-4 font-body outline-none transition-all placeholder:text-muted-foreground/30 font-bold" 
                    placeholder="hello@studio.com" 
                    type="email" 
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="group relative">
                    <label htmlFor="project-type" className="font-body text-xs uppercase tracking-widest text-muted-foreground font-bold block mb-2 group-focus-within:text-primary transition-colors">PROJECT TYPE</label>
                    <select 
                      id="project-type"
                      aria-label="Project Type"
                      value={formState.service}
                      onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                      className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-border focus:border-primary focus:ring-0 px-0 py-4 font-body font-bold outline-none transition-all appearance-none"
                    >
                      <option>RESIDENTIAL</option>
                      <option>COMMERCIAL</option>
                      <option>HOSPITALITY</option>
                      <option>CONSULTATION</option>
                    </select>
                  </div>
                  <div className="group relative">
                    <label htmlFor="timeline" className="font-body text-xs uppercase tracking-widest text-muted-foreground font-bold block mb-2 group-focus-within:text-primary transition-colors">TIMELINE</label>
                    <select 
                      id="timeline"
                      aria-label="Timeline"
                      value={formState.timeline}
                      onChange={(e) => setFormState({ ...formState, timeline: e.target.value })}
                      className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-border focus:border-primary focus:ring-0 px-0 py-4 font-body font-bold outline-none transition-all appearance-none"
                    >
                      <option>IMMEDIATE</option>
                      <option>3-6 MONTHS</option>
                      <option>6-12 MONTHS</option>
                      <option>FUTURE PLANNING</option>
                    </select>
                  </div>
                </div>
                
                <div className="group relative">
                  <label className="font-body text-xs uppercase tracking-widest text-muted-foreground font-bold block mb-2 group-focus-within:text-primary transition-colors">PROJECT DETAILS</label>
                  <textarea 
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-border focus:border-primary focus:ring-0 px-0 py-4 font-body font-bold outline-none transition-all placeholder:text-muted-foreground/30 resize-none" 
                    placeholder="Briefly describe your vision..." 
                    rows={4}
                  />
                </div>
                
                <button 
                  disabled={isSubmitting}
                  className="bg-primary text-primary-foreground font-display font-bold uppercase tracking-widest text-xs px-12 py-6 hover:bg-foreground hover:text-background transition-all duration-300 w-full md:w-auto disabled:opacity-50" 
                  type="submit"
                >
                  {isSubmitting ? "SUBMITTING..." : "SUBMIT INQUIRY"}
                </button>
              </form>
            </div>
          </Reveal>

          {/* Right: Secondary Testimonials & Imagery */}
          <Reveal className="col-span-12 lg:col-span-5 p-5 sm:p-10 md:p-20 flex flex-col justify-between space-y-12 md:space-y-24 bg-surface border-t lg:border-l border-border" delay={0.12}>
            <Reveal className="relative group aspect-[4/5] overflow-hidden bg-background">
              <img 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                alt="Glass boardroom with warm lighting and textured walls" 
                src={realImage("WhatsApp Image 2026-05-09 at 3.04.12 PM (18).jpeg")} 
              />
            </Reveal>
            <div className="space-y-16">
              <Reveal className="border-l border-border pl-8 py-2" delay={0.06}>
                <p className="font-body text-lg italic text-foreground mb-6 leading-relaxed">
                  "The boardroom now feels calm and decisive. Glass, brick, and light are balanced with a clarity we didn't think was possible."
                </p>
                <p className="font-body text-xs uppercase tracking-widest font-bold">OPERATIONS DIRECTOR, CORPORATE HQ</p>
              </Reveal>
              <Reveal className="border-l border-border pl-8 py-2" delay={0.12}>
                <p className="font-body text-lg italic text-foreground mb-6 leading-relaxed">
                  "Their timber screen and stone detailing turned a corridor into a destination. The craftsmanship feels intentional and lasting."
                </p>
                <p className="font-body text-xs uppercase tracking-widest font-bold">PRIVATE RESIDENCE CLIENT</p>
              </Reveal>
            </div>
            <Reveal className="grid grid-cols-2 gap-4" delay={0.16}>
              <img 
                className="w-full aspect-square object-cover" 
                alt="Vertical timber screen with warm finish" 
                src={realImage("WhatsApp Image 2026-05-09 at 3.04.12 PM (15).jpeg")} 
              />
              <img 
                className="w-full aspect-square object-cover" 
                alt="Marble stair landing with glass balustrade" 
                src={realImage("WhatsApp Image 2026-05-09 at 3.04.12 PM (6).jpeg")} 
              />
            </Reveal>
          </Reveal>
        </section>
      </main>
    </div>
  );
}
