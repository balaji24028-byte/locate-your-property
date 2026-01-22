"use client";

import Navbar from "@/components/navigation/Navbar";
import { useEffect, useRef, useState } from "react";

export default function ContactPage() {
  const ref = useRef(null);

  /* ================= STATES ================= */
  const [showPopup, setShowPopup] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  /* ================= TYPING LOGIC (LOCKED) ================= */
  const phrases = ["CLARITY", "CONFIDENCE", "LOCATE YOUR PROPERTY"];
  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isWaiting, setIsWaiting] = useState(false);

  useEffect(() => {
    if (isWaiting) return;

    if (charIndex < phrases[phraseIndex].length) {
      const t = setTimeout(() => {
        setText((p) => p + phrases[phraseIndex][charIndex]);
        setCharIndex((p) => p + 1);
      }, 120);
      return () => clearTimeout(t);
    }

    const n = setTimeout(() => {
      if (phraseIndex < phrases.length - 1) {
        setText("");
        setCharIndex(0);
        setPhraseIndex((p) => p + 1);
      } else {
        setIsWaiting(true);
        setTimeout(() => {
          setText("");
          setCharIndex(0);
          setPhraseIndex(0);
          setIsWaiting(false);
        }, 10000);
      }
    }, 700);

    return () => clearTimeout(n);
  }, [charIndex, phraseIndex, isWaiting]);

  /* ================= SCROLL REVEAL (LOCKED) ================= */
  useEffect(() => {
    const items = ref.current.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) =>
          e.isIntersecting
            ? e.target.classList.add("show")
            : e.target.classList.remove("show")
        ),
      { threshold: 0.18 }
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* ================= FORM SUBMIT (LOGIC LOCKED) ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    const formData = new FormData(e.target);

    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbyRe4vRifQHedLNTN1W_kq5jQ7xAe5tXeXvGZwX_qMX8feIT1sO98qUVvr9TVCH-lKmZw/exec",
        { method: "POST", body: formData }
      );

      e.target.reset();
      setShowPopup(true);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Navbar dark />

      {/* ================= POPUP ================= */}
      {showPopup && (
        <div className="lyp-popup-overlay">
          <div className="lyp-popup-card">
            <button
              className="lyp-popup-close"
              onClick={() => setShowPopup(false)}
            >
              ×
            </button>

            <h3>Details Submitted Successfully</h3>

            <p>
              You’ve taken the right step towards clarity and confidence.
              <br />
              Our expert property advisors will carefully review your request and
              reach out to you shortly.
            </p>

            <p className="lyp-popup-sub">
              Thank you for trusting <strong>Locate Your Property</strong>.
            </p>

            <button
              className="lyp-popup-btn"
              onClick={() => setShowPopup(false)}
            >
              Got it
            </button>
          </div>
        </div>
      )}

      <section
        ref={ref}
        className="relative min-h-screen pt-24 sm:pt-32 pb-24 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('/images/contact-bg.jpg')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-white/80 backdrop-blur-[1px]" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          {/* HEADER */}
          <div className="reveal text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <h1 className="text-4xl font-semibold text-slate-900">
              <div>GET IN TOUCH WITH</div>
              <div className="min-h-[1.2em] flex justify-center">
                <span>
                  {text}
                  <span className="animate-pulse">|</span>
                </span>
              </div>
            </h1>

            <p className="mt-4 text-slate-600 leading-relaxed">
              Whether you need clarity on property ownership, legal
              documentation, or on-ground execution in India — our advisors are
              here to help.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 sm:gap-16 items-start">
            {/* LEFT SIDE — RESTORED */}
            <div className="reveal space-y-10">
              <div>
                <h2 className="text-2xl font-semibold text-slate-900 mb-3">
                  Speak with a Property Advisor
                </h2>
                <p className="text-slate-600 leading-relaxed">
                  We work exclusively with NRIs and overseas Indians, offering
                  independent, conflict-free representation across India.
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <p className="text-sm text-slate-500">Email</p>
                  <p className="text-slate-800 font-medium">
                    support@locateyourproperty.in
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">Phone</p>
                  <p className="text-slate-800 font-medium">
                    +91 9XXXXXXXXX
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">Working Hours</p>
                  <p className="text-slate-800 font-medium">
                    Monday – Saturday · 10:00 AM – 7:00 PM (IST)
                  </p>
                </div>
              </div>
            </div>

            {/* FORM — LOCKED */}
            <div className="reveal bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 shadow-sm">
              <form className="space-y-6" onSubmit={handleSubmit}>
                {[
                  ["Full Name", "name", "Your full name"],
                  ["Email Address", "email", "you@example.com", "email"],
                  ["Phone Number", "phone", "+Country code"],
                ].map(([label, name, placeholder, type], i) => (
                  <div key={i}>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      {label}
                    </label>
                    <input
                      name={name}
                      type={type || "text"}
                      required={name !== "phone"}
                      placeholder={placeholder}
                      className="w-full rounded-lg border border-slate-300 px-4 py-3"
                    />
                  </div>
                ))}

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    How can we help you?
                  </label>
                  <textarea
                    name="message"
                    rows="4"
                    placeholder="Briefly describe your requirement"
                    className="w-full rounded-lg border border-slate-300 px-4 py-3"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-3 rounded-full font-medium text-white transition
                    ${
                      isSubmitting
                        ? "bg-blue-400 cursor-not-allowed"
                        : "bg-blue-600 hover:bg-blue-500"
                    }`}
                >
                  {isSubmitting ? "Submitting..." : "Submit Request"}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* ================= POPUP CSS ================= */}
        <style jsx global>{`
          .lyp-popup-overlay {
            position: fixed;
            inset: 0;
            background: rgba(15, 23, 42, 0.6);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
          }

          .lyp-popup-card {
            background: #fff;
            border-radius: 22px;
            padding: 40px 36px;
            max-width: 440px;
            width: 90%;
            text-align: center;
            position: relative;
          }

          .lyp-popup-close {
            position: absolute;
            top: 14px;
            right: 18px;
            font-size: 24px;
            cursor: pointer;
            color: #64748b;
          }

          .lyp-popup-btn {
            margin-top: 26px;
            background: #2563eb;
            color: #fff;
            padding: 11px 30px;
            border-radius: 999px;
            font-weight: 500;
          }
        `}</style>
      </section>
    </>
  );
}
