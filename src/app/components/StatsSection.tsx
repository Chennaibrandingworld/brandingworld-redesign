"use client";

import { useRef, useEffect, useState } from 'react';

interface StatItem {
  title: string;
  value: string;
  suffix: string;
  icon: string;
}

interface CounterProps {
  end: number;
  suffix: string;
  duration?: number;
}

export const StatsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const stats: StatItem[] = [
    { title: "Years Of Expertise", value: "10", suffix: "+", icon: "🎯" },
    { title: "Australian Owned", value: "100", suffix: "%", icon: "🇦🇺" },
    { title: "Star Rated", value: "5", suffix: "★", icon: "⭐" },
    { title: "Satisfied Clients", value: "1", suffix: "K+", icon: "💼" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { 
        if (entry?.isIntersecting) setIsVisible(true); 
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const Counter = ({ end, suffix, duration = 2000 }: CounterProps) => {
    const [count, setCount] = useState(0);
    const [hasAnimated, setHasAnimated] = useState(false);

    useEffect(() => {
      if (isVisible && !hasAnimated) {
        setHasAnimated(true);
        let startTime: number | null = null;
        
        const animateCount = (currentTime: number) => {
          if (!startTime) startTime = currentTime;
          const progress = Math.min((currentTime - startTime) / duration, 1);
          
          const easeOutQuart = 1 - Math.pow(1 - progress, 4);
          setCount(Math.floor(easeOutQuart * end));
          
          if (progress < 1) {
            requestAnimationFrame(animateCount);
          }
        };
        requestAnimationFrame(animateCount);
      }
    }, [isVisible, end, duration, hasAnimated]);

    return <span>{count}{suffix}</span>;
  };

  return (
    <section
      ref={sectionRef}
      className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50 relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-blue-200 rounded-full -translate-x-16 -translate-y-16 opacity-30 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-48 h-48 bg-purple-200 rounded-full translate-x-24 translate-y-24 opacity-30 animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-blue-100 rounded-full opacity-40 animate-bounce"></div>
      
      <div className="max-w-6xl mx-auto text-center mb-16 relative z-10">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
          Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Achievements</span>
        </h2>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-lg sm:text-xl">
          Melbourne&apos;s award-winning web design agency with years of expertise, trusted by businesses across Australia.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto relative z-10">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`group bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 flex flex-col items-center text-center transition-all duration-700 hover:shadow-2xl hover:-translate-y-3 border border-white/60 ${
              isVisible 
                ? "opacity-100 translate-y-0 scale-100" 
                : "opacity-0 translate-y-10 scale-95"
            }`}
            style={{ 
              transitionDelay: `${index * 150}ms`,
            }}
          >
            {/* Icon Container with Enhanced Animation */}
            <div className={`w-24 h-24 mb-6 rounded-3xl bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:from-blue-200 group-hover:to-purple-200 border-2 border-white shadow-lg ${
              isVisible 
                ? "scale-100 rotate-0" 
                : "scale-50 rotate-45"
            }`}>
              <div className="text-3xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12">
                {stat.icon}
              </div>
            </div>

            {/* Animated Counter */}
            <h3 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-3 min-h-[48px] flex items-center justify-center">
              {isVisible ? (
                <Counter 
                  end={parseInt(stat.value)} 
                  suffix={stat.suffix} 
                  duration={2000 + index * 300} 
                />
              ) : (
                `0${stat.suffix}`
              )}
            </h3>
            
            {/* Title with Enhanced Styling */}
            <p className="text-gray-700 font-semibold text-lg group-hover:text-gray-900 transition-colors duration-300 tracking-wide">
              {stat.title}
            </p>

            {/* Subtle hover effect background */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500 to-purple-500 opacity-0 group-hover:opacity-5 transition-opacity duration-500 -z-10"></div>
            
            {/* Animated border on hover */}
            <div className="absolute inset-0 rounded-3xl border-2 border-transparent bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-border opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-20">
              <div className="absolute inset-[2px] rounded-3xl bg-white/80 backdrop-blur-sm"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/5 w-2 h-2 bg-blue-400 rounded-full opacity-60 animate-float"></div>
        <div className="absolute top-3/4 left-1/3 w-3 h-3 bg-purple-400 rounded-full opacity-40 animate-float delay-700"></div>
        <div className="absolute top-1/2 right-1/4 w-2 h-2 bg-blue-300 rounded-full opacity-50 animate-float delay-1200"></div>
      </div>
    </section>
  );
};