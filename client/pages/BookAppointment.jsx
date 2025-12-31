import React, { useEffect, useRef, useMemo, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// --- PLACEHOLDER ICONS ---
const CalendarIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM5 19V8h14v11H5z"/>
    <path d="M7 10h5v5H7z"/>
  </svg>
);

const ClockIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12,6 12,12 16,14"/>
  </svg>
);

const UserIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
  </svg>
);

const CheckCircleIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
  </svg>
);

const ShieldIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L3 5v6c0 5.6 3.8 10.7 9 12 5.2-1.3 9-6.4 9-12V5l-9-3z"/>
  </svg>
);

const PhoneIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
  </svg>
);

// Enhanced service data with more details
const SERVICES = [
  { 
    id: "consultation", 
    name: "New Patient Consultation", 
    duration: 60, 
    price: "₹500",
    description: "Comprehensive oral examination, X-rays, and treatment planning",
    icon: <UserIcon className="h-5 w-5" />
  },
  { 
    id: "cleaning", 
    name: "Routine Cleaning & Checkup", 
    duration: 45, 
    price: "₹800",
    description: "Professional cleaning, polishing, and preventive care",
    icon: <CheckCircleIcon className="h-5 w-5" />
  },
  { 
    id: "cosmetic", 
    name: "Cosmetic Consultation", 
    duration: 30, 
    price: "Free",
    description: "Smile assessment and cosmetic treatment options",
    icon: <CalendarIcon className="h-5 w-5" />
  },
  { 
    id: "emergency", 
    name: "Emergency Treatment", 
    duration: 30, 
    price: "₹1000",
    description: "Urgent dental care for pain relief and immediate treatment",
    icon: <PhoneIcon className="h-5 w-5" />
  },
  { 
    id: "root-canal", 
    name: "Root Canal Therapy", 
    duration: 90, 
    price: "₹3500",
    description: "Advanced endodontic treatment with modern techniques",
    icon: <ShieldIcon className="h-5 w-5" />
  },
  { 
    id: "teeth-whitening", 
    name: "Professional Teeth Whitening", 
    duration: 60, 
    price: "₹2500",
    description: "Safe, effective whitening for a brighter smile",
    icon: <CheckCircleIcon className="h-5 w-5" />
  }
];

// Enhanced benefits data
const bookingBenefits = [
  {
    icon: <CalendarIcon className="h-6 w-6" />,
    title: "24/7 Online Booking",
    description: "Schedule appointments anytime, anywhere at your convenience"
  },
  {
    icon: <ClockIcon className="h-6 w-6" />,
    title: "Real-time Availability",
    description: "See live appointment slots and avoid scheduling conflicts"
  },
  {
    icon: <CheckCircleIcon className="h-6 w-6" />,
    title: "Instant Confirmation",
    description: "Get immediate booking confirmation with appointment details"
  },
  {
    icon: <ShieldIcon className="h-6 w-6" />,
    title: "Secure & Private",
    description: "HIPAA-compliant booking system protects your information"
  }
];

// Time slot generation based on service duration
function generateTimeSlots(duration) {
  const slots = [];
  const startHour = 9;
  const endHour = 18;
  const interval = Math.max(30, duration);
  
  for (let hour = startHour; hour < endHour; hour++) {
    for (let minute = 0; minute < 60; minute += interval) {
      if (hour === endHour - 1 && minute + duration > 60) break;
      const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
      const displayTime = new Date(`2024-01-01T${time}`).toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      });
      slots.push(displayTime);
    }
  }
  return slots;
}

function addDays(date, n) {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
}

function formatDate(d) {
  return d.toLocaleDateString('en-IN', { weekday: "short", month: "short", day: "numeric" });
}

function formatLongDate(d) {
  return d.toLocaleDateString('en-IN', { 
    weekday: "long", 
    year: "numeric", 
    month: "long", 
    day: "numeric" 
  });
}

export default function BookAppointment() {
  const [step, setStep] = useState(1);
  const [service, setService] = useState(SERVICES[0].id);
  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState("");
  const [details, setDetails] = useState({ 
    name: "", 
    phone: "", 
    email: "", 
    age: "",
    gender: "",
    chiefComplaint: "",
    previousDentist: "",
    insurance: ""
  });

  const heroRef = useRef(null);
  const benefitsRef = useRef(null);
  const formRef = useRef(null);
  const confirmationRef = useRef(null);

  const selectedService = SERVICES.find(s => s.id === service);
  const timeSlots = useMemo(() => 
    generateTimeSlots(selectedService?.duration || 30), 
    [selectedService]
  );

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

    // Form steps animation
    gsap.fromTo(".form-step", { opacity: 0, x: 50 }, {
      opacity: 1,
      x: 0,
      stagger: 0.1,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: formRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    // Floating animation for icons
    gsap.to(".floating-icon", {
      y: -5,
      duration: 2,
      ease: "power1.inOut",
      repeat: -1,
      yoyo: true,
      stagger: 0.3
    });

  }, []);

  // Step transition animation
  useEffect(() => {
    if (step > 1) {
      gsap.fromTo(".step-transition", { opacity: 0, scale: 0.9 }, {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        ease: "back.out(1.7)"
      });
    }
  }, [step]);

  const nextStep = () => {
    gsap.to(".current-step", {
      opacity: 0,
      x: -30,
      duration: 0.3,
      onComplete: () => {
        setStep(step + 1);
        gsap.fromTo(".current-step", { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.3 });
      }
    });
  };

  return (
    <main className="bg-slate-50 text-slate-800 antialiased">
      {/* --- Hero Section --- */}
      <section ref={heroRef} className="relative bg-gradient-to-br from-teal-50 via-white to-cyan-50 py-16 overflow-hidden">
        <div className="absolute top-10 right-10 text-teal-200 opacity-20 floating-icon">
          <CalendarIcon className="h-32 w-32" />
        </div>
        <div className="absolute bottom-10 left-10 text-cyan-200 opacity-20 floating-icon">
          <ClockIcon className="h-28 w-28" />
        </div>
        <div className="container mx-auto px-4 text-center hero-content">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-300 bg-teal-100 px-4 py-2 text-sm font-medium text-teal-800">
            <ShieldIcon className="h-4 w-4" />
            Secure Online Booking Available 24/7
          </div>
          <h1 className="mt-6 font-serif text-4xl font-medium text-slate-900 md:text-5xl">
            Book Your Appointment
          </h1>
          <p className="mt-4 mx-auto max-w-2xl text-lg text-slate-600">
            Schedule your dental care at DentalPerfect with our easy, secure online booking system. 
            Choose your preferred time and let us take care of the rest.
          </p>
        </div>
      </section>

      {/* --- Benefits Section --- */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="font-serif text-2xl font-medium text-slate-900">Why Book Online?</h2>
            <p className="mt-2 text-slate-600">Experience the convenience of modern appointment scheduling.</p>
          </div>
          <div ref={benefitsRef} className="grid gap-6 md:grid-cols-4">
            {bookingBenefits.map((benefit) => (
              <div key={benefit.title} className="text-center p-4 rounded-lg bg-slate-50 border border-slate-200 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
                <div className="inline-flex items-center justify-center rounded-full bg-teal-500 p-3 text-white mb-3 floating-icon">
                  {benefit.icon}
                </div>
                <h3 className="font-medium text-slate-900 mb-2">{benefit.title}</h3>
                <p className="text-sm text-slate-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Booking Form Section --- */}
      <section ref={formRef} className="bg-slate-50 py-16">
        <div className="container mx-auto px-4">
          {/* Progress Bar */}
          <div className="mb-8 max-w-2xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              {[1, 2, 3, 4].map((stepNumber) => (
                <div key={stepNumber} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300 ${
                    stepNumber <= step 
                      ? 'bg-teal-500 text-white' 
                      : 'bg-slate-200 text-slate-500'
                  }`}>
                    {stepNumber < step ? <CheckCircleIcon className="h-4 w-4" /> : stepNumber}
                  </div>
                  {stepNumber < 4 && (
                    <div className={`w-16 h-1 mx-2 transition-all duration-300 ${
                      stepNumber < step ? 'bg-teal-500' : 'bg-slate-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>
            <div className="text-center text-sm text-slate-600">
              Step {step} of 4: {
                step === 1 ? "Select Service" :
                step === 2 ? "Choose Date & Time" :
                step === 3 ? "Your Information" :
                "Confirm Booking"
              }
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Step 1: Service Selection */}
            {step === 1 && (
              <div className="form-step current-step">
                <div className="text-center mb-8">
                  <h2 className="font-serif text-2xl font-medium text-slate-900 mb-2">Select Your Service</h2>
                  <p className="text-slate-600">Choose the dental service you need.</p>
                </div>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {SERVICES.map((s) => (
                    <label key={s.id} className={`block rounded-xl border-2 cursor-pointer transition-all duration-300 hover:shadow-md hover:-translate-y-1 ${
                      service === s.id 
                        ? 'border-teal-500 bg-teal-50' 
                        : 'border-slate-200 bg-white hover:border-teal-300'
                    }`}>
                      <input 
                        type="radio" 
                        name="service" 
                        value={s.id} 
                        checked={service === s.id} 
                        onChange={(e) => setService(e.target.value)}
                        className="sr-only"
                      />
                      <div className="p-6">
                        <div className="flex items-center gap-3 mb-3">
                          <div className={`text-teal-500 ${service === s.id ? 'text-teal-600' : ''}`}>
                            {s.icon}
                          </div>
                          <h3 className="font-medium text-slate-900">{s.name}</h3>
                        </div>
                        <p className="text-sm text-slate-600 mb-3">{s.description}</p>
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-slate-500">{s.duration} minutes</span>
                          <span className="font-medium text-teal-600">{s.price}</span>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
                <div className="text-center mt-8">
                  <button 
                    className="inline-flex items-center justify-center rounded-full bg-teal-500 px-8 py-3 text-white font-medium shadow-lg transition-all duration-200 hover:bg-teal-600 hover:-translate-y-1 hover:shadow-xl"
                    onClick={nextStep}
                  >
                    Continue to Date & Time
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Date & Time Selection */}
            {step === 2 && (
              <div className="form-step step-transition current-step">
                <div className="text-center mb-8">
                  <h2 className="font-serif text-2xl font-medium text-slate-900 mb-2">Choose Date & Time</h2>
                  <p className="text-slate-600">Select your preferred appointment slot.</p>
                  <div className="mt-2 text-sm text-teal-600">
                    Selected: {selectedService?.name} ({selectedService?.duration} min)
                  </div>
                </div>

                <div className="grid gap-8 md:grid-cols-2">
                  {/* Date Selection */}
                  <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                    <h3 className="font-medium text-slate-900 mb-4 flex items-center gap-2">
                      <CalendarIcon className="h-5 w-5 text-teal-500" />
                      Select Date
                    </h3>
                    <div className="grid grid-cols-3 gap-2">
                      {Array.from({ length: 14 }).map((_, i) => {
                        const d = addDays(new Date(), i);
                        const isToday = i === 0;
                        const isSelected = d.toDateString() === date.toDateString();
                        const dayName = d.toLocaleDateString('en-IN', { weekday: 'short' });
                        const dayNum = d.getDate();
                        
                        return (
                          <button 
                            key={i} 
                            onClick={() => setDate(d)} 
                            className={`p-3 rounded-lg border text-center transition-all duration-200 hover:shadow-md ${
                              isSelected 
                                ? "bg-teal-500 text-white border-teal-500" 
                                : "bg-white text-slate-700 border-slate-200 hover:border-teal-300"
                            }`}
                          >
                            <div className="text-xs">{dayName}</div>
                            <div className="text-lg font-medium">{dayNum}</div>
                            {isToday && <div className="text-xs text-teal-400">Today</div>}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Time Selection */}
                  <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                    <h3 className="font-medium text-slate-900 mb-4 flex items-center gap-2">
                      <ClockIcon className="h-5 w-5 text-teal-500" />
                      Available Times
                    </h3>
                    <div className="grid grid-cols-2 gap-2 max-h-80 overflow-y-auto">
                      {timeSlots.map((t) => (
                        <button 
                          key={t} 
                          onClick={() => setTime(t)} 
                          className={`p-2 rounded-md border text-sm font-medium transition-all duration-200 hover:shadow-sm ${
                            time === t 
                              ? "bg-teal-500 text-white border-teal-500" 
                              : "bg-white text-slate-700 border-slate-200 hover:border-teal-300"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="text-center mt-8">
                  <button 
                    className="inline-flex items-center justify-center rounded-full bg-teal-500 px-8 py-3 text-white font-medium shadow-lg transition-all duration-200 hover:bg-teal-600 hover:-translate-y-1 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={nextStep}
                    disabled={!time}
                  >
                    Continue to Your Information
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Patient Information */}
            {step === 3 && (
              <div className="form-step step-transition current-step">
                <div className="text-center mb-8">
                  <h2 className="font-serif text-2xl font-medium text-slate-900 mb-2">Your Information</h2>
                  <p className="text-slate-600">Please provide your details for the appointment.</p>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm max-w-2xl mx-auto">
                  <div className="grid gap-6">
                    {/* Basic Information */}
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Full Name *</label>
                        <input 
                          className="w-full h-12 rounded-lg border border-slate-300 bg-white px-4 text-slate-900 placeholder-slate-500 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-colors" 
                          placeholder="Enter your full name" 
                          value={details.name} 
                          onChange={(e) => setDetails({ ...details, name: e.target.value })} 
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number *</label>
                        <input 
                          className="w-full h-12 rounded-lg border border-slate-300 bg-white px-4 text-slate-900 placeholder-slate-500 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-colors" 
                          placeholder="Enter your phone number" 
                          value={details.phone} 
                          onChange={(e) => setDetails({ ...details, phone: e.target.value })} 
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Email Address *</label>
                        <input 
                          type="email"
                          className="w-full h-12 rounded-lg border border-slate-300 bg-white px-4 text-slate-900 placeholder-slate-500 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-colors" 
                          placeholder="Enter your email" 
                          value={details.email} 
                          onChange={(e) => setDetails({ ...details, email: e.target.value })} 
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Age</label>
                        <input 
                          type="number"
                          className="w-full h-12 rounded-lg border border-slate-300 bg-white px-4 text-slate-900 placeholder-slate-500 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-colors" 
                          placeholder="Your age" 
                          value={details.age} 
                          onChange={(e) => setDetails({ ...details, age: e.target.value })} 
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Gender</label>
                      <select 
                        className="w-full h-12 rounded-lg border border-slate-300 bg-white px-4 text-slate-900 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-colors"
                        value={details.gender} 
                        onChange={(e) => setDetails({ ...details, gender: e.target.value })}
                      >
                        <option value="">Select gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Chief Complaint</label>
                      <textarea 
                        className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder-slate-500 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-colors resize-none" 
                        rows="3"
                        placeholder="Briefly describe your dental concern or reason for visit" 
                        value={details.chiefComplaint} 
                        onChange={(e) => setDetails({ ...details, chiefComplaint: e.target.value })} 
                      />
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Previous Dentist</label>
                        <input 
                          className="w-full h-12 rounded-lg border border-slate-300 bg-white px-4 text-slate-900 placeholder-slate-500 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-colors" 
                          placeholder="Previous dentist name (optional)" 
                          value={details.previousDentist} 
                          onChange={(e) => setDetails({ ...details, previousDentist: e.target.value })} 
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Insurance</label>
                        <input 
                          className="w-full h-12 rounded-lg border border-slate-300 bg-white px-4 text-slate-900 placeholder-slate-500 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-colors" 
                          placeholder="Insurance provider (optional)" 
                          value={details.insurance} 
                          onChange={(e) => setDetails({ ...details, insurance: e.target.value })} 
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-center mt-8">
                  <button 
                    className="inline-flex items-center justify-center rounded-full bg-teal-500 px-8 py-3 text-white font-medium shadow-lg transition-all duration-200 hover:bg-teal-600 hover:-translate-y-1 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={nextStep}
                    disabled={!details.name || !details.email || !details.phone}
                  >
                    Review Appointment
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Confirmation */}
            {step === 4 && (
              <div ref={confirmationRef} className="form-step step-transition current-step">
                <div className="text-center mb-8">
                  <h2 className="font-serif text-2xl font-medium text-slate-900 mb-2">Confirm Your Appointment</h2>
                  <p className="text-slate-600">Please review your appointment details before confirming.</p>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm max-w-2xl mx-auto">
                  <div className="space-y-6">
                    {/* Appointment Summary */}
                    <div className="border-b border-slate-200 pb-6">
                      <h3 className="font-medium text-slate-900 mb-4 flex items-center gap-2">
                        <CheckCircleIcon className="h-5 w-5 text-teal-500" />
                        Appointment Summary
                      </h3>
                      <div className="grid gap-3">
                        <div className="flex justify-between">
                          <span className="text-slate-600">Service:</span>
                          <span className="font-medium text-slate-900">{selectedService?.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">Date:</span>
                          <span className="font-medium text-slate-900">{formatLongDate(date)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">Time:</span>
                          <span className="font-medium text-slate-900">{time}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">Duration:</span>
                          <span className="font-medium text-slate-900">{selectedService?.duration} minutes</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">Fee:</span>
                          <span className="font-medium text-teal-600">{selectedService?.price}</span>
                        </div>
                      </div>
                    </div>

                    {/* Patient Information */}
                    <div className="border-b border-slate-200 pb-6">
                      <h3 className="font-medium text-slate-900 mb-4 flex items-center gap-2">
                        <UserIcon className="h-5 w-5 text-teal-500" />
                        Patient Information
                      </h3>
                      <div className="grid gap-3">
                        <div className="flex justify-between">
                          <span className="text-slate-600">Name:</span>
                          <span className="font-medium text-slate-900">{details.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">Phone:</span>
                          <span className="font-medium text-slate-900">{details.phone}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">Email:</span>
                          <span className="font-medium text-slate-900">{details.email}</span>
                        </div>
                        {details.age && (
                          <div className="flex justify-between">
                            <span className="text-slate-600">Age:</span>
                            <span className="font-medium text-slate-900">{details.age}</span>
                          </div>
                        )}
                        {details.gender && (
                          <div className="flex justify-between">
                            <span className="text-slate-600">Gender:</span>
                            <span className="font-medium text-slate-900 capitalize">{details.gender}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Important Notes */}
                    <div className="bg-teal-50 border border-teal-200 rounded-lg p-4">
                      <h4 className="font-medium text-teal-900 mb-2">Important Notes:</h4>
                      <ul className="text-sm text-teal-800 space-y-1">
                        <li>• Please arrive 15 minutes before your appointment</li>
                        <li>• Bring a valid ID and insurance card (if applicable)</li>
                        <li>• Cancel or reschedule at least 24 hours in advance</li>
                        <li>• You will receive a confirmation email shortly</li>
                      </ul>
                    </div>

                    <div className="text-xs text-slate-500 text-center">
                      <ShieldIcon className="h-4 w-4 inline mr-1" />
                      This is a demo booking system. No information is stored for privacy protection.
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 justify-center mt-8">
                  <button 
                    className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-slate-700 font-medium shadow-sm transition-all duration-200 hover:bg-slate-50 hover:shadow-md"
                    onClick={() => setStep(1)}
                  >
                    Start Over
                  </button>
                  <button 
                    className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-teal-500 to-cyan-600 px-8 py-3 text-white font-medium shadow-lg transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
                    onClick={() => {
                      gsap.to(".confirmation-success", {
                        scale: 1.05,
                        duration: 0.3,
                        yoyo: true,
                        repeat: 1,
                        ease: "power2.inOut"
                      });
                      alert("🎉 Appointment confirmed! You will receive a confirmation email shortly. (Demo - No data stored)");
                    }}
                  >
                    Confirm Appointment
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* --- Contact Info Section --- */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="font-serif text-2xl font-medium text-slate-900">Need Help Booking?</h2>
            <p className="mt-2 text-slate-600">Our friendly staff is here to assist you.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3 max-w-3xl mx-auto">
            <div className="text-center p-4">
              <PhoneIcon className="h-8 w-8 text-teal-500 mx-auto mb-2" />
              <h3 className="font-medium text-slate-900">Call Us</h3>
              <p className="text-slate-600">+91 9876543210</p>
              <p className="text-sm text-slate-500">Mon-Sat: 9 AM - 7 PM</p>
            </div>
            <div className="text-center p-4">
              <UserIcon className="h-8 w-8 text-teal-500 mx-auto mb-2" />
              <h3 className="font-medium text-slate-900">Visit Us</h3>
              <p className="text-slate-600">123 Main Street</p>
              <p className="text-sm text-slate-500">Ghaziabad, UP 201001</p>
            </div>
            <div className="text-center p-4">
              <CheckCircleIcon className="h-8 w-8 text-teal-500 mx-auto mb-2" />
              <h3 className="font-medium text-slate-900">Emergency</h3>
              <p className="text-slate-600">24/7 Emergency Care</p>
              <p className="text-sm text-slate-500">Call: +91 9876543299</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- HIPAA Notice --- */}
      <section className="bg-slate-50 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
            <h3 className="font-medium text-slate-900 mb-4 flex items-center gap-2">
              <ShieldIcon className="h-5 w-5 text-teal-500" />
              For Production: HIPAA-Compliant Integration
            </h3>
            <p className="text-slate-600 mb-4">
              This demo system does not store any personal health information. For a live dental practice, 
              integrate with a HIPAA-compliant appointment scheduling provider that signs a Business Associate Agreement (BAA) .
            </p>
            <div className="bg-slate-100 rounded-lg p-4">
              <p className="text-sm text-slate-500 mb-2">Recommended Integration Partners:</p>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• Calendly Healthcare</li>
                <li>• SimplePractice</li>
                <li>• Dentrix Ascend</li>
                <li>• OpenDental</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
