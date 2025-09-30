"use client";

import { useRef, useEffect, useState } from 'react';

export const TechnologyStack = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const technologies = [
    {
      name: "React",
      description: "Building dynamic user interfaces with modern frontend development",
      icon: "⚛️",
      color: "from-blue-400 to-cyan-400",
      bgColor: "from-blue-50 to-cyan-50",
      delay: 0
    },
    {
      name: "Python",
      description: "Versatile programming for backend development and automation",
      icon: "🐍",
      color: "from-yellow-500 to-amber-500",
      bgColor: "from-yellow-50 to-amber-50",
      delay: 50
    },
    {
      name: "Django",
      description: "High-level Python web framework for rapid development",
      icon: "🎸",
      color: "from-green-500 to-emerald-500",
      bgColor: "from-green-50 to-emerald-50",
      delay: 100
    },
    {
      name: "WordPress",
      description: "Powerful CMS for building flexible content-driven websites",
      icon: "💠",
      color: "from-blue-600 to-sky-500",
      bgColor: "from-blue-50 to-sky-50",
      delay: 150
    },
    {
      name: "Flutter",
      description: "Cross-platform framework for beautiful native applications",
      icon: "📱",
      color: "from-cyan-500 to-blue-500",
      bgColor: "from-cyan-50 to-blue-50",
      delay: 200
    },
    {
      name: "PHP",
      description: "Server-side scripting language for web development",
      icon: "🐘",
      color: "from-purple-500 to-indigo-500",
      bgColor: "from-purple-50 to-indigo-50",
      delay: 250
    },
    {
      name: "HTML/CSS",
      description: "Foundation technologies for web development",
      icon: "🎨",
      color: "from-orange-500 to-red-500",
      bgColor: "from-orange-50 to-red-50",
      delay: 300
    },
    {
      name: "Firebase",
      description: "Cloud platform for mobile and web applications",
      icon: "🔥",
      color: "from-yellow-400 to-orange-500",
      bgColor: "from-yellow-50 to-orange-50",
      delay: 350
    },
    {
      name: "MySQL",
      description: "Reliable relational database management system",
      icon: "🐬",
      color: "from-blue-500 to-indigo-500",
      bgColor: "from-blue-50 to-indigo-50",
      delay: 400
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { 
        if (entry?.isIntersecting) setIsVisible(true); 
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28 bg-gradient-to-br from-slate-50 via-white to-gray-100 relative overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200 rounded-full -translate-x-36 -translate-y-36 opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-200 rounded-full translate-x-48 translate-y-48 opacity-20 animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-cyan-200 rounded-full opacity-10 animate-pulse delay-500"></div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-40 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
        }`}>
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full text-white text-sm font-semibold mb-6 shadow-lg">
            <span className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></span>
            Technology Stack
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Tech Stack</span>
          </h2>
          <p className="text-gray-600 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed">
            Empowering innovation with cutting-edge technologies and modern development practices
          </p>
        </div>

        {/* Technology Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
          {technologies.map((tech, index) => (
            <div
              key={tech.name}
              className={`group relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl border border-white/60 transition-all duration-700 overflow-hidden ${
                isVisible 
                  ? 'opacity-100 translate-y-0 scale-100' 
                  : 'opacity-0 translate-y-10 scale-95'
              }`}
              style={{
                transitionDelay: `${tech.delay}ms`,
              }}
            >
              {/* Animated Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-r ${tech.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              
              {/* Tech Icon */}
              <div className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${tech.color} flex items-center justify-center text-3xl mb-6 transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg`}>
                {tech.icon}
              </div>

              {/* Tech Name */}
              <h3 className={`text-2xl font-bold bg-gradient-to-r ${tech.color} bg-clip-text text-transparent mb-4 group-hover:scale-105 transition-transform duration-300`}>
                {tech.name}
              </h3>

              {/* Tech Description */}
              <p className="text-gray-600 leading-relaxed text-lg group-hover:text-gray-700 transition-colors duration-300 mb-6">
                {tech.description}
              </p>

              {/* Skill Level Indicator */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold text-gray-500">Expertise Level</span>
                <span className="text-sm font-bold bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">
                  Advanced
                </span>
              </div>
              
              {/* Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-2 mb-6 overflow-hidden">
                <div 
                  className={`h-full bg-gradient-to-r ${tech.color} rounded-full transform origin-left transition-all duration-1000 ${
                    isVisible ? 'scale-x-100' : 'scale-x-0'
                  }`}
                  style={{ 
                    transitionDelay: `${tech.delay + 500}ms`,
                    width: `${85 + (index % 3) * 5}%` 
                  }}
                />
              </div>

              {/* Hover Action */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500 group-hover:text-gray-600 transition-colors duration-300">
                  View Projects
                </span>
                <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${tech.color} flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-90 transition-all duration-300 shadow-md`}>
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>

              {/* Corner Accent */}
              <div className={`absolute top-0 right-0 w-8 h-8 bg-gradient-to-bl ${tech.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-bl-3xl`}></div>
              
              {/* Bottom Border Animation */}
              <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${tech.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left`}></div>
            </div>
          ))}
        </div>

       
      </div>

      {/* Custom Animation Styles */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};