"use client";

import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactForm>();

  const onSubmit = async (data: ContactForm) => {
    await new Promise((r) => setTimeout(r, 1200));
    toast.success("Inquiry received. A design director will contact you shortly.");
    reset();
  };

  return (
    <section id="contact" className="py-32 px-6 bg-[#0a0a0a] relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col h-full"
          >
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#d4af37] font-semibold mb-6 block">
              Initiate a Project
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-7xl text-[#f5f5f5] font-light mb-8 leading-none" style={{ fontFamily: "var(--font-heading)" }}>
              Begin the <br/>
              <span className="italic font-bold text-[#d4af37]">Dialogue</span>
            </h2>
            
            <p className="text-[#a3a3a3] font-light leading-relaxed max-w-md mb-16">
              Every masterpiece begins with a conversation. Share your vision, architectural details, or material requirements.
            </p>

            <div className="space-y-10 mt-auto">
              {[
                { icon: <MapPin size={24} />, title: "The Atelier", detail: "42 Design District, Bandra West\nMumbai 400050, India" },
                { icon: <Phone size={24} />, title: "Direct Line", detail: "+91 98765 43210\nMon-Sat, 10am - 7pm" },
                { icon: <Mail size={24} />, title: "Digital Correspondence", detail: "vision@innovationtexture.com" },
              ].map((item, i) => (
                <div key={i} className="flex gap-6 group cursor-default">
                  <div className="text-[#d4af37]/50 group-hover:text-[#d4af37] transition-colors duration-300 mt-1">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-[10px] tracking-[0.2em] uppercase text-[#f5f5f5] font-bold mb-2">{item.title}</h4>
                    <p className="text-[#a3a3a3] text-sm font-light whitespace-pre-line leading-relaxed group-hover:text-white transition-colors duration-300">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-[#141414] border border-white/5 p-8 md:p-12 relative"
          >
            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-8 h-[1px] bg-[#d4af37]" />
            <div className="absolute top-0 left-0 w-[1px] h-8 bg-[#d4af37]" />
            <div className="absolute bottom-0 right-0 w-8 h-[1px] bg-[#d4af37]" />
            <div className="absolute bottom-0 right-0 w-[1px] h-8 bg-[#d4af37]" />

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              
              <div className="relative group">
                <input
                  {...register("name", { required: true })}
                  placeholder=" "
                  className="w-full bg-transparent border-b border-white/20 px-0 py-4 text-[#f5f5f5] text-sm focus:border-[#d4af37] outline-none transition-colors peer"
                  id="name"
                />
                <label htmlFor="name" className="absolute left-0 top-4 text-[#a3a3a3] text-sm transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-[#d4af37] peer-focus:uppercase peer-focus:tracking-widest peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-widest">
                  Full Name / Firm *
                </label>
              </div>

              <div className="relative group">
                <input
                  {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
                  type="email"
                  placeholder=" "
                  className="w-full bg-transparent border-b border-white/20 px-0 py-4 text-[#f5f5f5] text-sm focus:border-[#d4af37] outline-none transition-colors peer"
                  id="email"
                />
                <label htmlFor="email" className="absolute left-0 top-4 text-[#a3a3a3] text-sm transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-[#d4af37] peer-focus:uppercase peer-focus:tracking-widest peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-widest">
                  Email Address *
                </label>
              </div>

              <div className="relative group">
                <input
                  {...register("phone")}
                  type="tel"
                  placeholder=" "
                  className="w-full bg-transparent border-b border-white/20 px-0 py-4 text-[#f5f5f5] text-sm focus:border-[#d4af37] outline-none transition-colors peer"
                  id="phone"
                />
                <label htmlFor="phone" className="absolute left-0 top-4 text-[#a3a3a3] text-sm transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-[#d4af37] peer-focus:uppercase peer-focus:tracking-widest peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-widest">
                  Contact Number
                </label>
              </div>

              <div className="relative group pt-4">
                <textarea
                  {...register("message", { required: true })}
                  rows={4}
                  placeholder=" "
                  className="w-full bg-transparent border-b border-white/20 px-0 py-4 text-[#f5f5f5] text-sm focus:border-[#d4af37] outline-none transition-colors resize-none peer"
                  id="message"
                />
                <label htmlFor="message" className="absolute left-0 top-8 text-[#a3a3a3] text-sm transition-all peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-[#d4af37] peer-focus:uppercase peer-focus:tracking-widest peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-widest">
                  Project Details *
                </label>
              </div>

              <div className="pt-8 flex justify-end">
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.98 }}
                  className="group flex items-center gap-4 text-[10px] tracking-[0.2em] uppercase font-bold text-[#d4af37] disabled:opacity-50"
                >
                  {isSubmitting ? "Transmitting..." : "Submit Inquiry"}
                  <div className="w-10 h-10 border border-[#d4af37] rounded-full flex items-center justify-center group-hover:bg-[#d4af37] group-hover:text-black transition-all duration-300">
                    <ArrowRight size={16} />
                  </div>
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
