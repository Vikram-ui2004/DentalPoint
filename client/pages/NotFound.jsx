import { useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { gsap } from 'gsap';

// Enhanced Icons for dental 404 page
const ToothIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.73,12.27a1,1,0,0,0-1.42-1.42L15.6,11.56a.69.69,0,0,1-.28-.35l-.73-2a1,1,0,0,0-1.9,0l-.73,2a.69.69,0,0,1-.28.35L11,10.85a1,1,0,0,0-1.42,1.42l.71.71a.72.72,0,0,1,.28.53v1.84a3,3,0,0,0,3,3h0a3,3,0,0,0,3-3V13.51a.72.72,0,0,1,.28-.53Z"/>
  </svg>
);

const SearchIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/>
    <path d="m21 21-4.35-4.35"/>
  </svg>
);

const HomeIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
    <polyline points="9,22 9,12 15,12 15,22"/>
  </svg>
);

const PhoneIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
  </svg>
);

const CalendarIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM5 19V8h14v11H5z"/>
  </svg>
);

const ArrowLeftIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"/>
    <polyline points="12,19 5,12 12,5"/>
  </svg>
);

const ServiceIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2L3 7l9 5 9-5-9-5z"/>
    <path d="M3 17l9 5 9-5"/>
    <path d="M3 12l9 5 9-5"/>
  </svg>
);

const EmailIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
  </svg>
);

// Popular dental-related suggestions
const popularPages = [
  { href: "/services/teeth-whitening", label: "Teeth Whitening", icon: <ToothIcon className="h-4 w-4" /> },
  { href: "/services/dental-implants", label: "Dental Implants", icon: <ToothIcon className="h-4 w-4" /> },
  { href: "/services/root-canal", label: "Root Canal", icon: <ToothIcon className="h-4 w-4" /> },
  { href: "/services/orthodontics", label: "Braces & Aligners", icon: <ToothIcon className="h-4 w-4" /> },
  { href: "/about", label: "About Our Team", icon: <ServiceIcon className="h-4 w-4" /> },
  { href: "/contact", label: "Contact Us", icon: <EmailIcon className="h-4 w-4" /> }
];

const quickActions = [
  {
    href: "/book-appointment",
    label: "Book Appointment",
    description: "Schedule your next visit",
    icon: <CalendarIcon className="h-6 w-6" />,
    color: "bg-teal-500 hover:bg-teal-600 text-white"
  },
  {
    href: "tel:+919876543210",
    label: "Call Now",
    description: "+91 9876543210",
    icon: <PhoneIcon className="h-6 w-6" />,
    color: "bg-blue-500 hover:bg-blue-600 text-white"
  },
  {
    href: "/services",
    label: "Our Services",
    description: "Explore our treatments",
    icon: <ServiceIcon className="h-6 w-6" />,
    color: "bg-slate-600 hover:bg-slate-700 text-white"
  }
];

export default function NotFound() {
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const containerRef = useRef(null);
  const toothRef = useRef(null);
  
  useEffect(() => {
    // Log the 404 error for analytics
    console.error("404 Error:", location.pathname);
    
    // You could also send this to analytics service
    if (typeof gtag !== 'undefined') {
      gtag('event', 'page_not_found', {
        page_location: window.location.href,
        page_path: location.pathname
      });
    }
  }, [location.pathname]);

  useEffect(() => {
    // Animate page elements on load
    const tl = gsap.timeline();
    
    // Animate the floating tooth
    gsap.to(toothRef.current, {
      y: -10,
      duration: 2,
      ease: "power1.inOut",
      repeat: -1,
      yoyo: true
    });

    // Animate content in sequence
    tl.fromTo(".error-content > *", 
      { opacity: 0, y: 30 }, 
      { opacity: 1, y: 0, stagger: 0.2, duration: 0.8, ease: "power2.out" }
    );

  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setHasSearched(true);
      // Simulate search - in real implementation, redirect to search results
      setTimeout(() => {
        window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`;
      }, 500);
    }
  };

  const handleGoBack = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = '/';
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50 flex items-center justify-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 text-teal-100 opacity-30">
          <ToothIcon className="h-24 w-24" />
        </div>
        <div className="absolute bottom-20 right-10 text-cyan-100 opacity-30">
          <ToothIcon className="h-32 w-32" />
        </div>
        <div className="absolute top-1/2 left-1/4 text-slate-100 opacity-20">
          <ToothIcon className="h-16 w-16" />
        </div>
      </div>

      <div ref={containerRef} className="relative z-10 w-full max-w-4xl mx-auto px-4 py-12">
        <div className="text-center error-content">
          {/* Animated Tooth Icon */}
          <div ref={toothRef} className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-teal-500 to-cyan-600 shadow-2xl mb-8">
            <ToothIcon className="h-12 w-12 text-white" />
          </div>

          {/* Error Message */}
          <div className="mb-8">
            <h1 className="font-serif text-6xl font-bold text-slate-800 mb-4 md:text-8xl">
              4<span className="text-teal-500">0</span>4
            </h1>
            <h2 className="text-2xl font-medium text-slate-700 mb-3 md:text-3xl">
              Oops! This Page Needs a Check-up
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              It looks like the page you're looking for has gone missing. Don't worry - 
              even the best websites sometimes need a little maintenance!
            </p>
          </div>

          {/* Search Box */}
          <div className="mb-12 max-w-md mx-auto">
            <form onSubmit={handleSearch} className="relative">
              <div className="relative">
                <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for dental services..."
                  className="w-full h-12 pl-12 pr-4 rounded-full border border-slate-300 bg-white text-slate-900 placeholder-slate-500 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all duration-200 shadow-sm"
                />
              </div>
              <button
                type="submit"
                disabled={hasSearched}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 px-4 rounded-full bg-teal-500 text-white text-sm font-medium hover:bg-teal-600 transition-colors duration-200 disabled:opacity-50"
              >
                {hasSearched ? 'Searching...' : 'Search'}
              </button>
            </form>
          </div>

          {/* Quick Actions */}
          <div className="mb-12">
            <h3 className="text-lg font-medium text-slate-800 mb-6">Or try one of these quick actions:</h3>
            <div className="grid gap-4 md:grid-cols-3 max-w-3xl mx-auto">
              {quickActions.map((action) => (
                <a
                  key={action.href}
                  href={action.href}
                  className={`group flex flex-col items-center gap-3 p-6 rounded-xl ${action.color} shadow-lg transition-all duration-200 hover:shadow-xl hover:-translate-y-1`}
                >
                  <div className="p-2 rounded-lg bg-white/20">
                    {action.icon}
                  </div>
                  <div className="text-center">
                    <h4 className="font-semibold">{action.label}</h4>
                    <p className="text-sm opacity-90">{action.description}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Popular Pages */}
          <div className="mb-12">
            <h3 className="text-lg font-medium text-slate-800 mb-6">Looking for something specific? Try these popular pages:</h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto">
              {popularPages.map((page) => (
                <a
                  key={page.href}
                  href={page.href}
                  className="group flex items-center gap-3 p-4 rounded-lg border border-slate-200 bg-white hover:bg-teal-50 hover:border-teal-300 transition-all duration-200 hover:shadow-md"
                >
                  <div className="text-teal-500 group-hover:text-teal-600 transition-colors">
                    {page.icon}
                  </div>
                  <span className="text-slate-700 group-hover:text-teal-700 font-medium">{page.label}</span>
                  <ArrowLeftIcon className="h-4 w-4 text-slate-400 group-hover:text-teal-500 group-hover:translate-x-1 transition-all duration-200 ml-auto rotate-180" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Options */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={handleGoBack}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-300 bg-white text-slate-700 font-medium hover:bg-slate-50 hover:border-slate-400 transition-all duration-200 hover:shadow-md"
            >
              <ArrowLeftIcon className="h-4 w-4" />
              Go Back
            </button>
            
            <a
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-teal-500 to-cyan-600 text-white font-medium shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
            >
              <HomeIcon className="h-4 w-4" />
              Go to Homepage
            </a>
          </div>

          {/* Help Information */}
          <div className="mt-12 p-6 rounded-xl bg-slate-100 border border-slate-200 max-w-2xl mx-auto">
            <h4 className="font-medium text-slate-800 mb-3">Need immediate assistance?</h4>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="text-center">
                <PhoneIcon className="h-5 w-5 text-teal-500 mx-auto mb-2" />
                <p className="text-sm text-slate-600 mb-1">General appointments</p>
                <a href="tel:+919876543210" className="font-medium text-slate-800 hover:text-teal-600 transition-colors">
                  +91 9876543210
                </a>
              </div>
              <div className="text-center">
                <PhoneIcon className="h-5 w-5 text-red-500 mx-auto mb-2" />
                <p className="text-sm text-slate-600 mb-1">24/7 Emergency</p>
                <a href="tel:+919876543299" className="font-medium text-red-700 hover:text-red-800 transition-colors">
                  +91 9876543299
                </a>
              </div>
            </div>
          </div>

          {/* Error Details for Admin */}
          <div className="mt-8 text-xs text-slate-400">
            Error Code: 404 | Requested Path: <code className="bg-slate-200 px-1 rounded">{location.pathname}</code>
          </div>
        </div>
      </div>

      {/* Additional Background Decoration */}
      <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-white/50 pointer-events-none"></div>
    </main>
  );
}
