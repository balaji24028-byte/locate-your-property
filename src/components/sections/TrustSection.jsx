"use client";

import { useEffect, useRef } from "react";

const points = [
  "Exclusively focused on NRI property matters",
  "Independent & conflict-free representation",
  "Strong legal and documentation expertise",
  "On-ground execution with global reporting",
  "Single point of accountability",
  "Transparent reporting with documented audit trails",
];

export default function TrustSection() {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;

    const items = ref.current.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          } else {
            entry.target.classList.remove("show"); // ✅ KEY FIX
          }
        });
      },
      {
        threshold: 0.18,
        rootMargin: "0px 0px -60px 0px",
      }
    );

    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative overflow-hidden">

      {/* FULL CONNECTED BACKGROUND */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(29,56,142)_0%,#1e3a8a_35%,#4f6fcf_65%,#f8fafc_100%)]" />

      {/* SOFT DEPTH GLOW */}
      <div className="absolute top-32 left-1/2 -translate-x-1/2 w-[120%] h-80 bg-blue-300/20 blur-3xl rounded-full" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-28">

        {/* TITLE */}
        <h2 className="reveal trust-title text-3xl sm:text-4xl font-semibold text-white text-center mb-16">
          Why Global NRIs Trust Locate Your Property
        </h2>

        {/* CARDS */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {points.map((item, index) => (
            <div
              key={index}
              style={{ transitionDelay: `${index * 90}ms` }}
              className="reveal trust-card"
            >
              {item}
            </div>
          ))}
        </div>

      </div>

      {/* ANIMATIONS — FAST, REPEATABLE */}
      <style jsx>{`
        .reveal {
          opacity: 0;
          transform: translateY(18px);
          transition:
            opacity 0.45s ease-out,
            transform 0.45s ease-out;
          will-change: opacity, transform;
        }

        .reveal.show {
          opacity: 1;
          transform: translateY(0);
        }

        .trust-title {
          text-shadow: 0 6px 22px rgba(0, 0, 0, 0.35);
        }

        .trust-card {
          background: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.96),
            rgba(245, 248, 255, 0.96)
          );
          border-radius: 20px;
          padding: 32px 28px;
          font-size: 0.95rem;
          line-height: 1.6;
          font-weight: 500;
          color: #0f172a;
          border: 1px solid rgba(15, 23, 42, 0.08);
          box-shadow: 0 14px 34px rgba(15, 23, 42, 0.12);
        }
      `}</style>

    </section>
  );
}
