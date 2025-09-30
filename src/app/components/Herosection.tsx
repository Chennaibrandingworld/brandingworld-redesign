"use client";

import { useRef, useEffect, useState } from 'react';
import Image from "next/image";

export const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { 
        if (entry.isIntersecting) setIsVisible(true); 
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="flex flex-col lg:flex-row items-center justify-between px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-slate-50 to-blue-50"
    >
      <div className={`w-full lg:w-5/12 mb-8 lg:mb-0 flex justify-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
        <div className="w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 animate-float">
          <Image
            src="/assets/img/about.jpg"
            alt="Web Design Melbourne"
            width={320}
            height={320}
            className="rounded-full object-cover shadow-xl border-4 border-white transition-transform duration-300 hover:scale-105 w-full h-full"
            priority
          />
        </div>
      </div>

      <div className={`w-full lg:w-6/12 bg-white rounded-2xl p-6 sm:p-8 lg:p-12 shadow-2xl border border-gray-100 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-4 sm:mb-6 leading-tight">
          Web Design <span className="text-blue-600">Melbourne</span>
        </h2>

        <div className="space-y-3 sm:space-y-4 text-sm sm:text-base lg:text-lg">
          <p className="text-gray-700 leading-relaxed">
            Prioritising customer satisfaction all along. Complete Web Solution Services Australia. Bringing in innovation to web design. Infusing creativity in your online space.
          </p>

          <p className="text-gray-700 leading-relaxed">
            Captivating designs that tell stories. High-quality solutions for small & medium-sized businesses. Helping businesses succeed online.
          </p>

          <p className="text-gray-700 leading-relaxed">
            We&apos;ve put on our creative hats to level up web design Melbourne-wide. Innovation is the key to creating designs that don&apos;t let users hit the &quot;back&quot; button, and that is what we strive for at Make My Website.
          </p>
        </div>

        <div className="mt-6 sm:mt-8">
          <button className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition-all duration-300 hover:scale-105 active:scale-95 text-sm sm:text-base">
            Get Started Today
          </button>
        </div>
      </div>
    </section>
  );
};