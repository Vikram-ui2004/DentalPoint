import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// --- CONTACT ICONS ---
const PhoneIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
  </svg>
);

const EmailIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
  </svg>
);

const LocationIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
  </svg>
);

const ClockIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12,6 12,12 16,14"/>
  </svg>
);

const MessageIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
  </svg>
);

const DirectionsIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M21.71 11.29l-9-9a.996.996 0 00-1.41 0l-9 9a.996.996 0 000 1.41l9 9a.996.996 0 001.41 0l9-9a.996.996 0 000-1.41zM14 14.5V12h-4v2.5l-2.5-2.5L10 9.5V12h4V9.5l2.5 2.5L14 14.5z"/>
  </svg>
);

const ShieldIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L3 5v6c0 5.6 3.8 10.7 9 12 5.2-1.3 9-6.4 9-12V5l-9-3z"/>
  </svg>
);

const EmergencyIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L3.09 8.26l2 1L12 4l6.91 5.26 2-1L12 2zM12 22l8.91-6.26-2-1L12 20l-6.91-5.26-2 1L12 22zM12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm3 5h-2v2h-2v-2H9v-2h2V9h2v2h2v2z"/>
  </svg>
);

// Contact information data
const contactInfo = [
  {
    icon: <PhoneIcon className="h-6 w-6" />,
    title: "Call Us",
    main: "+91 9876543210",
    secondary: "Mon-Sat: 9:00 AM - 7:00 PM",
    href: "tel:+919876543210",
    action: "Call Now"
  },
  {
    icon: <EmailIcon className="h-6 w-6" />,
    title: "Email Us",
    main: "hello@dentalperfect.in",
    secondary: "We respond within 4 hours",
    href: "mailto:hello@dentalperfect.in",
    action: "Send Email"
  },
  {
    icon: <LocationIcon className="h-6 w-6" />,
    title: "Visit Our Clinic",
    main: "123 Dental Perfect Road, Ghaziabad",
    secondary: "Near Metro Station, UP 201001",
    href: "https://maps.google.com/?q=123+Dental+Perfect+Road+Ghaziabad",
    action: "Get Directions"
  },
  {
    icon: <EmergencyIcon className="h-6 w-6" />,
    title: "24/7 Emergency",
    main: "+91 9876543299",
    secondary: "For urgent dental care",
    href: "tel:+919876543299",
    action: "Emergency Call"
  }
];

// Office hours data
const officeHours = [
  { day: "Monday", hours: "9:00 AM - 7:00 PM", status: "Open" },
  { day: "Tuesday", hours: "9:00 AM - 7:00 PM", status: "Open" },
  { day: "Wednesday", hours: "9:00 AM - 7:00 PM", status: "Open" },
  { day: "Thursday", hours: "9:00 AM - 7:00 PM", status: "Open" },
  { day: "Friday", hours: "9:00 AM - 7:00 PM", status: "Open" },
  { day: "Saturday", hours: "9:00 AM - 5:00 PM", status: "Open" },
  { day: "Sunday", hours: "Emergency Only", status: "Emergency" }
];

// FAQ data for contact page
const contactFAQs = [
  {
    question: "How far in advance should I book an appointment?",
    answer: "We recommend booking routine appointments 1-2 weeks in advance. For emergency care, we offer same-day appointments."
  },
  {
    question: "Do you accept insurance?",
    answer: "Yes, we accept most major dental insurance plans. Please call us to verify your specific coverage."
  },
  {
    question: "What should I bring to my first visit?",
    answer: "Please bring a valid ID, insurance card, current medications list, and any previous dental X-rays or records."
  },
  {
    question: "Do you offer payment plans?",
    answer: "Yes, we offer flexible payment plans for major treatments. Our team will discuss options during your consultation."
  }
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    preferredContact: 'email',
    urgency: 'routine'
  });

  const heroRef = useRef(null);
  const formRef = useRef(null);
  const contactCardsRef = useRef(null);
  const mapRef = useRef(null);
  const hoursRef = useRef(null);
  const faqRef = useRef(null);

  useEffect(() => {
    // Hero section animation
    gsap.fromTo(".hero-content > *", { opacity: 0, y: 30 }, {
      opacity: 1,
      y: 0,
      stagger: 0.2,
      duration: 1.2,
      ease: "power2.out"
    });

    // Contact cards animation
    gsap.fromTo(contactCardsRef.current?.children || [], { opacity: 0, scale: 0.8, y: 50 }, {
      opacity: 1,
      scale: 1,
      y: 0,
      stagger: 0.15,
      duration: 1,
      ease: "back.out(1.7)",
      scrollTrigger: {
        trigger: contactCardsRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    // Form animation
    gsap.fromTo(formRef.current?.children || [], { opacity: 0, x: -30 }, {
      opacity: 1,
      x: 0,
      stagger: 0.1,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: formRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    // Office hours animation
    gsap.fromTo(hoursRef.current?.children || [], { opacity: 0, x: 30 }, {
      opacity: 1,
      x: 0,
      stagger: 0.1,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: hoursRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    // FAQ animation
    gsap.fromTo(faqRef.current?.children || [], { opacity: 0, y: 30 }, {
      opacity: 1,
      y: 0,
      stagger: 0.1,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: faqRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    // Floating animation for icons
    gsap.to(".floating-icon", {
      y: -8,
      duration: 2,
      ease: "power1.inOut",
      repeat: -1,
      yoyo: true,
      stagger: 0.3
    });

  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Form submission animation
    gsap.to(".form-submit-btn", {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: "power2.inOut",
      onComplete: () => {
        setSubmitted(true);
        // Success animation
        gsap.fromTo(".success-message", { opacity: 0, scale: 0.8 }, {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          ease: "back.out(1.7)"
        });
      }
    });
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <main className="bg-slate-50 text-slate-800 antialiased">
      {/* --- Hero Section --- */}
      <section ref={heroRef} className="relative bg-gradient-to-br from-teal-50 via-white to-cyan-50 py-20 overflow-hidden">
        <div className="absolute top-10 right-10 text-teal-200 opacity-20 floating-icon">
          <MessageIcon className="h-32 w-32" />
        </div>
        <div className="absolute bottom-10 left-10 text-cyan-200 opacity-20 floating-icon">
          <PhoneIcon className="h-28 w-28" />
        </div>
        <div className="container mx-auto px-4 text-center hero-content">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-300 bg-teal-100 px-4 py-2 text-sm font-medium text-teal-800">
            <ShieldIcon className="h-4 w-4" />
            We're here to help with your dental needs
          </div>
          <h1 className="mt-6 font-serif text-4xl font-medium text-slate-900 md:text-5xl">
            Contact DentalPerfect
          </h1>
          <p className="mt-4 mx-auto max-w-3xl text-lg text-slate-600">
            Have questions about our services? Need to schedule an appointment? 
            Our friendly team is ready to assist you with all your dental care needs.
          </p>
          <p className="mt-2 text-sm text-slate-500">
            <ShieldIcon className="h-4 w-4 inline mr-1" />
            Please do not include personal health information (PHI) in your message
          </p>
        </div>
      </section>

      {/* --- Contact Cards Section --- */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-2xl font-medium text-slate-900">Get In Touch</h2>
            <p className="mt-2 text-slate-600">Multiple ways to reach us for your convenience.</p>
          </div>
          <div ref={contactCardsRef} className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {contactInfo.map((contact) => (
              <div key={contact.title} className="group rounded-xl border border-slate-200 bg-slate-50 p-6 text-center shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-2 hover:bg-white hover:border-teal-300">
                <div className="inline-flex items-center justify-center rounded-full bg-teal-500 p-3 text-white mb-4 group-hover:bg-teal-600 transition-colors floating-icon">
                  {contact.icon}
                </div>
                <h3 className="font-medium text-slate-900 mb-2">{contact.title}</h3>
                <p className="text-slate-900 font-medium mb-1">{contact.main}</p>
                <p className="text-sm text-slate-600 mb-4">{contact.secondary}</p>
                <a 
                  href={contact.href} 
                  className="inline-flex items-center text-sm font-medium text-teal-600 hover:text-teal-700 transition-colors group-hover:translate-x-1 duration-300"
                  target={contact.href.includes('maps.google') ? '_blank' : undefined}
                  rel={contact.href.includes('maps.google') ? 'noopener noreferrer' : undefined}
                >
                  {contact.action} <span className="ml-1">→</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Contact Form & Info Section --- */}
      <section className="bg-slate-50 py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Form */}
            <div ref={formRef}>
              <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm">
                <h2 className="font-serif text-2xl font-medium text-slate-900 mb-2">Send Us a Message</h2>
                <p className="text-slate-600 mb-6">Fill out the form below and we'll get back to you within 4 hours.</p>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Your Name *</label>
                      <input 
                        required 
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full h-12 rounded-lg border border-slate-300 bg-white px-4 text-slate-900 placeholder-slate-500 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-colors" 
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                      <input 
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full h-12 rounded-lg border border-slate-300 bg-white px-4 text-slate-900 placeholder-slate-500 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-colors" 
                        placeholder="Your phone number"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Email Address *</label>
                    <input 
                      required 
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full h-12 rounded-lg border border-slate-300 bg-white px-4 text-slate-900 placeholder-slate-500 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-colors" 
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Subject</label>
                      <select 
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="w-full h-12 rounded-lg border border-slate-300 bg-white px-4 text-slate-900 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-colors"
                      >
                        <option value="">Select a subject</option>
                        <option value="appointment">Appointment Booking</option>
                        <option value="services">Services Inquiry</option>
                        <option value="insurance">Insurance Questions</option>
                        <option value="emergency">Emergency Care</option>
                        <option value="feedback">Feedback</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Urgency</label>
                      <select 
                        name="urgency"
                        value={formData.urgency}
                        onChange={handleInputChange}
                        className="w-full h-12 rounded-lg border border-slate-300 bg-white px-4 text-slate-900 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-colors"
                      >
                        <option value="routine">Routine</option>
                        <option value="soon">Within a few days</option>
                        <option value="urgent">Urgent</option>
                        <option value="emergency">Emergency</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Message (No PHI) *</label>
                    <textarea 
                      required 
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={5} 
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder-slate-500 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-colors resize-none" 
                      placeholder="Please describe your inquiry or question. Do not include personal health information."
                    />
                    <p className="mt-1 text-xs text-slate-500">
                      <ShieldIcon className="h-3 w-3 inline mr-1" />
                      For your privacy, please do not include specific medical or personal health details
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Preferred Contact Method</label>
                    <div className="flex gap-4">
                      <label className="flex items-center">
                        <input 
                          type="radio" 
                          name="preferredContact" 
                          value="email" 
                          checked={formData.preferredContact === 'email'}
                          onChange={handleInputChange}
                          className="mr-2 text-teal-600 focus:ring-teal-500" 
                        />
                        Email
                      </label>
                      <label className="flex items-center">
                        <input 
                          type="radio" 
                          name="preferredContact" 
                          value="phone" 
                          checked={formData.preferredContact === 'phone'}
                          onChange={handleInputChange}
                          className="mr-2 text-teal-600 focus:ring-teal-500" 
                        />
                        Phone
                      </label>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="form-submit-btn w-full inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-teal-500 to-cyan-600 px-6 py-3 text-white font-medium shadow-lg transition-all duration-200 hover:-translate-y-1 hover:shadow-xl disabled:opacity-50"
                    disabled={submitted}
                  >
                    {submitted ? 'Message Sent!' : 'Send Message'}
                    {!submitted && <MessageIcon className="ml-2 h-4 w-4" />}
                  </button>

                  {submitted && (
                    <div className="success-message rounded-lg bg-teal-50 border border-teal-200 p-4 text-center">
                      <div className="flex items-center justify-center gap-2 text-teal-800 mb-2">
                        <ShieldIcon className="h-5 w-5" />
                        <span className="font-medium">Thank you for contacting us!</span>
                      </div>
                      <p className="text-sm text-teal-700">
                        We've received your message and will respond within 4 hours during business hours. 
                        This form does not store personal health information.
                      </p>
                    </div>
                  )}
                </form>
              </div>
            </div>

            {/* Office Hours & Additional Info */}
            <div className="space-y-8">
              {/* Office Hours */}
              <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm">
                <h3 className="font-serif text-xl font-medium text-slate-900 mb-6 flex items-center gap-2">
                  <ClockIcon className="h-5 w-5 text-teal-500" />
                  Office Hours
                </h3>
                <div ref={hoursRef} className="space-y-3">
                  {officeHours.map((schedule) => (
                    <div key={schedule.day} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-b-0">
                      <span className="text-slate-700 font-medium">{schedule.day}</span>
                      <div className="text-right">
                        <span className="text-slate-900">{schedule.hours}</span>
                        <span className={`ml-2 inline-block w-2 h-2 rounded-full ${
                          schedule.status === 'Open' ? 'bg-green-500' : 
                          schedule.status === 'Emergency' ? 'bg-orange-500' : 'bg-red-500'
                        }`}></span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-orange-50 border border-orange-200 rounded-lg">
                  <div className="flex items-center gap-2 text-orange-800 mb-2">
                    <EmergencyIcon className="h-4 w-4" />
                    <span className="font-medium text-sm">24/7 Emergency Care Available</span>
                  </div>
                  <p className="text-xs text-orange-700">
                    For dental emergencies outside office hours, call our emergency line: +91 9876543299
                  </p>
                </div>
              </div>

              {/* Location & Directions */}
              <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm">
                <h3 className="font-serif text-xl font-medium text-slate-900 mb-6 flex items-center gap-2">
                  <LocationIcon className="h-5 w-5 text-teal-500" />
                  Location & Directions
                </h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-slate-900 mb-2">Address</h4>
                    <p className="text-slate-600">
                      123 Dental Perfect Road<br />
                      Near Metro Station<br />
                      Ghaziabad, UP 201001<br />
                      India
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-900 mb-2">Landmarks</h4>
                    <ul className="text-sm text-slate-600 space-y-1">
                      <li>• Opposite City Mall</li>
                      <li>• 2 minutes from Metro Station</li>
                      <li>• Near State Bank of India</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-900 mb-2">Parking</h4>
                    <p className="text-sm text-slate-600">Free parking available for patients</p>
                  </div>
                  <a 
                    href="https://maps.google.com/?q=123+Dental+Perfect+Road+Ghaziabad" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-teal-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors"
                  >
                    <DirectionsIcon className="h-4 w-4" />
                    Get Directions
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FAQ Section --- */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-2xl font-medium text-slate-900">Frequently Asked Questions</h2>
            <p className="mt-2 text-slate-600">Quick answers to common questions about contacting us.</p>
          </div>
          <div ref={faqRef} className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
            {contactFAQs.map((faq, index) => (
              <div key={index} className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="font-medium text-slate-900 mb-3">{faq.question}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Map Placeholder Section --- */}
      <section ref={mapRef} className="bg-slate-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="font-serif text-2xl font-medium text-slate-900">Find Us on the Map</h2>
            <p className="mt-2 text-slate-600">Easy to locate, convenient to reach.</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm">
              <div className="aspect-video flex items-center justify-center bg-gradient-to-br from-teal-100 to-cyan-100">
                <div className="text-center">
                  <LocationIcon className="h-16 w-16 text-teal-500 mx-auto mb-4" />
                  <h3 className="font-medium text-slate-900 mb-2">Interactive Map</h3>
                  <p className="text-sm text-slate-600 mb-4">
                    In production, integrate with Google Maps or other map service
                  </p>
                  <a 
                    href="https://maps.google.com/?q=123+Dental+Perfect+Road+Ghaziabad" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-teal-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors"
                  >
                    <DirectionsIcon className="h-4 w-4" />
                    View on Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Additional Contact Options --- */}
      <section className="bg-white py-12 border-t border-slate-200">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h3 className="font-medium text-slate-900 mb-4">Still Have Questions?</h3>
            <p className="text-slate-600 mb-6">
              Our team is here to help you with any questions about our services, insurance, or appointments .
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/book-appointment" 
                className="inline-flex items-center justify-center rounded-lg bg-teal-500 px-6 py-3 text-white font-medium shadow-lg transition-all duration-200 hover:bg-teal-600 hover:-translate-y-1 hover:shadow-xl"
              >
                Book an Appointment
              </a>
              <a 
                href="tel:+919876543210" 
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-slate-700 font-medium shadow-sm transition-all duration-200 hover:bg-slate-50 hover:shadow-md"
              >
                <PhoneIcon className="mr-2 h-4 w-4" />
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
