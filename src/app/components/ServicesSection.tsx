"use client";

import { useRef, useEffect, useState } from 'react';

export const ServicesSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeService, setActiveService] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  const services = [
    {
      title: "Mobile App Development",
      description: "Crafting innovative mobile applications for iOS and Android that deliver exceptional user experiences. We build scalable, high-performance apps that drive engagement and business growth.",
      features: ["iOS & Android Development", "Cross-Platform Solutions", "UI/UX Design", "App Store Optimization"],
      icon: "📱",
      gif: "/assets/gif/gif1.gif",
      gradient: "from-blue-500 to-cyan-500",
      bgGradient: "from-blue-50 to-cyan-50",
      delay: 0
    },
    {
      title: "Web Development",
      description: "Building responsive, high-performance websites and web applications with modern technologies. We create digital experiences that convert visitors into customers.",
      features: ["Frontend & Backend", "E-commerce Solutions", "CMS Development", "API Integration"],
      icon: "💻",
      gif: "/assets/gif/gif1.gif",
      gradient: "from-purple-500 to-pink-500",
      bgGradient: "from-purple-50 to-pink-50",
      delay: 100
    },
    {
      title: "Digital Marketing",
      description: "Comprehensive digital marketing strategies to boost your online presence, generate leads, and drive revenue growth across all digital channels.",
      features: ["Social Media Marketing", "PPC Advertising", "Content Strategy", "Conversion Optimization"],
      icon: "📈",
      gif: "/assets/gif/gif1.gif",
      gradient: "from-orange-500 to-red-500",
      bgGradient: "from-orange-50 to-red-50",
      delay: 200
    },
    {
      title: "SEO Services",
      description: "Data-driven SEO strategies to improve your search engine rankings, increase organic traffic, and dominate your market niche with sustainable growth.",
      features: ["Technical SEO", "Content Optimization", "Local SEO", "Performance Analytics"],
      icon: "🔍",
      gif: "/assets/gif/gif1.gif",
      gradient: "from-green-500 to-emerald-500",
      bgGradient: "from-green-50 to-emerald-50",
      delay: 300
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { 
        if (entry?.isIntersecting) setIsVisible(true); 
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28 bg-gradient-to-br from-slate-50 via-white to-gray-100 relative overflow-hidden"
    >
      {/* Enhanced Background Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-20 animate-float"></div>
      <div className="absolute bottom-20 right-16 w-16 h-16 bg-purple-200 rounded-full opacity-30 animate-float" style={{animationDelay: '2s'}}></div>
      <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-green-200 rounded-full opacity-25 animate-float" style={{animationDelay: '1s'}}></div>
      <div className="absolute top-1/3 right-1/4 w-14 h-14 bg-orange-200 rounded-full opacity-20 animate-float" style={{animationDelay: '1.5s'}}></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Enhanced Section Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full text-white text-sm font-semibold mb-6 shadow-lg">
            <span className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></span>
            Our Expertise
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Professional <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-gray-600 text-lg sm:text-xl max-w-3xl mx-auto mb-8 leading-relaxed">
            We deliver comprehensive digital solutions that drive growth, enhance user experiences, 
            and transform businesses in the digital landscape.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 transform hover:-translate-y-1">
              <span className="flex items-center gap-2">
                View All Services
                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </button>
            <button className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:border-blue-500 hover:text-blue-600 transition-all duration-300 hover:scale-105 active:scale-95">
              Download Brochure
            </button>
          </div>
        </div>

        {/* Enhanced Services Grid with GIF First, Content on Hover */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-white/60 min-h-[400px] ${
                isVisible 
                  ? 'opacity-100 translate-y-0 scale-100' 
                  : 'opacity-0 translate-y-10 scale-95'
              }`}
              style={{
                transitionDelay: `${service.delay}ms`,
              }}
              onMouseEnter={() => setActiveService(index)}
              onMouseLeave={() => setActiveService(null)}
            >
              {/* Animated Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              
              {/* GIF Display (Default State) */}
              <div className={`absolute inset-0 transition-all duration-500 ${
                activeService === index ? 'opacity-0 scale-110' : 'opacity-100 scale-100'
              }`}>
                <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-3xl overflow-hidden">
                  <img 
                    src={service.gif} 
                    alt={`${service.title} animation`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  {/* Overlay with Service Title */}
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <div className="text-center text-white p-6">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${service.gradient} flex items-center justify-center text-2xl mb-4 mx-auto`}>
                        {service.icon}
                      </div>
                      <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                      <p className="text-sm opacity-90">Hover to see details</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content Display (On Hover) */}
              <div className={`relative h-full p-8 transition-all duration-500 ${
                activeService === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}>
                {/* Service Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${service.gradient} flex items-center justify-center text-3xl text-white transform group-hover:scale-110 transition-all duration-500 shadow-lg`}>
                    {service.icon}
                  </div>
                  <span className={`text-xs font-bold bg-gradient-to-r ${service.gradient} text-white px-3 py-1 rounded-full transform group-hover:scale-105 transition-transform duration-300`}>
                    Service {index + 1}
                  </span>
                </div>
                
                {/* Service Content */}
                <div className="space-y-4">
                  <h3 className={`text-2xl font-bold bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent`}>
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed text-lg">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <div className="grid grid-cols-2 gap-2 mt-4">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <svg className="w-4 h-4 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                <div className="mt-8 pt-6 border-t border-gray-200/60">
                  <button className={`flex items-center text-lg font-semibold bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent transition-all duration-300 hover:gap-4`}>
                    Learn More
                    <svg 
                      className="w-5 h-5 ml-2 transform group-hover:translate-x-2 transition-transform duration-300" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Enhanced Hover Effect */}
              <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${service.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left`}></div>
              
              {/* Corner Accent */}
              <div className={`absolute top-0 right-0 w-8 h-8 bg-gradient-to-bl ${service.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-bl-3xl`}></div>
            </div>
          ))}
        </div>

        {/* Enhanced Bottom CTA */}
        <div className={`text-center mt-20 transition-all duration-1000 delay-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-12 max-w-4xl mx-auto border border-white/60 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full -translate-y-16 translate-x-16 opacity-5"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-500 rounded-full translate-y-12 -translate-x-12 opacity-5"></div>
            
            <h3 className="text-3xl font-bold text-gray-900 mb-4 relative z-10">
              Ready to Transform Your Digital Presence?
            </h3>
            <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto relative z-10">
              Let&apos;s work together to create something amazing for your business. Get started with a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center relative z-10">
              <button className="group px-10 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95">
                <span className="flex items-center gap-3">
                  Start Your Project
                  <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </button>
              <button className="px-10 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:border-blue-500 hover:text-blue-600 transition-all duration-300 hover:scale-105 active:scale-95">
                Schedule Free Call
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Animation Styles */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};