"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { pushToast } from "@/components/ui/toaster";

const testimonials = [
  {
    name: "ALEXANDRA CHEN",
    content: "The attention to detail and structural integrity was extraordinary. A masterful architectural interpretation of our lifestyle.",
  },
  {
    name: "JAMES MORRISON",
    content: "Sophisticated, functional, and breathtaking. Our new headquarters reflects the exact caliber of excellence we demand.",
  },
];

const initialFormState = {
  name: "",
  email: "",
  phone: "",
  message: "",
  service: "residential",
};

export function ContactSection() {
  const [formState, setFormState] = useState(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      if (!response.ok) {
        throw new Error("Contact submission failed");
      }

      setFormState(initialFormState);
      setIsSubmitted(true);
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
    <section id="contact" className="w-full bg-background border-t border-border">
      <div className="max-w-[1440px] mx-auto min-h-[800px] flex flex-col md:flex-row">
        {/* Left Side: Testimonials (Sticky) */}
        <div className="w-full md:w-2/5 p-10 lg:p-20 border-b md:border-b-0 md:border-r border-border relative">
          <div className="md:sticky md:top-32">
            <h2 className="font-display text-4xl lg:text-[48px] font-bold tracking-tight mb-16 text-foreground">
              Client Perspectives
            </h2>
            
            <div className="relative h-[240px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTestimonial}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 flex flex-col justify-center"
                >
                  <p className="font-display text-2xl lg:text-[32px] leading-[1.3] text-foreground mb-8">
                    "{testimonials[activeTestimonial].content}"
                  </p>
                  <p className="font-body text-[12px] font-semibold uppercase tracking-widest text-muted-foreground">
                    {testimonials[activeTestimonial].name}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
            
            <div className="flex gap-4 mt-8">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`h-1 transition-all duration-300 ${
                    activeTestimonial === idx ? "w-12 bg-primary" : "w-6 bg-border"
                  }`}
                  aria-label={`View testimonial ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Contact Form */}
        <div className="w-full md:w-3/5 p-10 lg:p-20 bg-surface">
          <div className="max-w-xl mx-auto">
            <div className="mb-12">
              <p className="font-body text-xs font-bold uppercase tracking-[2px] text-primary mb-4">Start A Project</p>
              <h3 className="font-display text-3xl font-bold text-foreground">Project Inquiry</h3>
            </div>

            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center p-12 bg-background border border-border text-center h-[400px]"
              >
                <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  <CheckCircle2 className="h-8 w-8 text-primary" />
                </div>
                <h4 className="font-display text-2xl font-bold mb-4">Inquiry Submitted</h4>
                <p className="font-body text-muted-foreground">
                  Thank you for your interest. A member of our design team will contact you shortly to arrange a consultation.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                <div className="group flex flex-col relative w-full pt-4">
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full h-12 bg-transparent border-0 border-b border-foreground focus:ring-0 focus:border-b-2 focus:border-primary px-0 text-foreground text-sm font-semibold transition-all peer placeholder-transparent z-10"
                    placeholder="FULL NAME"
                    id="name"
                  />
                  <label htmlFor="name" className="absolute text-xs font-bold uppercase tracking-widest text-muted-foreground transition-all peer-focus:-top-2 peer-focus:text-[10px] peer-focus:text-primary peer-valid:-top-2 peer-valid:text-[10px] top-7 cursor-text z-0">
                    Full Name
                  </label>
                </div>

                <div className="group flex flex-col relative w-full pt-4">
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full h-12 bg-transparent border-0 border-b border-foreground focus:ring-0 focus:border-b-2 focus:border-primary px-0 text-foreground text-sm font-semibold transition-all peer placeholder-transparent z-10"
                    placeholder="EMAIL ADDRESS"
                    id="email"
                  />
                  <label htmlFor="email" className="absolute text-xs font-bold uppercase tracking-widest text-muted-foreground transition-all peer-focus:-top-2 peer-focus:text-[10px] peer-focus:text-primary peer-valid:-top-2 peer-valid:text-[10px] top-7 cursor-text z-0">
                    Email Address
                  </label>
                </div>

                <div className="group flex flex-col relative w-full pt-4">
                  <select
                    id="service"
                    aria-label="Service Type"
                    value={formState.service}
                    onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                    className="w-full h-12 bg-transparent border-0 border-b border-foreground focus:ring-0 focus:border-b-2 focus:border-primary px-0 text-foreground text-sm font-semibold uppercase tracking-widest appearance-none"
                  >
                    <option value="residential">Residential Design</option>
                    <option value="commercial">Commercial Spaces</option>
                    <option value="furniture">Custom Furniture</option>
                    <option value="planning">Spatial Planning</option>
                  </select>
                </div>

                <div className="group flex flex-col relative w-full pt-4 mt-4">
                  <textarea
                    required
                    rows={1}
                    value={formState.message}
                    onChange={(e) => {
                      e.target.style.height = 'auto';
                      e.target.style.height = e.target.scrollHeight + 'px';
                      setFormState({ ...formState, message: e.target.value });
                    }}
                    className="w-full min-h-[48px] bg-transparent border-0 border-b border-foreground focus:ring-0 focus:border-b-2 focus:border-primary px-0 text-foreground text-sm font-semibold transition-all peer placeholder-transparent resize-none overflow-hidden z-10"
                    placeholder="PROJECT DETAILS"
                    id="message"
                  />
                  <label htmlFor="message" className="absolute text-xs font-bold uppercase tracking-widest text-muted-foreground transition-all peer-focus:-top-2 peer-focus:text-[10px] peer-focus:text-primary peer-valid:-top-2 peer-valid:text-[10px] top-7 cursor-text z-0">
                    Project Details
                  </label>
                </div>

                <div className="mt-8">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-14 bg-primary text-primary-foreground text-sm font-bold uppercase tracking-widest hover:bg-foreground hover:text-background transition-colors duration-300 disabled:opacity-50"
                  >
                    {isSubmitting ? "Submitting Inquiry..." : "Submit Inquiry"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
