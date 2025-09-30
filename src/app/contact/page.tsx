"use client";

import React, { useState, useRef, useEffect } from 'react';

const ContactPage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log('Form submitted:', formData);
    setIsSubmitting(false);
    setFormData({ name: '', email: '', phone: '', service: '', message: '' });
    
    // Show success message
    alert('Thank you for your message! We will get back to you soon.');
  };

  const services = [
    'Digital Marketing',
    'Software Development',
    'Mobile App Development',
    'Web Designing',
    'SEO',
    'Branding'
  ];

  const contactInfo = [
    {
      icon: '📍',
      title: 'Visit Our Office',
      details: [
        'Rathinam Complex, 2/12, Avenue Rd',
        'Ponnangipuram, Nungambakkam',
        'Chennai, Tamil Nadu 600034'
      ],
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: '📞',
      title: 'Call Us',
      details: ['+91 9087097222'],
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: '✉️',
      title: 'Email Us',
      details: ['support@brandingworld.net'],
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      icon: '💼',
      title: 'Our Services',
      details: ['10+ Years Experience', 'Full Service Company'],
      gradient: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30">
      {/* Header Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6">
              BW
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Contact <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Branding World</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              With over 10 years of expertise in Digital Marketing, Software Development, and Mobile App Development in Chennai.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section ref={sectionRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Contact Information */}
          <div className={`space-y-8 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Get in Touch with Branding World</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                We are a professionally managed full service company ready to help you achieve your digital goals. 
                Let&apos;s discuss how we can transform your business.
              </p>
              
              {/* Expertise Badges */}
              <div className="flex flex-wrap gap-3 mb-8">
                {['Digital Marketing', 'Software Development', 'Mobile Apps', 'Web Design', 'SEO', '10+ Years Exp'].map((tag, index) => (
                  <span 
                    key={tag}
                    className="inline-flex items-center px-4 py-2 bg-white rounded-xl text-sm font-medium text-gray-700 border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all duration-300 cursor-pointer"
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

            {/* Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {contactInfo.map((item, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-500 group hover:-translate-y-2 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${item.gradient} flex items-center justify-center text-2xl text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                  <div className="space-y-2">
                    {item.details.map((detail, idx) => (
                      <p key={idx} className="text-gray-600 text-sm leading-relaxed">
                        {detail}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className={`bg-white rounded-2xl shadow-xl border border-gray-100 p-8 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">Start Your Project</h2>
              <p className="text-gray-600">Tell us about your requirements and we&apos;ll provide the perfect digital solution.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-900 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white text-gray-900 placeholder-gray-500 hover:border-gray-400"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white text-gray-900 placeholder-gray-500 hover:border-gray-400"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-900 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white text-gray-900 placeholder-gray-500 hover:border-gray-400"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-gray-900 mb-2">
                    Service Interested In *
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white text-gray-900 hover:border-gray-400"
                  >
                    <option value="" className="text-gray-500">Select a service</option>
                    {services.map(service => (
                      <option key={service} value={service} className="text-gray-900">{service}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-900 mb-2">
                  Project Requirements *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white text-gray-900 placeholder-gray-500 hover:border-gray-400 resize-none"
                  placeholder="Describe your project requirements..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Sending Message...
                  </div>
                ) : (
                  'Send Message to Branding World'
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className={`bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Our Chennai Office</h2>
            <p className="text-gray-600 mb-6">Visit us at our conveniently located office in Nungambakkam, Chennai.</p>
          </div>
          
          {/* Functional Google Maps Embed */}
          <div className="h-96 w-full relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.347284553961!2d80.2407742759968!3d13.056078987260896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5266671d388d4d%3A0xbba8e7caca73c5f9!2sRathinam%20Complex%2C%202%2F12%2C%20Avenue%20Rd%2C%20Ponnangipuram%2C%20Nungambakkam%2C%20Chennai%2C%20Tamil%20Nadu%20600034!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'contrast(0.9) brightness(1.1)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0"
              title="Branding World Office Location - Chennai"
            />
            
            {/* Overlay Info Card */}
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg max-w-xs">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white text-sm">
                  📍
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm">Branding World</h3>
                  <p className="text-gray-600 text-xs mt-1">
                    Rathinam Complex, 2/12, Avenue Rd<br />
                    Nungambakkam, Chennai 600034
                  </p>
                  <a 
                    href="https://maps.google.com/?q=Rathinam+Complex,+2/12,+Avenue+Rd,+Ponnangipuram,+Nungambakkam,+Chennai,+Tamil+Nadu+600034"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center mt-2 text-xs text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Open in Google Maps
                    <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Map Controls Overlay */}
            <div className="absolute bottom-4 right-4 flex space-x-2">
              <button
                onClick={() => window.open('https://maps.google.com/?q=Rathinam+Complex,+2/12,+Avenue+Rd,+Ponnangipuram,+Nungambakkam,+Chennai,+Tamil+Nadu+600034&dir_action=navigate', '_blank')}
                className="bg-white/90 backdrop-blur-sm hover:bg-white text-gray-700 hover:text-gray-900 px-4 py-2 rounded-lg shadow-lg transition-all duration-300 hover:scale-105 text-sm font-medium flex items-center space-x-2"
              >
                <span>🚗</span>
                <span>Get Directions</span>
              </button>
            </div>
          </div>

          {/* Additional Location Info */}
          <div className="p-6 bg-gray-50 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div className="text-center">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-2">
                  🚇
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Metro Access</h4>
                <p className="text-gray-600">Close to Nungambakkam Station</p>
              </div>
              <div className="text-center">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto mb-2">
                  🅿️
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Parking</h4>
                <p className="text-gray-600">Available in Complex</p>
              </div>
              <div className="text-center">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mx-auto mb-2">
                  🏢
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Business Hours</h4>
                <p className="text-gray-600">Mon - Sat: 9:00 AM - 6:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </section>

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
    </div>
  );
};

export default ContactPage;