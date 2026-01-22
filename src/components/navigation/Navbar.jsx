"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

function Navbar() {
  const pathname = usePathname();
  const isContact = pathname === "/contact";
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnScroll = () => setMenuOpen(false);
    window.addEventListener("scroll", closeOnScroll);
    return () => window.removeEventListener("scroll", closeOnScroll);
  }, [menuOpen]);

  const smoothScrollTo = (targetY, duration = 900) => {
    const startY = window.scrollY;
    const distance = targetY - startY;
    let startTime = null;

    const easeInOut = (t) =>
      t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

    const animation = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeInOut(progress);
      window.scrollTo(0, startY + distance * eased);
      if (elapsed < duration) requestAnimationFrame(animation);
    };

    requestAnimationFrame(animation);
  };

  const handleServicesClick = (e) => {
    if (pathname === "/") {
      e.preventDefault();
      const section = document.getElementById("services");
      if (!section) return;

      const navbarOffset = 90;
      const targetY =
        section.getBoundingClientRect().top +
        window.pageYOffset -
        navbarOffset;

      smoothScrollTo(targetY);
    }
    setMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 backdrop-blur-xl transition-all duration-300 ${
          isContact ? "bg-white/60" : "bg-slate-900/40"
        }`}
      >
        <div className="max-w-8xl mx-auto px-6 md:px-10 py-5 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/propertylogo.png"
              alt="Locate Your Property logo"
              width={64}
              height={64}
              priority
              className="object-contain brightness-110 contrast-125 saturate-110"
            />
            <span
              className={`text-lg md:text-xl font-semibold ${
                isContact ? "text-slate-900" : "text-white"
              }`}
            >
              Locate Your Property
            </span>
          </Link>

          {/* DESKTOP MENU */}
          <ul
            className={`hidden md:flex gap-8 text-base font-medium ${
              isContact ? "text-slate-700" : "text-slate-200"
            }`}
          >
            <li><Link href="/">Home</Link></li>
            <li><Link href="/#services" onClick={handleServicesClick}>Services</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/who-we-serve">Who We Serve</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>

          {/* MOBILE MENU BUTTON (FIXED) */}
          <button
            className={`md:hidden text-3xl ${
              isContact ? "text-slate-900" : "text-white"
            }`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>

        {/* ✅ MOBILE MENU (RESTORED) */}
        <div
          className={`md:hidden transition-all duration-300 ${
            menuOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
          } ${isContact ? "bg-white/95" : "bg-slate-900/95"}`}
        >
          <ul
            className={`flex flex-col text-base font-medium ${
              isContact ? "text-slate-700" : "text-slate-200"
            }`}
          >
            {[
              { label: "Home", href: "/" },
              { label: "Services", href: "/#services", onClick: handleServicesClick },
              { label: "About", href: "/about" },
              { label: "Who We Serve", href: "/who-we-serve" },
              { label: "Contact", href: "/contact" },
            ].map((item, i) => (
              <li key={i} className="border-b border-slate-200/20">
                <Link
                  href={item.href}
                  onClick={item.onClick || (() => setMenuOpen(false))}
                  className="block w-full px-6 py-4 hover:text-blue-600 transition"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* MOBILE BACKDROP */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </>
  );
}

export default Navbar;
