import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';

// Enhanced Icons for dental website footer
const ToothIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.73,12.27a1,1,0,0,0-1.42-1.42L15.6,11.56a.69.69,0,0,1-.28-.35l-.73-2a1,1,0,0,0-1.9,0l-.73,2a.69.69,0,0,1-.28.35L11,10.85a1,1,0,0,0-1.42,1.42l.71.71a.72.72,0,0,1,.28.53v1.84a3,3,0,0,0,3,3h0a3,3,0,0,0,3-3V13.51a.72.72,0,0,1,.28-.53Z"/>
  </svg>
);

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

const FacebookIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const InstagramIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const TwitterIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
  </svg>
);

const YoutubeIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const CalendarIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM5 19V8h14v11H5z"/>
  </svg>
);

const CertificateIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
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

// Enhanced data with comprehensive dental practice information
const socialLinks = [
  { icon: <FacebookIcon className="h-5 w-5" />, href: "https://www.facebook.com/dentalperfect", label: "Facebook" },
  { icon: <InstagramIcon className="h-5 w-5" />, href: "https://www.instagram.com/dentalperfect", label: "Instagram" },
  { icon: <TwitterIcon className="h-5 w-5" />, href: "https://twitter.com/dentalperfect", label: "Twitter" },
  { icon: <YoutubeIcon className="h-5 w-5" />, href: "https://www.youtube.com/dentalperfect", label: "YouTube" },
  { icon: <LinkedinIcon className="h-5 w-5" />, href: "https://www.linkedin.com/company/dentalperfect", label: "LinkedIn" }
];

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Our Services" },
  { href: "/team", label: "Meet Our Team" },
  { href: "/testimonials", label: "Patient Reviews" },
  { href: "/blog", label: "Dental Blog" },
  { href: "/contact", label: "Contact Us" }
];

const services = [
  { href: "/services/preventive", label: "Preventive Care" },
  { href: "/services/cosmetic", label: "Cosmetic Dentistry" },
  { href: "/services/restorative", label: "Restorative Care" },
  { href: "/services/orthodontics", label: "Orthodontics" },
  { href: "/services/implants", label: "Dental Implants" },
  { href: "/services/emergency", label: "Emergency Care" }
];

const patientResources = [
  { href: "/patients/new", label: "New Patients" },
  { href: "/patients/forms", label: "Patient Forms" },
  { href: "/patients/insurance", label: "Insurance Info" },
  { href: "/patients/payment", label: "Payment Options" },
  { href: "/patients/financing", label: "Financing" },
  { href: "/patients/faq", label: "FAQ" }
];

const officeHours = [
  { day: "Monday", hours: "9:00 AM - 7:00 PM" },
  { day: "Tuesday", hours: "9:00 AM - 7:00 PM" },
  { day: "Wednesday", hours: "9:00 AM - 7:00 PM" },
  { day: "Thursday", hours: "9:00 AM - 7:00 PM" },
  { day: "Friday", hours: "9:00 AM - 7:00 PM" },
  { day: "Saturday", hours: "9:00 AM - 5:00 PM" },
  { day: "Sunday", hours: "Emergency Only" }
];

const certifications = [
  "Indian Dental Association Member",
  "Digital Dentistry Certified",
  "HIPAA Compliant Practice",
  "Laser Therapy Certified"
];

export default function Footer() {
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const footerRef = useRef(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  useEffect(() => {
    // Footer animation on scroll
    gsap.fromTo(footerRef.current?.children || [], { opacity: 0, y: 30 }, {
      opacity: 1,
      y: 0,
      stagger: 0.1,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: footerRef.current,
        start: "top 90%",
        toggleActions: "play none none none"
      }
    });
  }, []);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubmitted(true);
      // Animate success
      gsap.fromTo(".newsletter-success", { opacity: 0, scale: 0.8 }, {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        ease: "back.out(1.7)"
      });
      setTimeout(() => {
        setNewsletterSubmitted(false);
        setNewsletterEmail('');
      }, 3000);
    }
  };

  return (
    <>
      {/* Pre-footer CTA Section */}
      <section className="bg-gradient-to-r from-teal-500 to-cyan-600 py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl font-medium mb-4 md:text-4xl">
            Ready to Transform Your Smile?
          </h2>
          <p className="text-lg text-teal-100 mb-8 max-w-2xl mx-auto">
            Schedule your consultation today and take the first step toward better oral health.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/book-appointment" 
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white text-teal-600 px-8 py-3 font-semibold shadow-lg transition-all duration-200 hover:shadow-xl hover:scale-105"
            >
              <CalendarIcon className="h-5 w-5" />
              Book Appointment
            </a>
            <a 
              href="tel:+919876543210" 
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/50 bg-transparent text-white px-8 py-3 font-semibold backdrop-blur-sm transition-all duration-200 hover:bg-white/10"
            >
              <PhoneIcon className="h-5 w-5" />
              Call Now
            </a>
          </div>
        </div>
      </section>

      {/* Main Footer */}
      <footer ref={footerRef} className="bg-slate-900 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            {/* Practice Information */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 p-3 shadow-lg">
                  <ToothIcon className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-white">DentalPerfect</h3>
                  <p className="text-sm text-slate-300">Ghaziabad's Premier Dental Clinic</p>
                </div>
              </div>
              
              <p className="text-slate-300 leading-relaxed mb-6">
                Your trusted family dentist in Ghaziabad since 2010. We provide exceptional dental care 
                using advanced technology in a comfortable, welcoming environment [web:89][web:105][web:109].
              </p>

              {/* Trust Indicators */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <CertificateIcon className="h-4 w-4 text-teal-400" />
                  <span>15+ Years of Excellence</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <ShieldIcon className="h-4 w-4 text-teal-400" />
                  <span>15,000+ Happy Patients</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <CertificateIcon className="h-4 w-4 text-teal-400" />
                  <span>98% Patient Satisfaction</span>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div>
              <h4 className="font-semibold text-white text-lg mb-6">Contact Information</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <LocationIcon className="h-5 w-5 text-teal-400 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-slate-300 font-medium">Visit Our Clinic</p>
                    <address className="text-slate-400 text-sm not-italic leading-relaxed">
                      123 Dental Perfect Road<br />
                      Near Metro Station<br />
                      Ghaziabad, UP 201001<br />
                      India
                    </address>
                    <a 
                      href="https://maps.google.com/?q=123+Dental+Perfect+Road+Ghaziabad" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-teal-400 text-sm hover:text-teal-300 transition-colors"
                    >
                      Get Directions →
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <PhoneIcon className="h-5 w-5 text-teal-400 mt-1" />
                  <div>
                    <p className="text-slate-300 font-medium">Call Us</p>
                    <a 
                      href="tel:+919876543210" 
                      className="text-slate-400 hover:text-teal-400 transition-colors text-sm"
                    >
                      +91 9876543210
                    </a>
                    <p className="text-slate-500 text-xs">General appointments</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <EmergencyIcon className="h-5 w-5 text-red-400 mt-1" />
                  <div>
                    <p className="text-red-300 font-medium">24/7 Emergency</p>
                    <a 
                      href="tel:+919876543299" 
                      className="text-red-400 hover:text-red-300 transition-colors text-sm"
                    >
                      +91 9876543299
                    </a>
                    <p className="text-slate-500 text-xs">Urgent care available</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <EmailIcon className="h-5 w-5 text-teal-400 mt-1" />
                  <div>
                    <p className="text-slate-300 font-medium">Email Us</p>
                    <a 
                      href="mailto:hello@dentalperfect.in" 
                      className="text-slate-400 hover:text-teal-400 transition-colors text-sm"
                    >
                      hello@dentalperfect.in
                    </a>
                    <p className="text-slate-500 text-xs">We respond within 4 hours</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links & Services */}
            <div>
              <h4 className="font-semibold text-white text-lg mb-6">Quick Links</h4>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
                <div>
                  <h5 className="text-slate-300 font-medium mb-3 text-sm">Practice Info</h5>
                  <ul className="space-y-2">
                    {quickLinks.map((link) => (
                      <li key={link.href}>
                        <a 
                          href={link.href} 
                          className="text-slate-400 hover:text-teal-400 transition-colors text-sm block"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className="text-slate-300 font-medium mb-3 text-sm">Our Services</h5>
                  <ul className="space-y-2">
                    {services.map((service) => (
                      <li key={service.href}>
                        <a 
                          href={service.href} 
                          className="text-slate-400 hover:text-teal-400 transition-colors text-sm block"
                        >
                          {service.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Office Hours & Newsletter */}
            <div>
              <h4 className="font-semibold text-white text-lg mb-6">Office Hours</h4>
              <div className="bg-slate-800 rounded-lg p-4 mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <ClockIcon className="h-4 w-4 text-teal-400" />
                  <span className="text-slate-300 font-medium text-sm">Current Hours</span>
                </div>
                <div className="space-y-1">
                  {officeHours.slice(0, 3).map((schedule) => (
                    <div key={schedule.day} className="flex justify-between items-center text-xs">
                      <span className="text-slate-400">{schedule.day}</span>
                      <span className="text-slate-300">{schedule.hours}</span>
                    </div>
                  ))}
                  <div className="pt-2 border-t border-slate-700">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400">Weekend</span>
                      <span className="text-slate-300">Sat: 9AM-5PM</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400">Sunday</span>
                      <span className="text-red-400">Emergency Only</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Newsletter Signup */}
              <div className="bg-slate-800 rounded-lg p-4">
                <h5 className="text-white font-medium mb-2 text-sm">Stay Updated</h5>
                <p className="text-slate-400 text-xs mb-3">Get dental health tips and clinic updates</p>
                
                {!newsletterSubmitted ? (
                  <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                    <input 
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="Your email address"
                      className="w-full h-9 rounded-md border border-slate-600 bg-slate-700 px-3 text-white text-sm placeholder-slate-400 focus:border-teal-400 focus:ring-1 focus:ring-teal-400 transition-colors"
                      required
                    />
                    <button 
                      type="submit"
                      className="w-full rounded-md bg-teal-500 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-400"
                    >
                      Subscribe
                    </button>
                  </form>
                ) : (
                  <div className="newsletter-success text-center py-3">
                    <div className="text-green-400 mb-1">✓</div>
                    <p className="text-green-300 text-sm">Thanks for subscribing!</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-800">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              {/* Social Media Links */}
              <div className="flex items-center gap-4">
                <span className="text-slate-400 text-sm">Follow Us:</span>
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.href}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-800 text-slate-400 hover:bg-teal-500 hover:text-white transition-all duration-200 hover:scale-110"
                      aria-label={social.label}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex items-center gap-1">
                    <ShieldIcon className="h-3 w-3 text-teal-400" />
                    <span>{cert}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Copyright and Legal */}
            <div className="mt-6 pt-6 border-t border-slate-800">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="text-slate-400 text-sm text-center md:text-left">
                  © {currentYear} DentalPerfect. All rights reserved. | 
                  <span className="ml-1">Designed with care for your smile</span>
                </div>
                
                <div className="flex flex-wrap items-center gap-4 text-xs">
                  <a href="/privacy" className="text-slate-400 hover:text-teal-400 transition-colors">
                    Privacy Policy
                  </a>
                  <span className="text-slate-600">•</span>
                  <a href="/terms" className="text-slate-400 hover:text-teal-400 transition-colors">
                    Terms of Service
                  </a>
                  <span className="text-slate-600">•</span>
                  <a href="/hipaa" className="text-slate-400 hover:text-teal-400 transition-colors">
                    HIPAA Compliance
                  </a>
                  <span className="text-slate-600">•</span>
                  <a href="/accessibility" className="text-slate-400 hover:text-teal-400 transition-colors">
                    Accessibility
                  </a>
                </div>
              </div>

              {/* Additional Trust Signals */}
              <div className="mt-4 text-center">
                <p className="text-slate-500 text-xs">
                  Licensed dental practice in Uttar Pradesh | Member of Indian Dental Association | 
                  HIPAA Compliant | SSL Secured Website
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
