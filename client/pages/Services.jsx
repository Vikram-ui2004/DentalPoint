import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// --- SERVICE ICONS ---
const SparklesIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2l2.3 7.1H22l-6 4.4 2.3 7.1L12 16l-6.3 4.6 2.3-7.1-6-4.4h7.7L12 2z"/>
  </svg>
);

const ToothIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.73,12.27a1,1,0,0,0-1.42-1.42L15.6,11.56a.69.69,0,0,1-.28-.35l-.73-2a1,1,0,0,0-1.9,0l-.73,2a.69.69,0,0,1-.28.35L11,10.85a1,1,0,0,0-1.42,1.42l.71.71a.72.72,0,0,1,.28.53v1.84a3,3,0,0,0,3,3h0a3,3,0,0,0,3-3V13.51a.72.72,0,0,1,.28-.53Z"/>
  </svg>
);

const TechIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.3 21a2 2 0 002.1-1.6l.8-4.3a2 2 0 011.6-2.1l4.3-.8a2 2 0 001.6-2.1l-1.6-8.5a2 2 0 00-2-1.6L4.2 1.5a2 2 0 00-1.6 2l1.6 8.5a2 2 0 002.1 1.6l4.3.8a2 2 0 011.6 2.1z"/>
  </svg>
);

const ShieldIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L3 5v6c0 5.6 3.8 10.7 9 12 5.2-1.3 9-6.4 9-12V5l-9-3z"/>
  </svg>
);

const HeartIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
  </svg>
);

const BracesIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93s3.05-7.44 7-7.93v15.86zm2-15.86c3.94.49 7 3.85 7 7.93s-3.05 7.44-7 7.93V4.07z"/>
  </svg>
);

const MicroscopeIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 18h8"/><path d="M3 22h18"/><path d="M6 14v-2c0-3.3 2.7-6 6-6v0c3.3 0 6 2.7 6 6v2"/>
    <path d="M12 14a2 2 0 100-4 2 2 0 000 4z"/>
  </svg>
);

const UserIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
  </svg>
);

const ImplantIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.5 6L12 10.5 8.5 8 12 5.5 15.5 8zM8.5 16L12 13.5 15.5 16 12 18.5 8.5 16z"/>
  </svg>
);

// Enhanced ServiceCard component
const ServiceCard = ({ icon, title, description, price, duration, features, category, href }) => (
  <div className="group block rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-teal-300">
    <div className="flex items-start justify-between mb-4">
      <div className="text-teal-500 transition-all duration-300 group-hover:text-teal-600 group-hover:scale-110">
        {icon}
      </div>
      <span className="inline-block rounded-full bg-teal-100 px-2 py-1 text-xs font-medium text-teal-800">
        {category}
      </span>
    </div>
    <h3 className="font-serif text-xl font-medium text-slate-900 mb-2">{title}</h3>
    <p className="text-slate-600 mb-4 leading-relaxed">{description}</p>
    
    {features && (
      <ul className="mb-4 space-y-1">
        {features.map((feature, index) => (
          <li key={index} className="text-sm text-slate-600 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-teal-500"></div>
            {feature}
          </li>
        ))}
      </ul>
    )}
    
    <div className="flex items-center justify-between mb-4 pt-4 border-t border-slate-100">
      <div className="text-sm text-slate-500">
        {duration && <span>{duration} • </span>}
        <span className="font-medium text-teal-600">{price}</span>
      </div>
    </div>
    
    <a href={href} className="inline-flex items-center text-sm font-semibold text-teal-600 transition-all duration-300 group-hover:text-teal-700 group-hover:translate-x-1">
      Book Appointment <span className="ml-1">→</span>
    </a>
  </div>
);

// Comprehensive services data organized by categories
const serviceCategories = [
  {
    name: "Preventive Care",
    description: "Essential treatments to maintain oral health and prevent future problems",
    icon: <ShieldIcon className="h-6 w-6" />,
    services: [
      {
        icon: <TechIcon className="h-6 w-6" />,
        title: "Routine Check-ups & Cleanings",
        description: "Comprehensive oral examination, professional cleaning, and preventive care to maintain optimal dental health.",
        price: "₹800",
        duration: "45 min",
        features: ["Digital X-rays", "Oral cancer screening", "Plaque & tartar removal", "Fluoride treatment"],
        category: "Preventive",
        href: "/book-appointment"
      },
      {
        icon: <ShieldIcon className="h-6 w-6" />,
        title: "Dental Sealants",
        description: "Protective coatings applied to back teeth to prevent cavities and decay in hard-to-reach areas.",
        price: "₹500 per tooth",
        duration: "30 min",
        features: ["Long-lasting protection", "Pain-free application", "Ideal for children & adults", "Prevents 80% of cavities"],
        category: "Preventive",
        href: "/book-appointment"
      },
      {
        icon: <MicroscopeIcon className="h-6 w-6" />,
        title: "Oral Cancer Screening",
        description: "Early detection screening using advanced technology to identify potential oral health concerns.",
        price: "₹300",
        duration: "20 min",
        features: ["Visual examination", "Advanced imaging", "Risk assessment", "Peace of mind"],
        category: "Preventive",
        href: "/book-appointment"
      }
    ]
  },
  {
    name: "Restorative Dentistry",
    description: "Advanced treatments to restore damaged teeth and improve oral function",
    icon: <ToothIcon className="h-6 w-6" />,
    services: [
      {
        icon: <ToothIcon className="h-6 w-6" />,
        title: "Tooth-Colored Fillings",
        description: "Natural-looking composite fillings that blend seamlessly with your teeth while restoring function.",
        price: "₹1,200",
        duration: "30-45 min",
        features: ["Mercury-free", "Natural appearance", "Strong & durable", "Same-day treatment"],
        category: "Restorative",
        href: "/book-appointment"
      },
      {
        icon: <ShieldIcon className="h-6 w-6" />,
        title: "Dental Crowns & Bridges",
        description: "Custom-crafted restorations to strengthen damaged teeth and replace missing ones.",
        price: "₹4,500",
        duration: "60-90 min",
        features: ["Porcelain or ceramic", "Perfect color match", "Long-lasting", "Restores full function"],
        category: "Restorative",
        href: "/book-appointment"
      },
      {
        icon: <MicroscopeIcon className="h-6 w-6" />,
        title: "Root Canal Therapy",
        description: "Advanced endodontic treatment to save infected teeth using modern pain-free techniques.",
        price: "₹3,500",
        duration: "90 min",
        features: ["Painless procedure", "Laser-assisted treatment", "Saves natural tooth", "98% success rate"],
        category: "Restorative",
        href: "/book-appointment"
      },
      {
        icon: <ImplantIcon className="h-6 w-6" />,
        title: "Dental Implants",
        description: "Permanent tooth replacement solution that looks, feels, and functions like natural teeth.",
        price: "₹25,000",
        duration: "Multiple visits",
        features: ["Titanium implants", "99% success rate", "Lifetime solution", "Bone preservation"],
        category: "Restorative",
        href: "/book-appointment"
      }
    ]
  },
  {
    name: "Cosmetic Dentistry",
    description: "Aesthetic treatments to enhance your smile and boost confidence",
    icon: <SparklesIcon className="h-6 w-6" />,
    services: [
      {
        icon: <SparklesIcon className="h-6 w-6" />,
        title: "Professional Teeth Whitening",
        description: "Safe, effective whitening treatment for a brighter smile in just one visit with sensitivity-aware protocols.",
        price: "₹2,500",
        duration: "60 min",
        features: ["Up to 8 shades whiter", "UV-activated gel", "Immediate results", "Long-lasting effect"],
        category: "Cosmetic",
        href: "/book-appointment"
      },
      {
        icon: <ToothIcon className="h-6 w-6" />,
        title: "Porcelain Veneers",
        description: "Ultra-thin, durable porcelain shells crafted to your face shape and smile line for a perfect look.",
        price: "₹8,000 per tooth",
        duration: "2 visits",
        features: ["Custom-designed", "Stain-resistant", "Natural appearance", "Minimal tooth removal"],
        category: "Cosmetic",
        href: "/book-appointment"
      },
      {
        icon: <SparklesIcon className="h-6 w-6" />,
        title: "Smile Makeover",
        description: "Comprehensive cosmetic treatment plan combining multiple procedures for your perfect smile.",
        price: "₹35,000+",
        duration: "Multiple visits",
        features: ["Complete transformation", "Digital smile preview", "Customized treatment", "Expert design"],
        category: "Cosmetic",
        href: "/book-appointment"
      },
      {
        icon: <ToothIcon className="h-6 w-6" />,
        title: "Dental Bonding",
        description: "Quick, affordable treatment to repair chips, gaps, and minor imperfections in teeth.",
        price: "₹1,500 per tooth",
        duration: "30 min",
        features: ["Single visit", "Color-matched", "Conservative approach", "Natural results"],
        category: "Cosmetic",
        href: "/book-appointment"
      }
    ]
  },
  {
    name: "Orthodontics",
    description: "Teeth straightening solutions for perfect alignment and bite correction",
    icon: <BracesIcon className="h-6 w-6" />,
    services: [
      {
        icon: <BracesIcon className="h-6 w-6" />,
        title: "Traditional Metal Braces",
        description: "Proven orthodontic treatment for comprehensive teeth straightening and bite correction.",
        price: "₹45,000",
        duration: "18-24 months",
        features: ["Most effective option", "Suitable for all ages", "Monthly adjustments", "Predictable results"],
        category: "Orthodontic",
        href: "/book-appointment"
      },
      {
        icon: <BracesIcon className="h-6 w-6" />,
        title: "Clear Aligners (Invisalign-style)",
        description: "Nearly invisible, removable aligners for discreet teeth straightening.",
        price: "₹85,000",
        duration: "12-18 months",
        features: ["Virtually invisible", "Removable", "Comfortable", "Digital treatment planning"],
        category: "Orthodontic",
        href: "/book-appointment"
      },
      {
        icon: <BracesIcon className="h-6 w-6" />,
        title: "Ceramic Braces",
        description: "Tooth-colored braces that blend with your natural teeth for a more aesthetic appearance.",
        price: "₹65,000",
        duration: "18-24 months",
        features: ["Tooth-colored brackets", "Less noticeable", "Effective treatment", "Comfortable fit"],
        category: "Orthodontic",
        href: "/book-appointment"
      }
    ]
  },
  {
    name: "Specialized Care",
    description: "Advanced treatments for specific dental conditions and age groups",
    icon: <UserIcon className="h-6 w-6" />,
    services: [
      {
        icon: <HeartIcon className="h-6 w-6" />,
        title: "Pediatric Dentistry",
        description: "Specialized dental care for children in a fun, comfortable environment with gentle techniques.",
        price: "₹600",
        duration: "30-45 min",
        features: ["Child-friendly approach", "Preventive focus", "Behavior management", "Parent education"],
        category: "Pediatric",
        href: "/book-appointment"
      },
      {
        icon: <MicroscopeIcon className="h-6 w-6" />,
        title: "Periodontal (Gum) Treatment",
        description: "Comprehensive gum disease treatment including scaling, root planing, and maintenance therapy.",
        price: "₹2,000",
        duration: "60-90 min",
        features: ["Deep cleaning", "Infection control", "Gum health restoration", "Maintenance plan"],
        category: "Periodontal",
        href: "/book-appointment"
      },
      {
        icon: <TechIcon className="h-6 w-6" />,
        title: "Wisdom Tooth Extraction",
        description: "Safe, comfortable removal of wisdom teeth using advanced surgical techniques and sedation options.",
        price: "₹3,000 per tooth",
        duration: "45-60 min",
        features: ["Pain-free procedure", "Sedation available", "Expert surgical care", "Post-op support"],
        category: "Surgical",
        href: "/book-appointment"
      },
      {
        icon: <UserIcon className="h-6 w-6" />,
        title: "Emergency Dental Care",
        description: "Immediate treatment for dental emergencies including severe pain, trauma, and urgent conditions.",
        price: "₹1,500",
        duration: "30-60 min",
        features: ["24/7 availability", "Immediate relief", "Comprehensive care", "Follow-up treatment"],
        category: "Emergency",
        href: "/book-appointment"
      }
    ]
  }
];

// Treatment benefits data
const treatmentBenefits = [
  {
    icon: <TechIcon className="h-8 w-8" />,
    title: "Advanced Technology",
    description: "State-of-the-art equipment including digital X-rays, laser dentistry, and 3D imaging for precise, comfortable treatments."
  },
  {
    icon: <ShieldIcon className="h-8 w-8" />,
    title: "Pain-Free Experience",
    description: "Modern anesthesia techniques and sedation options ensure comfortable, anxiety-free dental procedures."
  },
  {
    icon: <HeartIcon className="h-8 w-8" />,
    title: "Personalized Care",
    description: "Customized treatment plans tailored to your specific needs, budget, and oral health goals."
  },
  {
    icon: <SparklesIcon className="h-8 w-8" />,
    title: "Lasting Results",
    description: "High-quality materials and proven techniques deliver durable, beautiful results that stand the test of time."
  }
];

export default function Services() {
  const heroRef = useRef(null);
  const benefitsRef = useRef(null);
  const categoriesRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    // Hero section animation
    gsap.fromTo(".hero-content > *", { opacity: 0, y: 30 }, {
      opacity: 1,
      y: 0,
      stagger: 0.2,
      duration: 1.2,
      ease: "power2.out"
    });

    // Benefits section animation
    gsap.fromTo(benefitsRef.current?.children || [], { opacity: 0, scale: 0.8, y: 50 }, {
      opacity: 1,
      scale: 1,
      y: 0,
      stagger: 0.15,
      duration: 1,
      ease: "back.out(1.7)",
      scrollTrigger: {
        trigger: benefitsRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    // Service categories animation
    document.querySelectorAll('.service-category').forEach((category, index) => {
      gsap.fromTo(category.children, { opacity: 0, y: 50 }, {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: category,
          start: "top 80%",
          toggleActions: "play none none none"
        }
      });
    });

    // CTA section animation
    gsap.fromTo(ctaRef.current?.children || [], { opacity: 0, y: 30 }, {
      opacity: 1,
      y: 0,
      stagger: 0.1,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ctaRef.current,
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

  return (
    <main className="bg-slate-50 text-slate-800 antialiased">
      {/* --- Hero Section --- */}
      <section ref={heroRef} className="relative bg-gradient-to-br from-teal-50 via-white to-cyan-50 py-20 overflow-hidden">
        <div className="absolute top-10 left-10 text-teal-200 opacity-20 floating-icon">
          <SparklesIcon className="h-32 w-32" />
        </div>
        <div className="absolute bottom-10 right-10 text-cyan-200 opacity-20 floating-icon">
          <ToothIcon className="h-28 w-28" />
        </div>
        <div className="container mx-auto px-4 text-center hero-content">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-300 bg-teal-100 px-4 py-2 text-sm font-medium text-teal-800">
            <ShieldIcon className="h-4 w-4" />
            Comprehensive Dental Care Services
          </div>
          <h1 className="mt-6 font-serif text-4xl font-medium text-slate-900 md:text-5xl">
            Complete Dental Services
          </h1>
          <p className="mt-4 mx-auto max-w-3xl text-lg text-slate-600">
            From routine cleanings to advanced procedures, we offer comprehensive dental care 
            using the latest technology and techniques. Your oral health is our priority.
          </p>
        </div>
      </section>

      {/* --- Treatment Benefits Section --- */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-2xl font-medium text-slate-900">Why Choose Our Services?</h2>
            <p className="mt-2 text-slate-600 max-w-2xl mx-auto">
              Experience the difference that modern dentistry and compassionate care can make.
            </p>
          </div>
          <div ref={benefitsRef} className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {treatmentBenefits.map((benefit) => (
              <div key={benefit.title} className="text-center p-6 rounded-xl bg-slate-50 border border-slate-200 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
                <div className="inline-flex items-center justify-center rounded-full bg-teal-500 p-4 text-white mb-4 floating-icon">
                  {benefit.icon}
                </div>
                <h3 className="font-medium text-slate-900 mb-2">{benefit.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Service Categories --- */}
      {serviceCategories.map((category, categoryIndex) => (
        <section key={category.name} className={`py-16 ${categoryIndex % 2 === 0 ? 'bg-slate-50' : 'bg-white'}`}>
          <div className="container mx-auto px-4">
            <div className="service-category">
              <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center rounded-full bg-teal-500 p-3 text-white mb-4 floating-icon">
                  {category.icon}
                </div>
                <h2 className="font-serif text-3xl font-medium text-slate-900 mb-3">{category.name}</h2>
                <p className="text-slate-600 max-w-2xl mx-auto">{category.description}.</p>
              </div>
              
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {category.services.map((service) => (
                  <ServiceCard key={service.title} {...service} />
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* --- Service Statistics --- */}
      <section className="bg-gradient-to-r from-teal-500 to-cyan-600 py-16 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-medium mb-4">Our Track Record</h2>
            <p className="text-teal-100 max-w-2xl mx-auto">
              Numbers that reflect our commitment to excellence in dental care.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-4">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">15,000+</div>
              <div className="text-teal-100">Happy Patients Served</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-teal-100">Different Procedures</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-teal-100">Patient Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">14</div>
              <div className="text-teal-100">Years of Excellence</div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Insurance & Payment Info --- */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-2xl font-medium text-slate-900 mb-4">Insurance & Payment Options</h2>
            <p className="text-slate-600 mb-8">
              We make quality dental care accessible with flexible payment solutions.
            </p>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="p-6 rounded-xl border border-slate-200 bg-slate-50">
                <ShieldIcon className="h-8 w-8 text-teal-500 mx-auto mb-3" />
                <h3 className="font-medium text-slate-900 mb-2">Insurance Accepted</h3>
                <p className="text-sm text-slate-600">Most major dental insurance plans accepted. We'll help maximize your benefits.</p>
              </div>
              <div className="p-6 rounded-xl border border-slate-200 bg-slate-50">
                <TechIcon className="h-8 w-8 text-teal-500 mx-auto mb-3" />
                <h3 className="font-medium text-slate-900 mb-2">Flexible Payment Plans</h3>
                <p className="text-sm text-slate-600">Interest-free payment plans available for major treatments. No hidden fees.</p>
              </div>
              <div className="p-6 rounded-xl border border-slate-200 bg-slate-50">
                <SparklesIcon className="h-8 w-8 text-teal-500 mx-auto mb-3" />
                <h3 className="font-medium text-slate-900 mb-2">Special Offers</h3>
                <p className="text-sm text-slate-600">Regular promotions on cosmetic treatments and family packages.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA Section --- */}
      <section ref={ctaRef} className="bg-slate-50 py-16">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden rounded-2xl bg-slate-800 p-8 text-center shadow-xl sm:p-16">
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-cyan-600 opacity-90"></div>
            <div className="relative z-10">
              <h3 className="font-serif text-3xl font-medium text-white md:text-4xl">
                Ready to Transform Your Smile?
              </h3>
              <p className="mt-4 mx-auto max-w-xl text-lg text-white/90">
                Schedule your consultation today and discover how our comprehensive dental services 
                can improve your oral health and confidence.
              </p>
              <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <a href="/book-appointment" className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-teal-600 shadow-lg transition-transform duration-200 hover:scale-105">
                  Schedule Consultation
                </a>
                <a href="/contact" className="inline-flex items-center justify-center rounded-full border border-white/50 bg-transparent px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/10">
                  Ask a Question
                </a>
              </div>
              <div className="mt-6 text-sm text-white/80">
                <span className="inline-flex items-center gap-1">
                  <ShieldIcon className="h-4 w-4" />
                  Free consultation for new patients
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Additional Services Notice --- */}
      <section className="bg-white py-12 border-t border-slate-200">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h3 className="font-medium text-slate-900 mb-2">Need Something Else?</h3>
            <p className="text-slate-600 mb-4">
              This is a selection of our most popular services. We offer many additional treatments 
              and specialized procedures.
            </p>
            <a href="/contact" className="inline-flex items-center text-teal-600 font-medium hover:text-teal-700 transition-colors">
              Contact our team for a complete list of services
              <span className="ml-1">→</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
