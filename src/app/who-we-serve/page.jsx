"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const audiences = [
  {
    title: "Non-Resident Indians (NRIs)",
    desc:
      "NRIs managing property matters remotely who require verified execution, legal clarity, and a trusted on-ground representative in India.",
    image: "/images/serve-nri.jpg",
  },
  {
    title: "Overseas Indians & PIOs",
    desc:
      "Individuals of Indian origin living abroad who face documentation gaps, inheritance complexity, or legacy land challenges.",
    image: "/images/serve-pio.jpg",
  },
  {
    title: "Families Managing Ancestral Assets",
    desc:
      "Families dealing with shared ownership, succession planning, disputes, or unclear property records across generations.",
    image: "/images/serve-family.jpg",
  },
  {
    title: "High-Net-Worth Investors",
    desc:
      "Clients seeking disciplined, risk-aware property advisory focused on long-term security rather than speculation.",
    image: "/images/serve-investor.jpg",
  },
];

export default function WhoWeServePage() {
  const containerRef = useRef(null);

  useEffect(() => {
    const items = containerRef.current.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("show", entry.isIntersecting);
        });
      },
      { threshold: 0.15 }
    );

    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main ref={containerRef} className="w-full overflow-hidden">

      {/* ================= HERO ================= */}
      <section className="relative min-h-[65vh] sm:min-h-[75vh] flex items-center justify-center text-center">
        <Image
          src="/images/who-we-serve-hero.jpg"
          alt="Who we serve background"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-[#2f4687] via-[#6f84c4] to-white" />

        <div className="relative z-10 max-w-4xl px-4 sm:px-6">
          <h1 className="reveal text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight">
            Who We Serve
          </h1>
          <p className="reveal mt-5 sm:mt-6 text-base sm:text-lg text-slate-100 leading-relaxed delay-150">
            We work exclusively with clients who value clarity, accountability,
            and disciplined execution when distance makes property matters complex.
          </p>
        </div>
      </section>

      {/* ================= AUDIENCE ================= */}
      <section className="py-20 sm:py-32 bg-gradient-to-b from-[#f3f6ff] via-white to-[#eef2ff]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">

          <div className="text-center mb-14 sm:mb-20 reveal">
            <div className="mx-auto mb-4 h-1 w-24 bg-blue-600 rounded-full" />
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900">
              Clients We Work With
            </h2>
          </div>

          <div className="space-y-16 sm:space-y-24">
            {audiences.map((item, index) => (
              <div
                key={index}
                className="reveal grid md:grid-cols-2 gap-10 sm:gap-16 items-center"
              >
                <div
                  className={`relative h-[260px] sm:h-[340px] rounded-3xl overflow-hidden ${
                    index % 2 === 1 ? "md:order-2" : ""
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-slate-700 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= PHILOSOPHY ================= */}
      <section className="py-20 sm:py-28 bg-gradient-to-b from-white to-[#f3f6ff]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center reveal">
          <h3 className="text-xl sm:text-2xl font-semibold text-slate-900">
            A Relationship-First Engagement Model
          </h3>
          <p className="mt-5 sm:mt-6 text-slate-600 leading-relaxed">
            We intentionally work with a limited number of clients to maintain
            independence, unbiased advice, and full accountability throughout
            every engagement.
          </p>
        </div>
      </section>

      {/* ================= ANIMATIONS ================= */}
      <style jsx>{`
        .reveal {
          opacity: 0;
          transform: translateY(28px) scale(0.96);
          transition:
            opacity 0.5s ease,
            transform 0.6s cubic-bezier(0.25, 1, 0.4, 1);
        }

        .reveal.show {
          opacity: 1;
          transform: translateY(0) scale(1);
        }

        .delay-150 {
          transition-delay: 150ms;
        }
      `}</style>

    </main>
  );
}
