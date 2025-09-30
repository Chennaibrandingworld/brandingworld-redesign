"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const footerElement = document.getElementById('footer');
    if (footerElement) {
      observer.observe(footerElement);
    }

    return () => observer.disconnect();
  }, []);

  const usefulLinks = [
    { name: 'Home', href: '/' },
    { name: 'Clients', href: '/clients' },
    { name: 'Contact us', href: '/contact' }
  ];

  const services = [
    { name: 'Mobile Application', href: '/services/mobile-app' },
    { name: 'Web Designing', href: '/services/web-design' },
    { name: 'SEO', href: '/services/seo' },
    { name: 'Digital Marketing', href: '/services/digital-marketing' }
  ];

  const socialLinks = [
    { name: 'Facebook', icon: '📘', href: '#' },
    { name: 'Twitter', icon: '🐦', href: '#' },
    { name: 'Instagram', icon: '📷', href: '#' },
    { name: 'LinkedIn', icon: '💼', href: '#' }
  ];

  return (
    <footer id="footer" className="bg-gradient-to-br from-gray-900 to-black text-white relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-20 h-20 bg-blue-500 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-16 h-16 bg-green-500 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/3 w-12 h-12 bg-purple-500 rounded-full animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className={`transition-all duration-700 transform ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent mb-4">
                Branding World
              </h3>
              <p className="text-gray-300 leading-relaxed mb-6 max-w-md">
                We as Branding World is a professionally managed full service company having more than 10 years of experience in Digital Marketing, Software Development and Mobile App Development in Chennai.
              </p>
              
              {/* Expertise Tags */}
              <div className="flex flex-wrap gap-3">
                {['Digital Marketing', 'Software Development', 'Mobile Apps', 'Web Design'].map((tag, index) => (
                  <span 
                    key={tag}
                    className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium text-white border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 cursor-pointer"
                    style={{
                      animationDelay: `${index * 100}ms`,
                      animation: isVisible ? `slideInUp 0.6s ease-out ${index * 100}ms both` : 'none'
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Useful Links */}
          <div className={`transition-all duration-700 transform delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <h3 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent mb-6">
              Useful Links
            </h3>
            <ul className="space-y-3">
              {usefulLinks.map((link, index) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="group flex items-center text-gray-300 hover:text-white transition-all duration-300 hover:translate-x-2 text-sm"
                    style={{
                      animationDelay: `${index * 100 + 300}ms`,
                      animation: isVisible ? `fadeInRight 0.6s ease-out ${index * 100 + 300}ms both` : 'none'
                    }}
                  >
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3 group-hover:scale-150 transition-transform duration-300"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className={`transition-all duration-700 transform delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <h3 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent mb-6">
              Our Services
            </h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={service.name}>
                  <Link 
                    href={service.href}
                    className="group flex items-center text-gray-300 hover:text-white transition-all duration-300 hover:translate-x-2 text-sm"
                    style={{
                      animationDelay: `${index * 100 + 400}ms`,
                      animation: isVisible ? `fadeInRight 0.6s ease-out ${index * 100 + 400}ms both` : 'none'
                    }}
                  >
                    <span className="w-2 h-2 bg-blue-400 rounded-full mr-3 group-hover:scale-150 transition-transform duration-300"></span>
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Information */}
        <div className={`mt-12 pt-8 border-t border-gray-700 transition-all duration-700 delay-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Address */}
            <div className="flex items-start space-x-4 group cursor-pointer">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                📍
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2">Our Location</h4>
                <p className="text-gray-300 text-sm leading-relaxed group-hover:text-white transition-colors duration-300">
                  Rathinam Complex, 2/12, Avenue Rd,<br />
                  Ponnangipuram, Nungambakkam,<br />
                  Chennai, Tamil Nadu 600034
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start space-x-4 group cursor-pointer">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                📞
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2">Call Us</h4>
                <a 
                  href="tel:+919087097222"
                  className="text-gray-300 text-sm hover:text-white transition-colors duration-300 block"
                >
                  +91 9087097222
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start space-x-4 group cursor-pointer">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                ✉️
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2">Email Us</h4>
                <a 
                  href="mailto:support@brandingworld.net"
                  className="text-gray-300 text-sm hover:text-white transition-colors duration-300 block"
                >
                  support@brandingworld.net
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <p className="text-gray-400 text-sm text-center md:text-left transition-all duration-300 hover:text-white">
              © Copyright Branding World. All Rights Reserved
            </p>
            
            {/* Social Media Icons */}
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 bg-white/10 backdrop-blur-sm hover:bg-white/20 border border-white/20 rounded-xl flex items-center justify-center text-white hover:scale-110 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25"
                  aria-label={social.name}
                  style={{
                    animationDelay: `${index * 100 + 600}ms`,
                    animation: isVisible ? `bounceIn 0.6s ease-out ${index * 100 + 600}ms both` : 'none'
                  }}
                >
                  <span className="text-sm">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes bounceIn {
          0% {
            opacity: 0;
            transform: scale(0.3);
          }
          50% {
            opacity: 1;
            transform: scale(1.05);
          }
          70% {
            transform: scale(0.9);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;