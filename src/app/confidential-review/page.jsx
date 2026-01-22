"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

export default function ConfidentialReviewPage() {
  const ref = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const items = ref.current.querySelectorAll("[data-animate]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("opacity-0", !entry.isIntersecting);
          entry.target.classList.toggle("translate-y-10", !entry.isIntersecting);
          entry.target.classList.toggle("scale-95", !entry.isIntersecting);
        });
      },
      { threshold: 0.25 }
    );

    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const steps = [
    "Private Context Discussion",
    "Understanding Ownership Structure",
    "Reviewing Document Strength",
    "Identifying Inheritance Concerns",
    "Assessing Actual Possession",
    "Evaluating Local Influence",
    "Spotting Early Dispute Signals",
    "Checking Execution Feasibility",
    "Comparing Possible Outcomes",
    "Clarifying the Safest Way Forward",
  ];

  return (
    <main
      ref={ref}
      className="
        relative w-full overflow-hidden
        bg-gradient-to-b
        from-[#eef3ff]
        via-[#f4f7ff]
        to-[#eaf0ff]
        text-slate-900
      "
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-[url('/images/confidential-bg.jpg')] bg-cover bg-center opacity-[0.035]" />

      {/* HERO */}
      <section className="relative min-h-screen flex items-center px-5 sm:px-6">
        <div
          data-animate
          className="max-w-6xl mx-auto opacity-0 translate-y-10 scale-95 transition-all duration-700"
        >
          <span className="inline-block mb-4 sm:mb-5 text-blue-600 font-medium">
            Senior Led | Confidential | Independent
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-6xl font-semibold leading-tight">
            Confidential Property Intelligence Review
          </h1>

          <p className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-slate-600 max-w-3xl">
            A structured clarity exercise for NRIs to understand ownership,
            document strength, on-ground control, and long-term risk — before
            making any property decision in India.
          </p>

          <div className="mt-8 sm:mt-10">
            <button
              onClick={() => router.push("/contact")}
              className="px-8 sm:px-10 py-3 sm:py-4 rounded-full bg-blue-600 text-white font-medium"
            >
              Request Confidential Review
            </button>
          </div>
        </div>
      </section>

      {/* ROADMAP */}
      <section className="relative py-16 sm:py-24 px-5 sm:px-6">
        <div className="max-w-6xl mx-auto text-center mb-12 sm:mb-16">
          <h2
            data-animate
            className="text-2xl sm:text-3xl md:text-4xl font-semibold opacity-0 translate-y-10 transition-all duration-700"
          >
            How the Review Progresses — Step by Step
          </h2>
        </div>

        {/* ===== MOBILE VERTICAL TIMELINE (CLEAN) ===== */}
        <div className="relative md:hidden max-w-xl mx-auto">
          {/* CENTER LINE */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-blue-300/40 -translate-x-1/2" />

          <div className="space-y-12">
            {steps.map((step, i) => (
              <div
                key={i}
                data-animate
                className="relative flex justify-center opacity-0 translate-y-10 scale-95 transition-all duration-700"
              >
                <div className="bg-white/70 backdrop-blur-xl border border-blue-200/40 rounded-2xl p-5 w-full text-center">
                  <h3 className="text-base font-semibold mb-2">
                    {i + 1}. {step}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Each step adds clarity, removes assumptions, and helps you
                    understand where real risks or limitations may exist.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ===== DESKTOP TIMELINE (UNTOUCHED) ===== */}
        <div className="hidden md:block relative max-w-5xl mx-auto">
          <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-blue-300/50 -translate-x-1/2" />

          <div className="space-y-16">
            {steps.map((step, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={i}
                  data-animate
                  className={`relative flex ${
                    isLeft ? "justify-start pr-10" : "justify-end pl-10"
                  } opacity-0 translate-y-10 scale-95 transition-all duration-700`}
                >
                  <div className="absolute left-1/2 top-6 w-4 h-4 bg-blue-600 rounded-full -translate-x-1/2" />

                  <div className="w-[46%] bg-white/70 backdrop-blur-xl border border-blue-200/40 rounded-2xl p-6">
                    <h3 className="text-lg font-semibold mb-2">
                      {i + 1}. {step}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      Each step adds clarity, removes assumptions, and helps you
                      understand where real risks or limitations may exist.
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TRUST GRID */}
      <section className="relative py-16 sm:py-24 px-5 sm:px-6">
        <div className="max-w-6xl mx-auto text-center mb-12 sm:mb-14">
          <h2
            data-animate
            className="text-2xl sm:text-3xl font-semibold text-blue-700 opacity-0 translate-y-10 transition-all duration-700"
          >
            Why This Review Builds Confidence
          </h2>
          <p className="mt-4 text-slate-600 max-w-3xl mx-auto">
            Designed to help NRIs move forward calmly, with clarity and control.
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid sm:grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12">
          {[
            "Clear Scope and Purpose",
            "Understanding Why Issues Escalate",
            "Looking Beyond Just Documents",
            "Recognizing Silent Risks Early",
            "Knowing Who This Review Helps",
            "Clarity on What You Receive",
            "Respect for Privacy and Discretion",
            "Why Structured Reviews Matter",
            "Options After the Review",
            "Confidence Through Understanding",
          ].map((title, i) => (
            <div
              key={i}
              data-animate
              className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-white/70 to-blue-50/70 backdrop-blur-xl border border-blue-200/40
              opacity-0 translate-y-10 scale-95 transition-all duration-700"
            >
              <h4 className="text-lg font-semibold mb-3">
                {i + 1}. {title}
              </h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                This section helps you understand the situation clearly, so
                decisions are made with confidence rather than uncertainty.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-16 sm:py-24 px-5 sm:px-6 text-center">
        <div
          data-animate
          className="max-w-4xl mx-auto opacity-0 translate-y-10 scale-95 transition-all duration-700"
        >
          <h2 className="text-3xl sm:text-4xl font-semibold">
            Control Begins With Clarity
          </h2>
          <p className="mt-4 sm:mt-5 text-slate-600">
            No pressure. No obligation. Just a clear understanding of where you
            stand.
          </p>

          <div className="mt-8 sm:mt-10">
            <button
              onClick={() => router.push("/contact")}
              className="px-10 sm:px-12 py-3 sm:py-4 rounded-full bg-blue-600 text-white font-medium"
            >
              Begin Confidential Review
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
