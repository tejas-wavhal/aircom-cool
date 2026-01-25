"use client";

import { motion } from "framer-motion";
import { Wrench, Snowflake, Droplets, PenTool, PowerOff, ShieldCheck, Phone, Mail, Clock, MapPin, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import InquiryForm from "@/components/InquiryForm";
import ServiceCard from "@/components/ServiceCard";
import { Toaster } from "@/components/ui/toaster";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

export default function Home() {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
        staleTime: Infinity,
      },
      mutations: {
        retry: false,
      },
    },
  }));

  const services = [
    { title: "AC Installation", description: "Professional installation ensuring optimal cooling and energy efficiency for split and window units.", icon: Snowflake },
    { title: "AC Servicing", description: "Comprehensive cleaning and maintenance to keep your AC running smoothly and air clean.", icon: ShieldCheck },
    { title: "AC Repair", description: "Expert diagnostics and quick repairs for all brands and models. We fix it right the first time.", icon: Wrench },
    { title: "Un-installation", description: "Safe removal of AC units for relocation or replacement without damaging your walls.", icon: PowerOff },
    { title: "Water Leakage", description: "Fixing annoying drips and leaks to prevent water damage to your interiors.", icon: Droplets },
    { title: "Other Services", description: "Gas refilling, part replacement, and general consultation for any cooling needs.", icon: PenTool },
  ];

  const testimonials = [
    { name: "Priya Sharma", role: "Homeowner, Wagholi", text: "Excellent service! They came within 2 hours of my call and fixed our AC during the peak summer heat. Very professional and affordable. Highly recommended!" },
    { name: "Rajesh Patil", role: "Business Owner, Pune", text: "Professional and punctual service. They installed 5 AC units in our new office in Wagholi. The cooling is perfect and they completed the job on time." },
    { name: "Anjali Deshmukh", role: "Resident, Ganesh Nagar", text: "I've been using Aircom Cool for annual servicing for 3 years now. My ACs run like new and my electricity bill has actually reduced. Great local service!" },
  ];

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-slate-50 font-sans text-slate-900 overflow-x-hidden">
        <Navbar />

        {/* HERO SECTION */}
        <section
          id="home"
          className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 min-h-screen flex items-center"
        >
          {/* Abstract Background Shapes */}
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-[80%] bg-gradient-to-br from-blue-900 to-slate-900 rounded-bl-[5rem] md:rounded-bl-[10rem]" />
            <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-cyan-400/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
          </div>

          <div className="container relative z-10 mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
              {/* Hero Text */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-center lg:text-left text-white"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-sm font-medium mb-6">
                  <Snowflake size={14} />
                  <span>Premium AC Solutions</span>
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold leading-tight mb-6">
                  Stay Cool, <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                    Live Comfortably
                  </span>
                </h1>
                <p className="text-lg md:text-xl text-blue-100/80 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  Expert AC installation, repair, and servicing at your doorstep.
                  <br />
                  We specialize in HVAC, VRF, VRV, Split AC, Heating, Ventilation & Air Conditioning, Refrigerators, and AMC contracts.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <div className="flex items-center gap-2 text-white/90">
                    <div className="bg-green-500/20 p-2 rounded-full">
                      <ShieldCheck className="text-green-400 w-5 h-5" />
                    </div>
                    <span className="font-medium">Certified Experts</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/90">
                    <div className="bg-yellow-500/20 p-2 rounded-full">
                      <Clock className="text-yellow-400 w-5 h-5" />
                    </div>
                    <span className="font-medium">24/7 Support</span>
                  </div>
                </div>
              </motion.div>

              {/* Hero Form */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              >
                <InquiryForm />
              </motion.div>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-20 md:py-32 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative rounded-3xl overflow-hidden aspect-video md:aspect-square shadow-2xl"
              >
                <img
                  src="./ac_repair.png"
                  alt="Professional technician repairing air conditioning unit"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                  <div className="text-white">
                    <div className="text-4xl font-bold font-display mb-1">10+</div>
                    <div className="text-white/80 font-medium">Years of Excellence</div>
                  </div>
                </div>
              </motion.div>

              <motion.article
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-primary font-bold tracking-wide uppercase text-sm mb-3">About Us</h2>
                <h3 className="text-3xl md:text-4xl font-bold font-display text-slate-900 mb-6">
                  Your Trusted Partner for Perfect Climate Control
                </h3>
                <p className="text-slate-600 text-lg leading-relaxed mb-6">
                  At Aircom Cool, we don't just fix ACs; we restore comfort. With over a decade of experience,
                  our team of certified technicians is dedicated to providing top-notch cooling solutions tailored to your needs.
                </p>
                <p className="text-slate-600 text-lg leading-relaxed mb-8">
                  Whether it's a sweltering summer afternoon emergency or routine maintenance to keep your air fresh,
                  we bring professionalism, transparency, and technical expertise to every job.
                </p>

                <div className="grid grid-cols-2 gap-6">
                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="font-bold text-slate-900 text-lg">2000+</h4>
                    <p className="text-slate-500">Happy Clients</p>
                  </div>
                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="font-bold text-slate-900 text-lg">100%</h4>
                    <p className="text-slate-500">Satisfaction Guarantee</p>
                  </div>
                </div>
              </motion.article>
            </div>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section id="services" className="py-20 md:py-32 bg-slate-50 relative">
          <div className="container mx-auto px-4 md:px-6">
            <header className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-primary font-bold tracking-wide uppercase text-sm mb-3">Our Services</h2>
              <h3 className="text-3xl md:text-4xl font-bold font-display text-slate-900 mb-4">
                Comprehensive Cooling Solutions
              </h3>
              <p className="text-slate-600 text-lg">
                From installation to complex repairs, we handle everything to keep your environment cool and comfortable.
              </p>
            </header>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {services.map((service, idx) => (
                <ServiceCard
                  key={idx}
                  {...service}
                  delay={idx}
                />
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS SECTION */}
        <section id="testimonials" className="py-20 md:py-32 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <header className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-primary font-bold tracking-wide uppercase text-sm mb-3">Testimonials</h2>
              <h3 className="text-3xl md:text-4xl font-bold font-display text-slate-900 mb-4">
                What Our Customers Say
              </h3>
            </header>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((t, i) => (
                <motion.article
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="bg-slate-50 p-8 rounded-2xl border border-slate-100 relative"
                >
                  <div className="absolute top-6 right-6 text-primary/10">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" />
                    </svg>
                  </div>
                  <div className="flex items-center gap-1 text-yellow-400 mb-4" aria-label="5 star rating">
                    {[...Array(5)].map((_, i) => <span key={i} aria-hidden="true">★</span>)}
                  </div>
                  <p className="text-slate-700 italic mb-6">"{t.text}"</p>
                  <footer>
                    <div className="font-bold text-slate-900">{t.name}</div>
                    <div className="text-sm text-slate-500">{t.role}</div>
                  </footer>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-20 md:py-32 bg-slate-900 text-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-primary font-bold tracking-wide uppercase text-sm mb-3">Contact Us</h2>
                <h3 className="text-3xl md:text-4xl font-bold font-display mb-6">
                  Ready to Experience <br />True Comfort?
                </h3>
                <p className="text-slate-300 text-lg mb-8 max-w-md">
                  Don't let the heat get to you. Contact us today for fast, reliable, and professional AC services.
                </p>

                <address className="space-y-6 not-italic">
                  <div className="flex items-start gap-4">
                    <div className="bg-white/10 p-3 rounded-lg text-primary">
                      <Phone size={24} aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Call Us</h4>
                      <a
                        href="tel:+917841959779"
                        className="text-slate-400 hover:text-primary transition-colors block"
                      >
                        +91 7841959779
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-white/10 p-3 rounded-lg text-primary">
                      <MessageCircle size={24} aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">WhatsApp</h4>
                      <a
                        href="https://wa.me/917841959779"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-primary transition-colors block"
                      >
                        +91 7841959779
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-white/10 p-3 rounded-lg text-primary">
                      <Mail size={24} aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Email Us</h4>
                      <a
                        href="mailto:9779abhishekraut@gmail.com"
                        className="text-slate-400 hover:text-primary transition-colors block"
                      >
                        9779abhishekraut@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-white/10 p-3 rounded-lg text-primary">
                      <MapPin size={24} aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Visit Us</h4>
                      <p className="text-slate-400">Ganesh Nagar, Wagholi</p>
                      <p className="text-slate-400">Pune, Maharashtra 412207</p>
                    </div>
                  </div>
                </address>
              </div>

              <div className="relative h-[400px] md:h-full min-h-[400px] rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.5848684707837!2d73.98160931490208!3d18.57901108736086!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c1c8c8c8c8c8%3A0x1234567890abcdef!2sGanesh%20Nagar%2C%20Wagholi%2C%20Pune%2C%20Maharashtra%20412207!5e0!3m2!1sen!2sin!4v1737842000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Our office location on Google Maps - Ganesh Nagar, Wagholi, Pune"
                />
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-slate-950 text-slate-400 py-12 border-t border-white/5">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="bg-primary/20 p-1.5 rounded-lg text-primary">
                  <Snowflake size={20} />
                </div>
                <span className="font-display font-bold text-xl text-white">
                  Aircom<span className="text-primary">Cool</span>
                </span>
              </div>

              <div className="text-sm">
                © {new Date().getFullYear()} Aircom Cool Services. All rights reserved.
              </div>

              <nav className="flex gap-6">
                <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              </nav>
            </div>
          </div>
        </footer>

        <Toaster />
      </div>
    </QueryClientProvider>
  );
}
