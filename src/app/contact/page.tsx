"use client";

import { useState } from "react";
import { pushToast } from "@/components/ui/toaster";
import { Reveal } from "@/components/reveal";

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
                alt="minimalist architectural interior with natural light" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAey2CEac5RkSr1BVBY-nmf-F-ztpcZ9IIMom_Kw6PxDhaAlRgnqg_9xGtNqxR9sNPkYWgdsQUlqubrQr8oL-nBXrC5KI9xqEACx43SCGexyG5Ge41auq4tN7CxgjF05nNv2XdFHPPiuHlDdLttJ9bWHOG4bYaFBv1C-1j4NSztJeXDMisd8txag4VGS1AAw79CKIappzKhoTk00FWcrAfiqZ22IrI-hUuhdP6lsH8pN_mrbdnBMrReZlp8rGcSwM--gYlHEVfYbRM" 
              />
            </Reveal>
            <div className="space-y-16">
              <Reveal className="border-l border-border pl-8 py-2" delay={0.06}>
                <p className="font-body text-lg italic text-foreground mb-6 leading-relaxed">
                  "Elegant Interior Works doesn't just design rooms; they curate atmospheres. Every corner of our hotel now speaks of silent luxury."
                </p>
                <p className="font-body text-xs uppercase tracking-widest font-bold">SOFIA CHEN, DIRECTOR AT LUMINARA</p>
              </Reveal>
              <Reveal className="border-l border-border pl-8 py-2" delay={0.12}>
                <p className="font-body text-lg italic text-foreground mb-6 leading-relaxed">
                  "A seamless process from the first sketch to the final installation. Their technical precision is unmatched in the industry."
                </p>
                <p className="font-body text-xs uppercase tracking-widest font-bold">DAVID KORDA, KORDA DEVELOPMENTS</p>
              </Reveal>
            </div>
            <Reveal className="grid grid-cols-2 gap-4" delay={0.16}>
              <img 
                className="w-full aspect-square object-cover" 
                alt="detail shot of a textured linen curtain" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLXHbaU3V906YXBzaTGsS_9MBOkI85PEZZ-jm4X78RjdvTo9j7xT3tyahZoSORoSSZJ2jfO8iK-i-WgQzNhvYMscH1wfIteAtrsFvqLfJcVp74pXwO6J-L7lChDw58Ou1Ao-OlDgHHYbhf2nNtFPLNN9qjmKm2EGgIaEIoCmXlR5pNnEiz1tEaKp3b1OTCUYP3py25_JgKZOn1Fx6m--4wbVOBMeEZzRyIZLQvfal7-7XkO2bjno7pWqG_rbCFd5u7wYvhwof6MSw" 
              />
              <img 
                className="w-full aspect-square object-cover" 
                alt="close up of a designer chair" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVxnz8M1tWSUUP8O2fJXzkwWhYwNTcs6rZJZnvC-8PQTiCs6OwlwrjVUKrcFC7PdN5fUX7LhS1eIyJloObnSRvtQzuEoD-dS3DVMEsGDz5yVY2DXH7SjuxALXuXfnZ2B8owOHgQeS4kq_vlnaONhtmmU6_XiW7p9ZC79u5Z9c_8TJHw7NE5uwaslRYF0MRbS_W69m6qLKmHmH9Dw6DyfD04iHtsLg31aXUQypJ-9ZaIUReRSn79OW-Jg2a8q9dEUU3877ecyFaQ8M" 
              />
            </Reveal>
          </Reveal>
        </section>
      </main>
    </div>
  );
}
