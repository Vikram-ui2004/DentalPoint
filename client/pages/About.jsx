import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// --- PLACEHOLDER ICONS ---
const HeartIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
  </svg>
);

const MicroscopeIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 18h8"/><path d="M3 22h18"/><path d="M6 14v-2c0-3.3 2.7-6 6-6v0c3.3 0 6 2.7 6 6v2"/>
    <path d="M12 14a2 2 0 100-4 2 2 0 000 4z"/>
  </svg>
);

const GraduationCapIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6L23 9l-11-6zM5 13.18v4.7L12 21l7-3.12v-4.7l-7 3.82-7-3.82z"/>
  </svg>
);

const AwardIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  </svg>
);

const ShieldIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L3 5v6c0 5.6 3.8 10.7 9 12 5.2-1.3 9-6.4 9-12V5l-9-3z"/>
  </svg>
);

const TeamIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zM4 18v-4h3v4h2v-7.5c0-.83.67-1.5 1.5-1.5S12 9.67 12 10.5V18h2v-4h3v4h2V10.5c0-1.93-1.57-3.5-3.5-3.5S12 8.57 12 10.5V18H4z"/>
  </svg>
);

// --- Data Constants ---
const coreValues = [
  {
    icon: <HeartIcon className="h-8 w-8" />,
    title: "Compassionate Care",
    description: "We treat every patient with genuine warmth, understanding their unique needs and concerns with empathy."
  },
  {
    icon: <MicroscopeIcon className="h-8 w-8" />,
    title: "Evidence‑Based Treatments",
    description: "Our treatment protocols are grounded in the latest scientific research and proven clinical methodologies."
  },
  {
    icon: <GraduationCapIcon className="h-8 w-8" />,
    title: "Continuous Education",
    description: "We invest in ongoing professional development to bring the most advanced dental techniques to our patients."
  }
];

const achievements = [
  {
    icon: <AwardIcon className="h-6 w-6" />,
    title: "Best Dental Clinic",
    subtitle: "Ghaziabad Healthcare Awards 2024",
    description: "Recognized for outstanding patient care and clinical excellence"
  },
  {
    icon: <ShieldIcon className="h-6 w-6" />,
    title: "Safety Excellence",
    subtitle: "Indian Dental Association",
    description: "Certified for maintaining highest safety and hygiene standards"
  },
  {
    icon: <TeamIcon className="h-6 w-6" />,
    title: "Patient Satisfaction",
    subtitle: "98% Rating",
    description: "Consistently rated among top dental practices by patients"
  }
];

const teamMembers = [
  {
    name: "Dr. Rajesh Gupta",
    role: "Lead Dentist & Founder",
    qualifications: "BDS, MDS (Oral Surgery)",
    experience: "15+ years",
    specialization: "Oral Surgery, Implantology",
    description: "Dr. Gupta founded DentalPerfect with a vision to make quality dental care accessible to all families in Ghaziabad."
  },
  {
    name: "Dr. Priya Sharma", 
    role: "Cosmetic Dentist",
    qualifications: "BDS, Fellowship in Aesthetic Dentistry",
    experience: "12+ years",
    specialization: "Smile Design, Veneers, Whitening",
    description: "Dr. Sharma specializes in creating beautiful, natural-looking smiles using the latest cosmetic dental techniques."
  },
  {
    name: "Dr. Amit Singh",
    role: "Pediatric Dentist",
    qualifications: "BDS, MDS (Pediatric Dentistry)",
    experience: "10+ years", 
    specialization: "Children's Dentistry, Preventive Care",
    description: "Dr. Singh makes dental visits fun and comfortable for children, building positive associations with dental care."
  }
];

const milestones = [
  { year: "2010", event: "Founded DentalPerfect in Ghaziabad" },
  { year: "2015", event: "Introduced digital imaging technology" },
  { year: "2018", event: "Expanded to serve 10,000+ patients" },
  { year: "2020", event: "Implemented advanced sterilization protocols" },
  { year: "2023", event: "Launched comprehensive smile makeover program" },
  { year: "2024", event: "Recognized as Best Dental Clinic in Ghaziabad" }
];

export default function About() {
  const heroRef = useRef(null);
  const valuesRef = useRef(null);
  const storyRef = useRef(null);
  const teamRef = useRef(null);
  const achievementsRef = useRef(null);
  const timelineRef = useRef(null);

  useEffect(() => {
    // Hero section animation
    gsap.fromTo(".hero-content > *", { opacity: 0, y: 30 }, {
      opacity: 1,
      y: 0,
      stagger: 0.2,
      duration: 1.2,
      ease: "power2.out"
    });

    // Values section animation
    gsap.fromTo(valuesRef.current.children, { opacity: 0, scale: 0.8, y: 50 }, {
      opacity: 1,
      scale: 1,
      y: 0,
      stagger: 0.15,
      duration: 1,
      ease: "back.out(1.7)",
      scrollTrigger: {
        trigger: valuesRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    // Story section animation
    gsap.fromTo(storyRef.current.children, { opacity: 0, x: -50 }, {
      opacity: 1,
      x: 0,
      stagger: 0.2,
      duration: 1.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: storyRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    // Team section animation
    gsap.fromTo(teamRef.current.querySelectorAll('.team-card'), { opacity: 0, y: 50, rotateY: 15 }, {
      opacity: 1,
      y: 0,
      rotateY: 0,
      stagger: 0.2,
      duration: 1.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: teamRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    // Achievements animation
    gsap.fromTo(achievementsRef.current.children, { opacity: 0, scale: 0.9, y: 30 }, {
      opacity: 1,
      scale: 1,
      y: 0,
      stagger: 0.1,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: achievementsRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    // Timeline animation
    gsap.fromTo(timelineRef.current.querySelectorAll('.timeline-item'), { opacity: 0, x: -30 }, {
      opacity: 1,
      x: 0,
      stagger: 0.15,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: timelineRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    // Floating animation for icons
    gsap.to(".floating-icon", {
      y: -10,
      duration: 2,
      ease: "power1.inOut",
      repeat: -1,
      yoyo: true,
      stagger: 0.2
    });

  }, []);

  return (
    <main className="bg-slate-50 text-slate-800 antialiased">
      {/* --- Hero Section --- */}
      <section ref={heroRef} className="relative bg-gradient-to-br from-teal-50 via-white to-cyan-50 py-20 overflow-hidden">
        <div className="absolute top-10 left-10 text-teal-200 opacity-20 floating-icon">
          <HeartIcon className="h-32 w-32" />
        </div>
        <div className="absolute bottom-10 right-10 text-cyan-200 opacity-20 floating-icon">
          <MicroscopeIcon className="h-28 w-28" />
        </div>
        <div className="container mx-auto px-4 text-center hero-content">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-300 bg-teal-100 px-4 py-2 text-sm font-medium text-teal-800">
            <ShieldIcon className="h-4 w-4" />
            Trusted by 15,000+ families in Ghaziabad
          </div>
          <h1 className="mt-6 font-serif text-5xl font-medium text-slate-900 md:text-6xl">
            About DentalPerfect
          </h1>
          <p className="mt-6 mx-auto max-w-3xl text-xl leading-relaxed text-slate-600">
            Since 2010, we've been transforming smiles and lives in Ghaziabad through our philosophy of 
            <span className="font-semibold text-teal-600"> Calm Professionalism</span> - where clinical excellence meets uncommon warmth.
          </p>
        </div>
      </section>

      {/* --- Mission Statement --- */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="mx-auto max-w-4xl rounded-2xl bg-gradient-to-r from-teal-500 to-cyan-600 p-8 text-white shadow-2xl sm:p-12">
            <h2 className="font-serif text-3xl font-medium md:text-4xl">Our Mission</h2>
            <p className="mt-6 text-lg leading-relaxed">
              To provide exceptional dental care that combines advanced medical expertise with genuine compassion, 
              making every patient feel valued, comfortable, and confident about their oral health journey. We believe 
              that great dentistry is not just about technical skill—it's about creating an environment where healing 
              happens naturally .
            </p>
          </div>
        </div>
      </section>

      {/* --- Core Values --- */}
      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-serif text-3xl font-medium text-slate-900 md:text-4xl">Our Core Values</h2>
            <p className="mt-4 mx-auto max-w-2xl text-lg text-slate-600">
              These principles guide every decision we make and every interaction we have with our patients .
            </p>
          </div>
          <div ref={valuesRef} className="mt-12 grid gap-8 md:grid-cols-3">
            {coreValues.map((value) => (
              <div key={value.title} className="group rounded-xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-2">
                <div className="text-teal-500 transition-transform duration-300 group-hover:scale-110 floating-icon">
                  {value.icon}
                </div>
                <h3 className="mt-4 font-serif text-xl font-medium text-slate-900">{value.title}</h3>
                <p className="mt-3 text-slate-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Our Story --- */}
      <section ref={storyRef} className="bg-white py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="font-serif text-3xl font-medium text-slate-900 md:text-4xl">Our Story</h2>
              <p className="mt-6 text-lg leading-relaxed text-slate-600">
                DentalPerfect was born from a simple yet powerful vision: to redefine what dental care could be in Ghaziabad. 
                Founded in 2010 by Dr. Rajesh Gupta, our clinic started as a small family practice with big dreams.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                What began as a commitment to serve our local community has grown into a trusted healthcare institution, 
                but our core values remain unchanged. Every innovation we adopt, every protocol we implement, is guided 
                by our founding principle: patient comfort and clinical excellence go hand in hand.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                Today, we're proud to have served over 15,000 patients, but we still treat each person who walks through 
                our doors as if they're our first and most important patient.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-teal-100 to-cyan-100 p-8">
                <div className="grid grid-cols-2 gap-4 h-full">
                  <div className="rounded-lg bg-white p-4 shadow-sm flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-teal-600">15,000+</div>
                      <div className="text-sm text-slate-600">Happy Patients</div>
                    </div>
                  </div>
                  <div className="rounded-lg bg-white p-4 shadow-sm flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-teal-600">14</div>
                      <div className="text-sm text-slate-600">Years of Service</div>
                    </div>
                  </div>
                  <div className="rounded-lg bg-white p-4 shadow-sm flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-teal-600">98%</div>
                      <div className="text-sm text-slate-600">Satisfaction Rate</div>
                    </div>
                  </div>
                  <div className="rounded-lg bg-white p-4 shadow-sm flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-teal-600">50+</div>
                      <div className="text-sm text-slate-600">Procedures Offered</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Meet Our Team --- */}
      <section ref={teamRef} className="bg-slate-50 py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-serif text-3xl font-medium text-slate-900 md:text-4xl">Meet Our Expert Team</h2>
            <p className="mt-4 mx-auto max-w-2xl text-lg text-slate-600">
              Our skilled professionals bring decades of combined experience and a shared commitment to excellence.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {teamMembers.map((member) => (
              <div key={member.name} className="team-card group rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                <div className="aspect-square rounded-full bg-gradient-to-br from-teal-100 to-cyan-100 p-8 mb-4 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center text-white text-2xl font-bold">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
                <h3 className="font-serif text-xl font-medium text-slate-900">{member.name}</h3>
                <p className="text-teal-600 font-medium">{member.role}</p>
                <div className="mt-3 space-y-1 text-sm text-slate-600">
                  <p><span className="font-medium">Qualifications:</span> {member.qualifications}</p>
                  <p><span className="font-medium">Experience:</span> {member.experience}</p>
                  <p><span className="font-medium">Specialization:</span> {member.specialization}</p>
                </div>
                <p className="mt-4 text-sm text-slate-600 leading-relaxed">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Achievements & Recognition --- */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-serif text-3xl font-medium text-slate-900 md:text-4xl">Recognition & Achievements</h2>
            <p className="mt-4 mx-auto max-w-2xl text-lg text-slate-600">
              Our commitment to excellence has been recognized by patients and healthcare organizations alike.
            </p>
          </div>
          <div ref={achievementsRef} className="mt-12 grid gap-6 md:grid-cols-3">
            {achievements.map((achievement) => (
              <div key={achievement.title} className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center shadow-sm transition-all duration-300 hover:shadow-lg hover:bg-teal-50 hover:border-teal-200">
                <div className="inline-flex items-center justify-center rounded-full bg-teal-500 p-3 text-white floating-icon">
                  {achievement.icon}
                </div>
                <h3 className="mt-4 font-semibold text-slate-900">{achievement.title}</h3>
                <p className="mt-1 text-sm font-medium text-teal-600">{achievement.subtitle}</p>
                <p className="mt-2 text-sm text-slate-600">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Timeline --- */}
      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-serif text-3xl font-medium text-slate-900 md:text-4xl">Our Journey</h2>
            <p className="mt-4 mx-auto max-w-2xl text-lg text-slate-600">
              Key milestones that have shaped DentalPerfect into the trusted clinic it is today .
            </p>
          </div>
          <div ref={timelineRef} className="mt-12">
            <div className="relative">
              <div className="absolute left-8 top-0 h-full w-0.5 bg-teal-200"></div>
              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <div key={milestone.year} className="timeline-item relative flex items-center">
                    <div className="absolute left-6 h-4 w-4 rounded-full bg-teal-500"></div>
                    <div className="ml-16 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                      <div className="flex items-center gap-4">
                        <span className="rounded-full bg-teal-100 px-3 py-1 text-sm font-medium text-teal-800">
                          {milestone.year}
                        </span>
                        <p className="text-slate-700">{milestone.event}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Final CTA --- */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden rounded-2xl bg-slate-800 p-8 text-center shadow-xl sm:p-16">
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-cyan-600 opacity-90"></div>
            <div className="relative z-10">
              <h3 className="font-serif text-3xl font-medium text-white md:text-4xl">
                Ready to Experience the DentalPerfect Difference?
              </h3>
              <p className="mt-4 mx-auto max-w-xl text-lg text-white/90">
                Join thousands of satisfied patients who have made us their trusted dental care partner. 
                Your perfect smile journey starts with a simple appointment.
              </p>
              <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <a href="/book-appointment" className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-teal-600 shadow-lg transition-transform duration-200 hover:scale-105">
                  Schedule Your Visit
                </a>
                <a href="/contact" className="inline-flex items-center justify-center rounded-full border border-white/50 bg-transparent px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/10">
                  Get In Touch
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
