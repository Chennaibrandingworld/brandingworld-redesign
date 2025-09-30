"use client";

import { useRef, useEffect, useState } from 'react';

export const AboutSection = () => {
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
      className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24 bg-white"
    >
      <div className={`max-w-6xl mx-auto transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-6 sm:mb-8 text-center">
          Melbourne&apos;s Award-Winning Web Design Agency
        </h2>

        <p className="text-gray-700 leading-relaxed mb-6 text-center">
          Web Designing can be overwhelming! Placing every bit of information and CTA&apos;s just in place while making it visually appealing and presentable requires a great deal of patience and expertise. If you are looking for it all under one roof – Make My Website is your way to go!
        </p>

        <p className="text-gray-700 leading-relaxed mb-6 text-center">
          At Make My Website, we have a team of professional experts who create compelling web designs that your audience would find hard to ignore. We have been mastering this trade for years and know what it takes to create a website that translates your brand values!
        </p>

        <p className="text-gray-700 leading-relaxed mb-8 text-center">
          Doing an absolute blend of our creativity and technical expertise to make a superior-grade visual representation of your website — we ensure the ideal amalgamation of your ideas and our skills! Whether it&apos;s tempting the users with its stunning appearance or making it a convenient affair, our web designers in Melbourne have got all that&apos;s needed to turn it into a great success.
        </p>

        <div className="text-center">
          <button className="px-6 sm:px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition-all duration-300 hover:scale-105 active:scale-95 text-sm sm:text-base">
            Work With Us
          </button>
        </div>
      </div>
    </section>
  );
};