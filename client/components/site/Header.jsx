import React, { useState, useEffect, useRef } from "react";
import { gsap } from 'gsap';

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { 
    href: "/services", 
    label: "Services",
    dropdown: [
      { href: "/services/preventive", label: "Preventive Care" },
      { href: "/services/cosmetic", label: "Cosmetic Dentistry" },
      { href: "/services/restorative", label: "Restorative Care" },
      { href: "/services/orthodontics", label: "Orthodontics" },
      { href: "/services/emergency", label: "Emergency Care" }
    ]
  },
  { 
    href: "/patients", 
    label: "For Patients",
    dropdown: [
      { href: "/patients/new", label: "New Patients" },
      { href: "/patients/forms", label: "Patient Forms" },
      { href: "/patients/insurance", label: "Insurance" },
      { href: "/patients/payment", label: "Payment Options" }
    ]
  },
  { href: "/contact", label: "Contact" },
];

// Enhanced Icons for dental website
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

const LocationIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
  </svg>
);

const CalendarIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM5 19V8h14v11H5z"/>
  </svg>
);

const EmergencyIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L3.09 8.26l2 1L12 4l6.91 5.26 2-1L12 2zM12 22l8.91-6.26-2-1L12 20l-6.91-5.26-2 1L12 22zM12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm3 5h-2v2h-2v-2H9v-2h2V9h2v2h2v2z"/>
  </svg>
);

const ChevronDownIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6,9 12,15 18,9"></polyline>
  </svg>
);

const StarIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  </svg>
);

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isTopBarVisible, setIsTopBarVisible] = useState(true);
  const dropdownRef = useRef(null);
  const mobileMenuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 10);
      setIsTopBarVisible(scrollTop < 100);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };
    
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (open && mobileMenuRef.current) {
      gsap.from(mobileMenuRef.current.children, {
        duration: 0.3,
        y: -20,
        opacity: 0,
        stagger: 0.1,
        ease: "power2.out"
      });
    }
  }, [open]);

  return (
    <>
      {/* Top Bar - Contact Information */}
      <div className={`bg-gradient-to-r from-teal-600 to-cyan-600 text-white text-sm transition-all duration-300 ${
        isTopBarVisible && !scrolled ? 'translate-y-0' : '-translate-y-full'
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-between items-center py-2 gap-2">
            <div className="flex flex-col sm:flex-row items-center gap-4 text-xs sm:text-sm">
              <div className="flex items-center gap-2">
                <PhoneIcon className="h-4 w-4" />
                <span className="font-medium">Emergency: +91 9876543299</span>
              </div>
              <div className="hidden sm:flex items-center gap-2">
                <LocationIcon className="h-4 w-4" />
                <span>123 Dental Perfect Road, Ghaziabad</span>
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs sm:text-sm">
              <div className="flex items-center gap-1">
                <StarIcon className="h-3 w-3 text-yellow-300" />
                <span className="font-medium">4.9/5 Rating</span>
              </div>
              <span className="hidden sm:inline">Mon-Sat: 9AM-7PM</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-slate-200' 
          : 'bg-white/90 backdrop-blur-sm'
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Logo and Practice Name */}
            <a href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="rounded-full bg-gradient-to-br from-teal-500 to-cyan-600 p-3 shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl">
                  <ToothIcon className="h-6 w-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold text-slate-900 transition-colors duration-300 group-hover:text-teal-600">
                  DentalPerfect
                </span>
                <span className="text-xs text-slate-500 font-medium tracking-wide">
                  Ghaziabad's Premier Dental Clinic
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
              {nav.map((item) => (
                <div 
                  key={item.href} 
                  className="relative"
                  ref={item.dropdown ? dropdownRef : null}
                  onMouseEnter={() => item.dropdown && setActiveDropdown(item.href)}
                  onMouseLeave={() => item.dropdown && setActiveDropdown(null)}
                >
                  <a 
                    href={item.href} 
                    className="flex items-center gap-1 px-4 py-2 text-slate-700 rounded-lg transition-all duration-200 hover:text-teal-600 hover:bg-teal-50 relative group"
                  >
                    <span>{item.label}</span>
                    {item.dropdown && (
                      <ChevronDownIcon className={`h-4 w-4 transition-transform duration-200 ${
                        activeDropdown === item.href ? 'rotate-180' : ''
                      }`} />
                    )}
                    <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-teal-500 scale-x-0 transform transition-transform duration-300 origin-left group-hover:scale-x-100" />
                  </a>
                  
                  {/* Dropdown Menu */}
                  {item.dropdown && activeDropdown === item.href && (
                    <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50">
                      <div className="px-4 py-2 border-b border-slate-100">
                        <h3 className="font-semibold text-slate-900 text-sm">{item.label}</h3>
                      </div>
                      {item.dropdown.map((subItem) => (
                        <a
                          key={subItem.href}
                          href={subItem.href}
                          className="block px-4 py-2 text-sm text-slate-600 hover:text-teal-600 hover:bg-teal-50 transition-colors duration-200"
                        >
                          {subItem.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Right Side - Contact Info & CTA */}
            <div className="hidden lg:flex items-center gap-4">
              {/* Contact Information */}
              <div className="flex flex-col text-right text-sm">
                <div className="flex items-center gap-2 text-slate-700">
                  <PhoneIcon className="h-4 w-4 text-teal-500" />
                  <a href="tel:+919876543210" className="font-semibold hover:text-teal-600 transition-colors">
                    +91 9876543210
                  </a>
                </div>
                <span className="text-xs text-slate-500">Call for appointment</span>
              </div>
              
              {/* Primary CTA */}
              <div className="flex gap-2">
                <a 
                  href="tel:+919876543299" 
                  className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 transition-all duration-200 hover:bg-red-100 hover:border-red-300"
                >
                  <EmergencyIcon className="h-4 w-4" />
                  Emergency
                </a>
                <a 
                  href="/book-appointment" 
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-teal-500 to-cyan-600 px-6 py-2 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:shadow-xl hover:scale-105 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
                >
                  <CalendarIcon className="h-4 w-4" />
                  Book Appointment
                </a>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button 
              aria-label="Toggle Menu" 
              className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-700 transition-all duration-300 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-teal-500 z-50" 
              onClick={() => setOpen(!open)}
            >
              <div className="relative w-6 h-6">
                <span className={`absolute top-1.5 left-0 w-6 h-0.5 bg-current transition-all duration-300 ${
                  open ? 'rotate-45 translate-y-1' : ''
                }`} />
                <span className={`absolute top-3 left-0 w-6 h-0.5 bg-current transition-all duration-300 ${
                  open ? 'opacity-0' : ''
                }`} />
                <span className={`absolute top-4.5 left-0 w-6 h-0.5 bg-current transition-all duration-300 ${
                  open ? '-rotate-45 -translate-y-1' : ''
                }`} />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden absolute top-full left-0 w-full transition-all duration-300 ease-in-out ${
          open ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0 pointer-events-none'
        }`}>
          <div ref={mobileMenuRef} className="bg-white border-t border-slate-200 shadow-xl">
            <div className="container mx-auto px-4 py-6">
              {/* Mobile Contact Info */}
              <div className="flex flex-col gap-3 mb-6 p-4 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <PhoneIcon className="h-5 w-5 text-teal-500" />
                  <div>
                    <a href="tel:+919876543210" className="font-semibold text-slate-900 hover:text-teal-600">
                      +91 9876543210
                    </a>
                    <p className="text-xs text-slate-500">General appointments</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <EmergencyIcon className="h-5 w-5 text-red-500" />
                  <div>
                    <a href="tel:+919876543299" className="font-semibold text-red-700 hover:text-red-800">
                      +91 9876543299
                    </a>
                    <p className="text-xs text-slate-500">24/7 Emergency</p>
                  </div>
                </div>
              </div>

              {/* Mobile Navigation Links */}
              <div className="space-y-2 mb-6">
                {nav.map((item) => (
                  <div key={item.href}>
                    <a 
                      href={item.href} 
                      className="flex items-center justify-between px-4 py-3 rounded-lg text-slate-700 hover:bg-teal-50 hover:text-teal-600 transition-colors duration-200"
                    >
                      <span className="font-medium">{item.label}</span>
                      {item.dropdown && <ChevronDownIcon className="h-4 w-4" />}
                    </a>
                    {item.dropdown && (
                      <div className="ml-4 space-y-1">
                        {item.dropdown.map((subItem) => (
                          <a
                            key={subItem.href}
                            href={subItem.href}
                            className="block px-4 py-2 text-sm text-slate-600 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors duration-200"
                          >
                            {subItem.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Mobile CTAs */}
              <div className="space-y-3">
                <a 
                  href="/book-appointment" 
                  className="flex items-center justify-center gap-2 w-full rounded-lg bg-gradient-to-r from-teal-500 to-cyan-600 px-6 py-3 text-white font-semibold shadow-lg transition-all duration-200 hover:shadow-xl"
                >
                  <CalendarIcon className="h-5 w-5" />
                  Book Appointment
                </a>
                <div className="text-center">
                  <p className="text-xs text-slate-500 mb-2">Open Hours: Mon-Sat 9AM-7PM</p>
                  <div className="flex items-center justify-center gap-1 text-xs text-teal-600">
                    <StarIcon className="h-3 w-3 text-yellow-400" />
                    <span className="font-medium">4.9/5 Patient Rating</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
