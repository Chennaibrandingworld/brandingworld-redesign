"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect } from "react";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="relative w-full min-h-screen">
      {/* Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover -z-10"
        src="/assets/vdo/video.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-primary-dark/70 via-primary-dark/50 to-primary-dark/80 -z-10"></div>

      {/* Fixed Header */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-gray-500 backdrop-blur-md shadow-2xl py-3" // Changed to solid gray
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <Image
                src="/assets/img/logo.png"
                alt="Website Logo"
                width={isScrolled ? 180 : 250}
                height={isScrolled ? 180 : 240}
                className="transition-all duration-500"
                priority
              />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:block">
              <ul className="flex items-center gap-6 text-base font-medium">
                <li>
                  <Link
                    href="/"
                    className={`transition duration-300 hover:scale-105 px-3 py-2 rounded-lg ${
                      isScrolled
                        ? "text-gray-200 hover:text-white hover:bg-white/10"
                        : "text-white hover:text-accent-teal"
                    }`}
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("about")}
                    className={`transition duration-300 hover:scale-105 px-3 py-2 rounded-lg ${
                      isScrolled
                        ? "text-gray-200 hover:text-white hover:bg-white/10"
                        : "text-white hover:text-accent-teal"
                    }`}
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("services")}
                    className={`transition duration-300 hover:scale-105 px-3 py-2 rounded-lg ${
                      isScrolled
                        ? "text-gray-200 hover:text-white hover:bg-white/10"
                        : "text-white hover:text-accent-teal"
                    }`}
                  >
                    Services
                  </button>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className={`transition duration-300 hover:scale-105 px-3 py-2 rounded-lg ${
                      isScrolled
                        ? "text-gray-200 hover:text-white hover:bg-white/10"
                        : "text-white hover:text-accent-teal"
                    }`}
                  >
                    Contact
                  </Link>
                </li>

                {/* Contact Number */}
                <li className="ml-2">
                  <a
                    href="tel:+919087097222"
                    className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium backdrop-blur-md transition duration-300 hover:scale-105 ${
                      isScrolled
                        ? "bg-white/10 border-white/20 text-white hover:bg-white/20 hover:border-white/30"
                        : "bg-white/20 border-white/30 text-white hover:bg-white/30"
                    }`}
                  >
                    <span className="animate-pulse text-sm">📞</span>
                    <span className="tracking-wide font-semibold">
                      +91 9087097222
                    </span>
                  </a>
                </li>
              </ul>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className={`lg:hidden p-2 rounded-lg transition duration-300 ${
                isScrolled
                  ? "text-gray-200 hover:bg-white/10"
                  : "text-white hover:bg-white/20"
              }`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Navigation Menu */}
          {isMobileMenuOpen && (
            <div
              className={`lg:hidden mt-3 rounded-xl backdrop-blur-xl border transition-all duration-500 ${
                isScrolled
                  ? "bg-gray-800 shadow-xl border-gray-700" // Updated to match desktop
                  : "bg-white/20 border-white/30"
              }`}
            >
              <div className="p-3 space-y-2">
                <button
                  onClick={() => scrollToSection("home")}
                  className={`block w-full text-left px-4 py-2.5 rounded-lg font-medium transition duration-300 ${
                    isScrolled
                      ? "text-gray-200 hover:bg-white/10 hover:text-white"
                      : "text-white hover:bg-white/20"
                  }`}
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection("about")}
                  className={`block w-full text-left px-4 py-2.5 rounded-lg font-medium transition duration-300 ${
                    isScrolled
                      ? "text-gray-200 hover:bg-white/10 hover:text-white"
                      : "text-white hover:bg-white/20"
                  }`}
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection("services")}
                  className={`block w-full text-left px-4 py-2.5 rounded-lg font-medium transition duration-300 ${
                    isScrolled
                      ? "text-gray-200 hover:bg-white/10 hover:text-white"
                      : "text-white hover:bg-white/20"
                  }`}
                >
                  Services
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className={`block w-full text-left px-4 py-2.5 rounded-lg font-medium transition duration-300 ${
                    isScrolled
                      ? "text-gray-200 hover:bg-white/10 hover:text-white"
                      : "text-white hover:bg-white/20"
                  }`}
                >
                  Contact
                </button>
                <a
                  href="tel:+919087097222"
                  className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium transition duration-300 ${
                    isScrolled
                      ? "bg-white/10 text-white hover:bg-white/20"
                      : "bg-white/30 text-white hover:bg-white/40"
                  }`}
                >
                  <span className="animate-pulse text-sm">📞</span>
                  <span>+91 9087097222</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Rest of your component remains the same */}
      <section
        id="home"
        className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-4 sm:px-6 lg:px-8 pt-24 pb-16"
      >
        <div className="max-w-6xl mx-auto">
          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-tight">
            Welcome to{" "}
            <span className="bg-gradient-to-r from-accent-teal to-cyan-400 bg-clip-text text-transparent animate-pulse">
              Branding World
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl lg:text-2xl xl:text-3xl text-gray-200 mb-8 max-w-4xl mx-auto leading-relaxed">
            Digital Marketing Solutions That Drive{" "}
            <span className="text-accent-teal font-semibold">Real Results</span>
          </p>

          {/* Description */}
          <p className="text-lg text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            We transform businesses through innovative digital strategies, 
            cutting-edge technology, and creative solutions that deliver 
            measurable growth and exceptional ROI.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button
              onClick={() => scrollToSection("services")}
              className="group px-8 py-4 bg-gradient-to-r from-primary-blue to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-xl shadow-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-blue-500/40 active:scale-95"
            >
              <span className="flex items-center gap-2">
                Get Started
                <svg
                  className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </span>
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="group px-8 py-4 bg-gradient-to-r from-accent-orange to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white font-semibold rounded-xl shadow-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-orange-500/40 active:scale-95"
            >
              <span className="flex items-center gap-2">
                Our Services
                <svg
                  className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </span>
            </button>
          </div>

          {/* Scroll Down Indicator */}
          <div className="animate-bounce">
            <button
              onClick={() => scrollToSection("about")}
              className="flex flex-col items-center text-white transition duration-300 hover:scale-110 opacity-100"
            >
              <span className="text-sm mb-2">Scroll Down</span>
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Scroll to Top Button */}
      {isScrolled && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 w-10 h-10 bg-gradient-to-r from-primary-blue to-accent-teal text-white rounded-full shadow-xl hover:shadow-blue-500/40 transition-all duration-300 transform hover:scale-110 active:scale-95 flex items-center justify-center"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 10l7-7m0 0l7 7m-7-7v18"
            />
          </svg>
        </button>
      )}
    </main>
  );
}