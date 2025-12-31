import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// --- ENHANCED SERVICE CARD COMPONENT ---
const ServiceCard = ({ icon, title, description, price, duration, features, href }) => (
  <div className="group block rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-teal-300">
    <div className="flex items-start justify-between mb-4">
      <div className="text-teal-500 transition-all duration-300 group-hover:text-teal-600 group-hover:scale-110">
        {icon}
      </div>
      {price && (
        <span className="inline-block rounded-full bg-teal-100 px-3 py-1 text-xs font-medium text-teal-800">
          {price}
        </span>
      )}
    </div>
    <h3 className="font-serif text-xl font-medium text-slate-900 mb-2">{title}</h3>
    <p className="text-slate-600 mb-4 leading-relaxed">{description}</p>
    
    {duration && (
      <p className="text-sm text-slate-500 mb-4">Duration: {duration}</p>
    )}
    
    {features && (
      <ul className="mb-4 space-y-1">
        {features.slice(0, 3).map((feature, index) => (
          <li key={index} className="text-sm text-slate-600 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-teal-500"></div>
            {feature}
          </li>
        ))}
      </ul>
    )}
    
    <a href={href} className="inline-flex items-center text-sm font-semibold text-teal-600 transition-all duration-300 group-hover:text-teal-700 group-hover:translate-x-1">
      Learn More <span className="ml-1">→</span>
    </a>
  </div>
);

// --- ENHANCED ICONS ---
const ToothIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.73,12.27a1,1,0,0,0-1.42-1.42L15.6,11.56a.69.69,0,0,1-.28-.35l-.73-2a1,1,0,0,0-1.9,0l-.73,2a.69.69,0,0,1-.28.35L11,10.85a1,1,0,0,0-1.42,1.42l.71.71a.72.72,0,0,1,.28.53v1.84a3,3,0,0,0,3,3h0a3,3,0,0,0,3-3V13.51a.72.72,0,0,1,.28-.53Z"/>
  </svg>
);

const MicroscopeIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 18h8"/><path d="M3 22h18"/><path d="M6 14v-2c0-3.3 2.7-6 6-6v0c3.3 0 6 2.7 6 6v2"/><path d="M12 14a2 2 0 100-4 2 2 0 000 4z"/>
  </svg>
);

const SparklesIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2l2.3 7.1H22l-6 4.4 2.3 7.1L12 16l-6.3 4.6 2.3-7.1-6-4.4h7.7L12 2z"/>
  </svg>
);

const ShieldIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L3 5v6c0 5.6 3.8 10.7 9 12 5.2-1.3 9-6.4 9-12V5l-9-3z"/>
  </svg>
);

const TechIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.3 21a2 2 0 002.1-1.6l.8-4.3a2 2 0 011.6-2.1l4.3-.8a2 2 0 001.6-2.1l-1.6-8.5a2 2 0 00-2-1.6L4.2 1.5a2 2 0 00-1.6 2l1.6 8.5a2 2 0 002.1 1.6l4.3.8a2 2 0 011.6 2.1z"/>
  </svg>
);

const HeartIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
  </svg>
);

const AwardIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  </svg>
);

const CalendarIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM5 19V8h14v11H5z"/>
  </svg>
);

const PhoneIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
  </svg>
);

// --- ENHANCED DATA CONSTANTS ---
const heroFeatures = [
  { icon: <HeartIcon className="h-4 w-4" aria-hidden="true" />, text: "Gentle, Compassionate Care" },
  { icon: <TechIcon className="h-4 w-4" aria-hidden="true" />, text: "Advanced Technology" },
  { icon: <ShieldIcon className="h-4 w-4" aria-hidden="true" />, text: "Safety & Hygiene First" },
  { icon: <AwardIcon className="h-4 w-4" aria-hidden="true" />, text: "Award-Winning Practice" }
];

const whyChooseUsFeatures = [
  {
    icon: <ShieldIcon className="h-6 w-6" />,
    title: "15+ Years Experience",
    description: "Trusted by over 15,000 families across Ghaziabad and surrounding areas"
  },
  {
    icon: <TechIcon className="h-6 w-6" />,
    title: "Latest Technology",
    description: "State-of-the-art equipment for precise, comfortable treatments"
  },
  {
    icon: <HeartIcon className="h-6 w-6" />,
    title: "Patient-First Approach", 
    description: "Personalized care plans tailored to your unique needs and budget"
  },
  {
    icon: <AwardIcon className="h-6 w-6" />,
    title: "98% Satisfaction Rate",
    description: "Consistently rated as the best dental practice in Ghaziabad"
  }
];

const services = [
  { 
    icon: <SparklesIcon className="h-6 w-6" />, 
    title: "Teeth Whitening & Cosmetic Care", 
    description: "Professional whitening and smile makeovers using advanced techniques for natural-looking results.",
    price: "₹2,500+",
    duration: "60 minutes",
    features: ["Up to 8 shades whiter", "Sensitivity-free process", "Immediate results", "Long-lasting effects"],
    href: "/services/cosmetic" 
  },
  { 
    icon: <ToothIcon className="h-6 w-6" />, 
    title: "Painless Root Canal Therapy", 
    description: "Advanced endodontic treatment with laser-assisted techniques ensuring comfortable, anxiety-free experience.",
    price: "₹3,500+",
    duration: "90 minutes", 
    features: ["Laser-assisted treatment", "98% success rate", "Single visit option", "Pain-free procedure"],
    href: "/services/root-canal" 
  },
  { 
    icon: <MicroscopeIcon className="h-6 w-6" />, 
    title: "Complete Smile Makeovers", 
    description: "Comprehensive smile transformation combining multiple treatments for your perfect, natural-looking smile.",
    price: "₹35,000+",
    duration: "Multiple visits",
    features: ["Digital smile preview", "Custom treatment plan", "Expert design", "Complete transformation"],
    href: "/services/smile-makeover" 
  }
];

const testimonials = [
  { 
    name: "Anil Sharma, Ghaziabad", 
    initial: "AS", 
    text: "The most professional and caring dental clinic in Ghaziabad. My smile has never looked better!",
    rating: 5,
    treatment: "Smile Makeover"
  },
  { 
    name: "Priya Singh, Indirapuram", 
    initial: "PS", 
    text: "Dr. Gupta's team is simply the best. They made my son's first visit so comfortable. Highly recommend!",
    rating: 5,
    treatment: "Pediatric Care" 
  },
  { 
    name: "Rahul Kumar, Vaishali", 
    initial: "RK", 
    text: "Clear communication and zero pressure. The results were perfect. This is my go-to dentist now.",
    rating: 5,
    treatment: "Dental Implants"
  },
  { 
    name: "Suman Bhati, Noida", 
    initial: "SB", 
    text: "The technology they use is top-notch. It made the whole process faster and pain-free. Thank you!",
    rating: 5,
    treatment: "Root Canal"
  },
  { 
    name: "Aditya Jain, Kaushambi", 
    initial: "AJ", 
    text: "I used to be terrified of the dentist, but this clinic has completely changed my perspective. Their gentle approach is a game-changer.",
    rating: 5,
    treatment: "Teeth Cleaning"
  }
];

const technologies = [
  { name: "iTero® Digital Scanning", description: "3D digital impressions for perfect fit" },
  { name: "Low‑Dose CBCT Imaging", description: "Detailed 3D X-rays with minimal radiation" },
  { name: "Soft-Tissue Laser Therapy", description: "Painless, precision gum treatments" },
  { name: "Digital Treatment Planning", description: "Visualize your results before treatment" }
];

const emergencyServices = [
  "24/7 Emergency Hotline: +91 9876543299",
  "Same-day urgent appointments",  
  "Pain relief within 30 minutes",
  "Insurance-friendly emergency care"
];

export default function Index() {
  const introRef = useRef(null);
  const servicesRef = useRef(null);
  const techRef = useRef(null);
  const whyChooseRef = useRef(null);
  const testimonialsRef = useRef(null);
  const emergencyRef = useRef(null);

  useEffect(() => {
    // Hero section enhanced animation
    gsap.fromTo(".hero-content > *", { opacity: 0, y: 30 }, {
      opacity: 1,
      y: 0,
      stagger: 0.2,
      duration: 1.2,
      ease: "power2.out"
    });

    // Hero features floating animation
    gsap.to(".hero-feature", {
      y: -5,
      duration: 2,
      ease: "power1.inOut",
      repeat: -1,
      yoyo: true,
      stagger: 0.3
    });

    // Why Choose Us animation
    gsap.fromTo(whyChooseRef.current?.children || [], { opacity: 0, scale: 0.8, y: 50 }, {
      opacity: 1,
      scale: 1,
      y: 0,
      stagger: 0.15,
      duration: 1,
      ease: "back.out(1.7)",
      scrollTrigger: {
        trigger: whyChooseRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    // Intro section animation
    gsap.fromTo(introRef.current?.children || [], { opacity: 0, x: -50 }, {
      opacity: 1,
      x: 0,
      stagger: 0.2,
      duration: 1.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: introRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    // Services animation
    gsap.fromTo(servicesRef.current?.children || [], { opacity: 0, y: 50, rotateY: 15 }, {
      opacity: 1,
      y: 0,
      rotateY: 0,
      stagger: 0.2,
      duration: 1.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: servicesRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    // Technology section animation
    gsap.fromTo(techRef.current?.children || [], { opacity: 0, scale: 0.9, y: 30 }, {
      opacity: 1,
      scale: 1,
      y: 0,
      stagger: 0.1,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: techRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    // Testimonials reveal animation
    gsap.fromTo(".testimonial-card", { opacity: 0, y: 30 }, {
      opacity: 1,
      y: 0,
      stagger: 0.1,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: testimonialsRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    // Emergency section animation
    gsap.fromTo(emergencyRef.current?.children || [], { opacity: 0, x: 30 }, {
      opacity: 1,
      x: 0,
      stagger: 0.1,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: emergencyRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

  }, []);

  return (
    <main className="bg-slate-50 text-slate-800 antialiased">
      {/* --- Enhanced Hero Section --- */}
      <section className="relative flex min-h-[85vh] items-center bg-cover bg-center py-20 overflow-hidden" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2940&auto=format&fit=crop')" }}>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/50 to-transparent" aria-hidden="true" />
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-20 text-white/10">
          <SparklesIcon className="h-32 w-32 hero-feature" />
        </div>
        <div className="absolute bottom-20 right-20 text-white/10">
          <ToothIcon className="h-28 w-28 hero-feature" />
        </div>
        
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 text-center text-white hero-content">
          <div className="flex flex-wrap justify-center gap-4 mb-6">
            {heroFeatures.map((feature, index) => (
              <div key={index} className="hero-feature inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur-sm">
                <div className="text-teal-400">{feature.icon}</div>
                {feature.text}
              </div>
            ))}
          </div>
          
          <h1 className="font-serif text-5xl font-medium leading-tight tracking-tight md:text-7xl lg:text-8xl">
            Ghaziabad's Premier Destination for a 
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400">
              Healthier Smile
            </span>
          </h1>
          
          <p className="mt-8 mx-auto max-w-3xl text-xl leading-relaxed text-white/90">
            At DentalPerfect, we combine advanced dental technology with a gentle, patient-first approach to create a truly redefined dental experience. Trusted by over <strong>15,000 families</strong> across Ghaziabad, Indirapuram, and Vaishali .
          </p>
          
          <div className="mt-12 flex flex-col items-center gap-6 sm:flex-row sm:justify-center">
            <a href="/book-appointment" className="group inline-flex items-center justify-center rounded-full bg-gradient-to-r from-teal-500 to-cyan-600 px-10 py-4 text-lg font-semibold text-white shadow-2xl transition-all duration-200 hover:-translate-y-2 hover:shadow-3xl">
              <CalendarIcon className="mr-3 h-5 w-5" />
              Book Your Appointment
              <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a href="tel:+919876543210" className="group inline-flex items-center justify-center rounded-full border border-white/50 bg-transparent px-10 py-4 text-lg font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/10 hover:-translate-y-1">
              <PhoneIcon className="mr-3 h-5 w-5" />
              Call Now: +91 9876543210
            </a>
          </div>
          
          <div className="mt-8 text-sm text-white/70">
            <span className="inline-flex items-center gap-2">
              <ShieldIcon className="h-4 w-4" />
              Free consultation for new patients • Same-day emergency appointments available
            </span>
          </div>
        </div>
      </section>

      {/* --- Why Choose Us Section --- */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-medium text-slate-900">Why 15,000+ Families Choose DentalPerfect</h2>
            <p className="mt-4 mx-auto max-w-3xl text-lg text-slate-600">
              We've earned the trust of our community through exceptional care, advanced technology, and a commitment to your comfort.
            </p>
          </div>
          <div ref={whyChooseRef} className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {whyChooseUsFeatures.map((feature, index) => (
              <div key={index} className="group text-center p-8 rounded-xl bg-slate-50 border border-slate-200 transition-all duration-300 hover:shadow-lg hover:-translate-y-2 hover:bg-white hover:border-teal-300">
                <div className="inline-flex items-center justify-center rounded-full bg-teal-500 p-4 text-white mb-6 group-hover:bg-teal-600 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="font-serif text-xl font-medium text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Our Specialised Services --- */}
      <section className="bg-slate-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-medium text-slate-900">Our Specialised Services</h2>
            <p className="mt-4 mx-auto max-w-3xl text-lg text-slate-600">
              From essential preventive care to life-changing smile makeovers, our expert team delivers exceptional results.
            </p>
          </div>
          <div ref={servicesRef} className="grid gap-8 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
          <div className="text-center mt-12">
            <a href="/services" className="inline-flex items-center justify-center rounded-full bg-teal-500 px-8 py-3 text-white font-medium shadow-lg transition-all duration-200 hover:bg-teal-600 hover:-translate-y-1 hover:shadow-xl">
              View All Services
              <span className="ml-2">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* --- Enhanced Testimonials Section --- */}
      <section ref={testimonialsRef} className="bg-white py-20 overflow-x-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-medium text-slate-900">Hear From Our Happy Patients</h2>
            <p className="mt-4 mx-auto max-w-3xl text-lg text-slate-600">
              Real stories from people we've been proud to serve. Their happiness is our biggest reward.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-teal-100 px-4 py-2 text-sm font-medium text-teal-800">
              <AwardIcon className="h-4 w-4" />
              98% Patient Satisfaction Rate
            </div>
          </div>
        </div>
        
        <div className="group mt-8 flex gap-6" aria-hidden="true">
          <div className="flex animate-marquee items-stretch gap-6 group-hover:[animation-play-state:paused]">
            {[...testimonials, ...testimonials].map((t, i) => (
              <div key={`${t.name}-${i}`} className="testimonial-card flex w-80 flex-shrink-0 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-6 shadow-sm sm:w-96 hover:shadow-md transition-shadow">
                <div>
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, starIndex) => (
                      <SparklesIcon key={starIndex} className="h-4 w-4 text-yellow-400" />
                    ))}
                  </div>
                  <blockquote className="flex-grow">
                    <p className="text-lg text-slate-700">"{t.text}"</p>
                  </blockquote>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-500 font-semibold text-white">
                        {t.initial}
                      </div>
                      <div>
                        <cite className="not-italic font-medium text-slate-900 block">{t.name}</cite>
                        <span className="text-xs text-slate-500">{t.treatment}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Advanced Technology Section --- */}
      <section className="bg-slate-50 py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-serif text-4xl font-medium text-slate-900 lg:text-5xl">
                Advanced Technology for Your Comfort
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-slate-600">
                We invest in state-of-the-art dental technology to ensure your treatments are precise, efficient, and completely comfortable. 
                Experience the difference that modern dentistry can make .
              </p>
              <div className="mt-8">
                <a href="/about" className="inline-flex items-center gap-2 text-teal-600 font-medium hover:text-teal-700 transition-colors">
                  Learn more about our technology
                  <span>→</span>
                </a>
              </div>
            </div>
            <div ref={techRef} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {technologies.map((tech, index) => (
                <div key={tech.name} className="rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-teal-300">
                  <div className="mb-3">
                    <TechIcon className="h-8 w-8 text-teal-500 mx-auto" />
                  </div>
                  <h3 className="font-medium text-slate-900 mb-2">{tech.name}</h3>
                  <p className="text-sm text-slate-600">{tech.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- Emergency Care Section --- */}
      <section className="bg-gradient-to-r from-red-500 to-orange-500 py-16 text-white">
        <div className="container mx-auto px-4">
          <div ref={emergencyRef} className="text-center">
            <h2 className="font-serif text-3xl font-medium mb-4">24/7 Emergency Dental Care</h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Dental emergencies don't wait for office hours. We're here when you need us most .
            </p>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
              {emergencyServices.map((service, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <ShieldIcon className="h-4 w-4 text-orange-200 flex-shrink-0" />
                  {service}
                </div>
              ))}
            </div>
            <a 
              href="tel:+919876543299" 
              className="inline-flex items-center justify-center rounded-full bg-white text-red-600 px-8 py-3 font-semibold shadow-lg transition-all duration-200 hover:shadow-xl hover:scale-105"
            >
              <PhoneIcon className="mr-2 h-5 w-5" />
              Call Emergency: +91 9876543299
            </a>
          </div>
        </div>
      </section>

      {/* --- Enhanced Final CTA Section --- */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden rounded-3xl bg-slate-800 p-12 text-center shadow-2xl lg:p-20">
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-cyan-600 opacity-90" aria-hidden="true"></div>
            <div className="relative z-10">
              <h3 className="font-serif text-4xl font-medium text-white lg:text-5xl">
                Ready to Transform Your Smile?
              </h3>
              <p className="mt-6 mx-auto max-w-2xl text-xl text-white/90 leading-relaxed">
                Join the thousands of happy patients who've made us their trusted dental care partner. 
                Your journey to perfect oral health starts with a simple appointment.
              </p>
              
              <div className="mt-12 flex flex-col items-center gap-6 sm:flex-row sm:justify-center">
                <a href="/book-appointment" className="group inline-flex items-center justify-center rounded-full bg-white px-10 py-4 text-lg font-semibold text-teal-600 shadow-2xl transition-all duration-200 hover:shadow-3xl hover:scale-105">
                  <CalendarIcon className="mr-3 h-5 w-5" />
                  Book Free Consultation
                  <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
                </a>
                <a href="/contact" className="group inline-flex items-center justify-center rounded-full border border-white/50 bg-transparent px-10 py-4 text-lg font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/10 hover:-translate-y-1">
                  Get In Touch
                </a>
              </div>
              
              <div className="mt-8 flex flex-col items-center gap-4 text-sm text-white/80 sm:flex-row sm:justify-center">
                <span className="flex items-center gap-2">
                  <ShieldIcon className="h-4 w-4" />
                  Free consultation for new patients
                </span>
                <span className="hidden sm:block">•</span>
                <span className="flex items-center gap-2">
                  <AwardIcon className="h-4 w-4" />
                  98% patient satisfaction rate
                </span>
                <span className="hidden sm:block">•</span>
                <span className="flex items-center gap-2">
                  <HeartIcon className="h-4 w-4" />
                  15,000+ happy patients
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
