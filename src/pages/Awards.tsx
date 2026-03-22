import {
  Award,
  ArrowRight,
  Leaf,
  Globe,
  Landmark,
  Settings,
  Building2,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { getYearsOfLegacy } from "../data/site";

export default function Awards() {
  const yearsOfLegacy = getYearsOfLegacy();

  return (
    <div className="bg-white min-h-screen pt-32 pb-20 overflow-hidden">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="flex flex-col md:flex-row items-end justify-between gap-12">
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-block py-1 px-3 bg-slate-100 text-slate-700 rounded-full text-xs font-bold tracking-[0.2em] uppercase mb-6"
            >
              Excellence Since 1995
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-5xl md:text-[4.5rem] leading-[1.1] font-extrabold tracking-tighter text-slate-900 mb-8"
            >
              Recognition of <br />
              <span className="text-black">Architectural Mastery.</span>
            </motion.h1>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="border-l-2 border-black pl-8 mt-4"
            >
              <p className="text-lg text-slate-600 leading-relaxed font-light">
                Over {yearsOfLegacy} years of legacy defined by precision and
                innovation. With 61+ awards and nominations, ARPIO Architects
                continues to shape the Mediterranean skyline for premium clients
                and global institutions.
              </p>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block"
          >
            <div className="flex items-baseline gap-2">
              <span className="text-8xl font-black text-slate-200">61</span>
              <div className="text-sm tracking-widest uppercase font-bold text-black">
                Global
                <br />
                Awards
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Recognition: Grand Prize */}
      <section className="mb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative group overflow-hidden rounded-xl bg-slate-900 min-h-[500px] flex items-center p-8 md:p-12 lg:p-24"
          >
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `linear-gradient(to right, rgba(255, 255, 255, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.08) 1px, transparent 1px)`,
                backgroundSize: "60px 60px",
              }}
            ></div>
            <img
              alt="Modern architecture"
              className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
              referrerPolicy="no-referrer"
            />
            <div className="relative z-10 max-w-2xl">
              <div className="flex items-center gap-4 mb-6">
                <Award className="text-white w-10 h-10" />
                <span className="text-white/60 tracking-[0.3em] uppercase text-xs font-bold">
                  Premier Honor
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Grand Prize of Architecture in Morocco
              </h2>
              <p className="text-white/70 text-lg mb-8 font-light">
                Awarded for the structural innovation and cultural integration
                of the Tangier Strategic Center, a landmark of contemporary
                urban planning.
              </p>
              <Link
                to="/projects"
                className="inline-flex items-center gap-3 text-white border-b border-white/20 pb-2 hover:border-white transition-colors cursor-pointer"
              >
                <span className="text-sm font-bold tracking-widest uppercase">
                  View Case Study
                </span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Awards Bento Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex justify-between items-center"
        >
          <h3 className="text-3xl font-bold text-slate-900 tracking-tight">
            Prestigious Portfolio
          </h3>
          <div className="flex gap-4 items-center">
            <div className="h-px w-24 bg-slate-200 self-center hidden md:block"></div>
            <span className="text-xs tracking-[0.2em] uppercase font-bold text-slate-500">
              Selection of Distinction
            </span>
          </div>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Sustainability Award */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-8 group relative overflow-hidden bg-slate-50 rounded-xl p-8 hover:bg-white transition-all border border-transparent hover:border-slate-200 hover:shadow-2xl"
          >
            <div className="flex flex-col h-full justify-between">
              <div>
                <div className="flex justify-between items-start mb-8">
                  <Leaf className="text-black w-8 h-8" />
                  <span className="text-[0.65rem] font-bold tracking-widest uppercase bg-slate-200 text-slate-700 px-3 py-1 rounded-full">
                    2022 Winner
                  </span>
                </div>
                <h4 className="text-2xl font-bold mb-4 text-slate-900">
                  Sustainability Award
                </h4>
                <p className="text-slate-600 leading-relaxed max-w-lg font-light">
                  Recognized for the 'Zero-Carbon HQ' project, implementing
                  passive cooling systems and bioregenerative materials.
                </p>
              </div>
              <div className="mt-12 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-green-600" />
                </div>
                <span className="text-xs font-bold tracking-widest uppercase text-slate-400">
                  Green Building Council
                </span>
              </div>
            </div>
          </motion.div>

          {/* Nomination Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-4 bg-slate-900 text-white rounded-xl p-8 flex flex-col justify-between group"
          >
            <div>
              <span className="text-[0.6rem] font-bold tracking-[0.3em] uppercase text-slate-300 mb-4 block">
                International Jury
              </span>
              <h4 className="text-xl font-bold leading-snug">
                Global Design Excellence Nomination
              </h4>
            </div>
            <div className="py-6">
              <div className="text-4xl font-extralight text-white/30 italic">
                "Pioneering Aesthetic"
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold tracking-widest uppercase text-white/50">
                Paris, France
              </span>
              <Globe className="w-5 h-5 text-white/20 group-hover:text-white transition-colors" />
            </div>
          </motion.div>

          {/* Heritage Award */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-4 bg-slate-50 rounded-xl p-8 border border-transparent hover:border-slate-200 transition-all hover:bg-white text-slate-900"
          >
            <Landmark className="text-slate-400 w-8 h-8 mb-6" />
            <h4 className="text-xl font-bold mb-3">
              Architectural Heritage Citation
            </h4>
            <p className="text-sm text-slate-600 font-light mb-6">
              For the meticulous restoration of the 1920s Casablanca Art Deco
              District.
            </p>
            <div className="text-[10px] font-bold tracking-widest uppercase text-black">
              Department of Culture
            </div>
          </motion.div>

          {/* Innovation Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="md:col-span-4 bg-slate-50 rounded-xl p-8 border border-transparent hover:border-slate-200 transition-all hover:bg-white group text-slate-900"
          >
            <div className="flex items-center gap-2 mb-6">
              <span className="w-2 h-2 rounded-full bg-black"></span>
              <span className="text-[10px] font-bold tracking-widest uppercase text-black">
                Technical Strategy
              </span>
            </div>
            <h4 className="text-xl font-bold mb-3">Digital Blueprint Award</h4>
            <p className="text-sm text-slate-600 font-light mb-6">
              Mastery in BIM modeling and structural simulation technology.
            </p>
            <Settings className="text-slate-300 w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </motion.div>

          {/* Urban Planning */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="md:col-span-4 bg-slate-50 rounded-xl p-8 border border-transparent hover:border-slate-200 transition-all hover:bg-white text-slate-900"
          >
            <Building2 className="text-slate-400 w-8 h-8 mb-6" />
            <h4 className="text-xl font-bold mb-3">Urban Planning Gold</h4>
            <p className="text-sm text-slate-600 font-light mb-6">
              Visionary redevelopment of the Rabat Waterfront Promenade.
            </p>
            <div className="text-[10px] font-bold tracking-widest uppercase text-black">
              Regional Ministry
            </div>
          </motion.div>
        </div>
      </section>

      {/* Professional Legacy Counter */}
      <section className="bg-slate-50 py-24 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(26, 95, 180, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(26, 95, 180, 0.05) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        ></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center"
          >
            <div className="flex flex-col items-center">
              <span className="text-5xl font-black text-slate-900 mb-2">
                {yearsOfLegacy}+
              </span>
              <span className="text-xs tracking-widest uppercase font-bold text-slate-500">
                Years of Legacy
              </span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-5xl font-black text-slate-900 mb-2">
                140
              </span>
              <span className="text-xs tracking-widest uppercase font-bold text-slate-500">
                Premium Clients
              </span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-5xl font-black text-slate-900 mb-2">
                12
              </span>
              <span className="text-xs tracking-widest uppercase font-bold text-slate-500">
                Host Countries
              </span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-5xl font-black text-slate-900 mb-2">
                61
              </span>
              <span className="text-xs tracking-widest uppercase font-bold text-slate-500">
                Accolades
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Notable Clients Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h3 className="text-xs font-bold tracking-[0.4em] uppercase text-black mb-4">
            Strategic Partners
          </h3>
          <h2 className="text-4xl font-bold text-slate-900">
            Trusted by Global Entities
          </h2>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-40 grayscale hover:grayscale-0 transition-all"
        >
          <div className="h-24 flex items-center justify-center border-b border-slate-200">
            <span className="font-bold text-xl uppercase tracking-tighter text-slate-900">
              AL-MADA
            </span>
          </div>
          <div className="h-24 flex items-center justify-center border-b border-slate-200">
            <span className="font-bold text-xl uppercase tracking-tighter text-slate-900">
              CDG Capital
            </span>
          </div>
          <div className="h-24 flex items-center justify-center border-b border-slate-200">
            <span className="font-bold text-xl uppercase tracking-tighter text-slate-900">
              Attijariwafa
            </span>
          </div>
          <div className="h-24 flex items-center justify-center border-b border-slate-200">
            <span className="font-bold text-xl uppercase tracking-tighter text-slate-900">
              ONCF Morocco
            </span>
          </div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="bg-black p-12 md:p-20 rounded-[3rem] text-white relative overflow-hidden flex flex-col items-center text-center shadow-2xl"
        >
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `linear-gradient(to right, rgba(255, 255, 255, 0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.2) 1px, transparent 1px)`,
              backgroundSize: "60px 60px",
            }}
          ></div>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 relative z-10 max-w-2xl">
            Shape the future of architectural excellence with us.
          </h2>
          <div className="flex flex-wrap justify-center gap-6 relative z-10">
            <Link
              to="/contact"
              className="bg-white text-black px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:shadow-xl transition-all scale-100 active:scale-95"
            >
              Start a Project
            </Link>
            <Link
              to="/projects"
              className="border border-white/30 backdrop-blur-sm px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-white/10 transition-all"
            >
              Download Portfolio
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
