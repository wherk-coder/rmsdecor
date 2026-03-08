"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function NavButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="inline-block border border-[#333333] text-[#333333] px-6 py-2 text-xs tracking-[0.25em] uppercase font-medium hover:bg-[#333333] hover:text-white transition-colors duration-200"
    >
      {children}
    </a>
  );
}

function BackButton({ href }: { href: string }) {
  return (
    <a
      href={href}
      className="inline-block text-xs tracking-[0.2em] uppercase text-[#333333] hover:opacity-60 transition-opacity duration-200 mb-8"
    >
      ← Back
    </a>
  );
}

function HomeSection() {
  const { ref, inView } = useInView();
  return (
    <section
      id="home"
      ref={ref as React.Ref<HTMLElement>}
      className="min-h-screen flex flex-col md:flex-row"
    >
      {/* Left: text */}
      <div
        className={`flex-1 flex flex-col justify-center px-10 md:px-16 lg:px-24 py-16 md:py-0 transition-all duration-700 ${
          inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-[0.3em] uppercase text-[#333333] mb-4">
          RMS Decor
        </h1>
        <h3 className="text-xs md:text-sm tracking-[0.25em] uppercase text-[#777777] font-normal mb-8">
          Design. Build. By Gabrielle Schwartz
        </h3>
        <p className="text-sm md:text-base text-[#555555] leading-relaxed max-w-md mb-10">
          The smallest details can make a real impact when it comes to designing
          a space, but only a true professional knows how to bring these details
          together to create a seamless design. That&apos;s where we come in.
          RMS Decor opened for business in 2015 and are dedicated to helping
          each client fall in love with their revamped space. Get in touch to
          find out what we can do for your design project.
        </p>
        <div className="flex flex-wrap gap-3">
          <NavButton href="#work">Work</NavButton>
          <NavButton href="#about">About</NavButton>
          <NavButton href="#contact">Contact</NavButton>
        </div>
      </div>

      {/* Right: image */}
      <div className="flex-1 relative min-h-[50vh] md:min-h-screen">
        <Image
          src="/images/image01.jpg"
          alt="Living room with fireplace"
          fill
          className="object-cover"
          priority
        />
      </div>
    </section>
  );
}

function WorkSection() {
  const { ref, inView } = useInView();
  return (
    <section
      id="work"
      ref={ref as React.Ref<HTMLElement>}
      className="min-h-screen flex flex-col md:flex-row"
    >
      {/* Left: image */}
      <div className="flex-1 relative min-h-[50vh] md:min-h-screen order-2 md:order-1">
        <Image
          src="/images/image03.jpg"
          alt="Industrial loft with rocking chair"
          fill
          className="object-cover"
        />
      </div>

      {/* Right: text */}
      <div
        className={`flex-1 flex flex-col justify-center px-10 md:px-16 lg:px-24 py-16 md:py-0 order-1 md:order-2 transition-all duration-700 ${
          inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <BackButton href="#home" />
        <h2 className="text-3xl md:text-4xl font-light tracking-[0.3em] uppercase text-[#333333] mb-8">
          Work
        </h2>
        <p className="text-sm md:text-base text-[#555555] leading-relaxed max-w-md">
          The owners of this space sought to retain the architecture but soften
          its formality. This was done through the clever use of stylish
          furnishings and the innovative use of form and color, which
          dramatically transformed the space.
        </p>
      </div>
    </section>
  );
}

function AboutSection() {
  const { ref, inView } = useInView();
  return (
    <section
      id="about"
      ref={ref as React.Ref<HTMLElement>}
      className="min-h-screen flex flex-col md:flex-row"
    >
      {/* Left: text */}
      <div
        className={`flex-1 flex flex-col justify-center px-10 md:px-16 lg:px-24 py-16 md:py-0 transition-all duration-700 ${
          inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <BackButton href="#home" />
        <h2 className="text-3xl md:text-4xl font-light tracking-[0.3em] uppercase text-[#333333] mb-8">
          About
        </h2>
        <p className="text-sm md:text-base text-[#555555] leading-relaxed max-w-md">
          This venue was completely reimagined to create a timeless space that
          builds appeal and interest through layered decor elements. The final
          result exceeded the clients&apos; expectations and has become a design
          focal point.
        </p>
      </div>

      {/* Right: image */}
      <div className="flex-1 relative min-h-[50vh] md:min-h-screen">
        <Image
          src="/images/image02.jpg"
          alt="Plant on pallet table"
          fill
          className="object-cover"
        />
      </div>
    </section>
  );
}

type FormStatus = "idle" | "submitting" | "success" | "error";

function ContactSection() {
  const { ref, inView } = useInView();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  };

  return (
    <section
      id="contact"
      ref={ref as React.Ref<HTMLElement>}
      className="min-h-screen bg-[#f5f5f5] flex flex-col justify-center px-10 md:px-16 lg:px-32 py-16"
    >
      <div
        className={`max-w-xl transition-all duration-700 ${
          inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <BackButton href="#home" />

        {status === "success" ? (
          <div>
            <h2 className="text-3xl md:text-4xl font-light tracking-[0.3em] uppercase text-[#333333] mb-8">
              Contact
            </h2>
            <p className="text-sm md:text-base text-[#555555] leading-relaxed mb-8">
              Thank you! We will be in touch soon!
            </p>
            <a
              href="#home"
              className="inline-block border border-[#333333] text-[#333333] px-6 py-2 text-xs tracking-[0.25em] uppercase font-medium hover:bg-[#333333] hover:text-white transition-colors duration-200"
            >
              Okay
            </a>
          </div>
        ) : (
          <>
            <h2 className="text-3xl md:text-4xl font-light tracking-[0.3em] uppercase text-[#333333] mb-4">
              Contact
            </h2>
            <p className="text-sm md:text-base text-[#555555] leading-relaxed mb-8">
              Please get in touch to discuss your next project. We look forward
              to hearing from you!
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="bg-transparent border-b border-[#aaaaaa] py-2 text-sm text-[#333333] placeholder-[#aaaaaa] focus:outline-none focus:border-[#333333] transition-colors"
              />
              <input
                type="email"
                placeholder="Email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="bg-transparent border-b border-[#aaaaaa] py-2 text-sm text-[#333333] placeholder-[#aaaaaa] focus:outline-none focus:border-[#333333] transition-colors"
              />
              <textarea
                placeholder="Message"
                required
                rows={4}
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                className="bg-transparent border-b border-[#aaaaaa] py-2 text-sm text-[#333333] placeholder-[#aaaaaa] focus:outline-none focus:border-[#333333] transition-colors resize-none"
              />
              {status === "error" && (
                <p className="text-red-500 text-xs">{errorMsg}</p>
              )}
              <div className="mt-2">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-block border border-[#333333] text-[#333333] px-6 py-2 text-xs tracking-[0.25em] uppercase font-medium hover:bg-[#333333] hover:text-white transition-colors duration-200 disabled:opacity-50"
                >
                  {status === "submitting" ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#f0f0f0] px-10 md:px-16 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex gap-5 items-center">
        {/* Facebook */}
        <a
          href="https://www.facebook.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#555555] hover:text-[#333333] transition-colors"
          aria-label="Facebook"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
          </svg>
        </a>
        {/* Instagram */}
        <a
          href="https://www.instagram.com/rmsbygms/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#555555] hover:text-[#333333] transition-colors"
          aria-label="Instagram"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
        </a>
      </div>
      <p className="text-xs tracking-[0.1em] text-[#888888]">
        © RMS Decor LLC. All rights reserved.
      </p>
    </footer>
  );
}

export default function Home() {
  return (
    <main>
      <HomeSection />
      <WorkSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
