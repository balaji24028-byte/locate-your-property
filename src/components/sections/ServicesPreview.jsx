"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

const services = [
  {
    title: "Property Discovery & Verification",
    desc: "Identification, verification, and validation of ancestral, disputed, and newly identified properties across India.",
    link: "/services/property-discovery",
  },
  {
    title: "Documentation & Compliance",
    desc: "Handling registrations, mutations, tax compliance, and statutory documentation with complete accuracy.",
    link: "/services/documentation-compliance",
  },
  {
    title: "Legal & Litigation Support",
    desc: "Strategic coordination and case management for property disputes, claims, and court proceedings.",
    link: "/services/legal-litigation",
  },
  {
    title: "Buying & Selling Assistance",
    desc: "Independent transaction execution ensuring fair valuation, verified parties, and risk-free closure.",
    link: "/services/buy-sell",
  },
  {
    title: "Investment Consulting (Premium)",
    desc: "Advisory services for high-value property investments focused on long-term security and returns.",
    link: "/services/investment-consulting",
  },
  {
    title: "Property Management Services",
    desc: "Ongoing oversight including rentals, maintenance, inspections, and structured reporting for NRIs.",
    link: "/services/property-management",
  },
];

export default function ServicesSection() {
  const ref = useRef(null);

  useEffect(() => {
    const elements = ref.current.querySelectorAll("[data-scroll]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("opacity-0", !entry.isIntersecting);
          entry.target.classList.toggle("translate-y-10", !entry.isIntersecting);
          entry.target.classList.toggle("rotate-y-90", !entry.isIntersecting);
          entry.target.classList.toggle("scale-x-0", !entry.isIntersecting);
        });
      },
      { threshold: 0.25 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={ref}
      className="bg-gradient-to-b from-slate-100 via-white to-slate-200"
    >
      {/* HEADER */}
      <div className="pt-14 sm:pt-16 pb-8 sm:pb-10 text-center">
        <div
          data-scroll
          className="mx-auto mb-3 h-1 w-20 sm:w-24 bg-blue-600 rounded-full
          transition-transform duration-700 md:duration-1000 origin-left scale-x-0"
        />
        <h2
          data-scroll
          className="text-2xl sm:text-3xl font-semibold text-slate-900
          opacity-0 translate-y-10 transition-all duration-500 md:duration-700"
        >
          Our Services
        </h2>
      </div>

      {/* SERVICES GRID */}
      <div className="pb-16 sm:pb-20 max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              data-scroll
              style={{ transitionDelay: `${index * 120}ms` }}
              className="
                rounded-3xl px-8 sm:px-12 py-12 sm:py-16
                bg-gradient-to-br from-white via-slate-50 to-blue-50
                border border-slate-200 shadow-sm
                flex flex-col
                opacity-0 translate-y-10
                transition-all duration-500 md:duration-700
                [transform-style:preserve-3d]
                rotate-y-90
              "
            >
              <Link href={service.link}>
                <div className="mb-5 h-1 w-12 bg-blue-500 rounded-full" />
                <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-slate-700 leading-relaxed mb-8 sm:mb-10">
                  {service.desc}
                </p>
              </Link>

              <div className="mt-auto flex justify-center">
                <Link
                  href="/contact"
                  className="px-8 py-3 bg-blue-600 text-white rounded-full text-sm font-medium"
                >
                  Enquire Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* HOW WE WORK */}
      <div className="pb-20 sm:pb-24">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <div className="text-center mb-8">
            <div
              data-scroll
              className="mx-auto mb-3 h-1 w-16 sm:w-20 bg-blue-600 rounded-full
              transition-transform duration-[900ms] md:duration-[1200ms] origin-left scale-x-0"
            />
            <h3
              data-scroll
              className="text-xl sm:text-2xl font-semibold text-slate-900
              opacity-0 translate-y-10 transition-all duration-500 md:duration-700"
            >
              How We Work
            </h3>
          </div>

          {/* PROGRESS LINE */}
          <div className="relative mb-12 sm:mb-14">
            <div className="absolute top-1/2 left-0 w-full h-[2px] bg-slate-200 rounded-full" />
            <div
              data-scroll
              className="absolute top-1/2 left-0 h-[2px] bg-blue-600 rounded-full w-full
              transition-transform duration-[900ms] md:duration-[1600ms] origin-left scale-x-0"
            />
          </div>

          {/* STEPS */}
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10 sm:gap-12 text-center">
            {[
              "Understand Your Requirement",
              "Verify & Structure the Approach",
              "Execute On-Ground with Accountability",
              "Report Transparently at Every Stage",
            ].map((step, index) => (
              <div
                key={index}
                data-scroll
                style={{ transitionDelay: `${index * 160}ms` }}
                className="opacity-0 translate-y-10 transition-all duration-500 md:duration-700"
              >
                <div className="mb-3 text-lg font-semibold text-blue-700">
                  {index + 1}
                </div>
                <p className="text-slate-600 leading-relaxed">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
