"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export default function AboutPage() {
  const ref = useRef(null);

  useEffect(() => {
    const items = ref.current.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("show", entry.isIntersecting);
        });
      },
      { threshold: 0.2 }
    );

    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main ref={ref} className="w-full">

      {/* ================= ABOUT HERO ================= */}
      <section className="relative min-h-[60vh] flex items-center justify-center text-center">
        <Image
          src="/images/about-hero.jpg"
          alt="Locate Your Property professional background"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-slate-900/70" />

        <div className="relative z-10 max-w-4xl px-5 sm:px-6 reveal">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white">
            Built on Trust. Driven by Clarity.
          </h1>
          <p className="mt-4 sm:mt-5 text-base sm:text-lg text-slate-200 leading-relaxed">
            Locate Your Property exists to safeguard NRI property interests in India
            through transparency, independent representation, and disciplined
            on-ground execution.
          </p>
        </div>
      </section>

      {/* ================= VISION ================= */}
      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 grid md:grid-cols-2 gap-12 sm:gap-14 items-center group">

          {/* IMAGE — ALWAYS FIRST ON MOBILE */}
          <div className="flex justify-center reveal order-1 md:order-1">
            <Image
              src="/images/about-vision.jpg"
              alt="Vision discussion"
              width={360}
              height={360}
              className="rounded-full object-cover aspect-square transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-lg"
            />
          </div>

          {/* TEXT — ALWAYS AFTER IMAGE ON MOBILE */}
          <div className="flex flex-col justify-center text-center md:text-left reveal order-2 md:order-2">
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900">
              Our Vision
            </h2>
            <p className="mt-4 sm:mt-5 text-base sm:text-lg text-slate-700 leading-relaxed">
              To become the most trusted property concierge for NRIs worldwide,
              ensuring that distance never compromises ownership, legality, or
              peace of mind.
            </p>
          </div>

        </div>
      </section>

      {/* ================= MISSION ================= */}
      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 grid md:grid-cols-2 gap-12 sm:gap-14 items-center group">

          {/* IMAGE FIRST ON MOBILE */}
          <div className="flex justify-center reveal order-1 md:order-2">
            <Image
              src="/images/about-mission.jpg"
              alt="Mission execution"
              width={360}
              height={360}
              className="rounded-full object-cover aspect-square transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-lg"
            />
          </div>

          {/* TEXT SECOND ON MOBILE */}
          <div className="flex flex-col justify-center text-center md:text-left reveal order-2 md:order-1">
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900">
              Our Mission
            </h2>
            <p className="mt-4 sm:mt-5 text-base sm:text-lg text-slate-700 leading-relaxed">
              We operate as an independent, conflict-free partner for NRIs by
              combining legal diligence, verified processes, and accountable
              execution, supported by clear communication and structured reporting.
            </p>
          </div>

        </div>
      </section>

      {/* ================= STORY ================= */}
      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 grid md:grid-cols-2 gap-12 sm:gap-14 items-center group">

          {/* IMAGE FIRST ON MOBILE */}
          <div className="flex justify-center reveal order-1 md:order-1">
            <Image
              src="/images/about-story.jpg"
              alt="Locate Your Property story"
              width={360}
              height={360}
              className="rounded-full object-cover aspect-square transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-lg"
            />
          </div>

          {/* TEXT SECOND ON MOBILE */}
          <div className="flex flex-col justify-center text-center md:text-left reveal order-2 md:order-2">
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900">
              Our Story
            </h2>
            <p className="mt-4 sm:mt-5 text-base sm:text-lg text-slate-700 leading-relaxed">
              Locate Your Property was created to solve a recurring problem faced by
              NRIs navigating property ownership in India without reliable,
              unbiased on-ground support. We bridge that gap by acting solely in
              the client’s interest, with accountability as our foundation.
            </p>
          </div>

        </div>
      </section>

      {/* ================= ANIMATION ONLY ================= */}
      <style jsx>{`
        .reveal {
          opacity: 0;
          transform: translateY(26px) scale(0.96);
          transition:
            opacity 0.45s ease,
            transform 0.45s cubic-bezier(0.25, 1, 0.4, 1);
          will-change: transform, opacity;
        }

        .reveal.show {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      `}</style>

    </main>
  );
}
