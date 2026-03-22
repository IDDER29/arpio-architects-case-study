import {
  MapPin,
  ClipboardList,
  Leaf,
  Map,
  HardHat,
  CheckCircle2,
  Gavel,
  Globe,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { SITE_CONTACT } from "../data/site";

export default function Conseil() {
  return (
    <div className="bg-white min-h-screen pt-20">
      {/* Hero Section */}
      <div className="relative w-full bg-[#101922] border-b border-slate-800 overflow-hidden">
        {/* Blueprint pattern background */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `linear-gradient(rgba(17, 115, 212, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(17, 115, 212, 0.2) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#101922]/90 to-[#101922]/40 pointer-events-none"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="flex flex-col max-w-3xl gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/30 w-fit"
            >
              <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
              <span className="text-white text-xs font-bold uppercase tracking-wider">
                Strategic Advisory
              </span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-white text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight"
            >
              Strategic Consulting & Technical Expertise
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-slate-300 text-lg font-normal leading-relaxed max-w-2xl"
            >
              Beyond design, ARPIO delivers value through rigorous technical
              audits, sustainable planning, and urban feasibility studies
              tailored to the Moroccan regulatory landscape.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <Link
                to="/contact"
                className="flex items-center justify-center rounded-lg h-12 px-6 bg-white hover:bg-gray-100 transition-colors text-black text-base font-bold"
              >
                Explore Services
              </Link>
              <Link
                to="/projects"
                className="flex items-center justify-center rounded-lg h-12 px-6 bg-transparent border border-slate-600 hover:border-white hover:bg-white/5 transition-all text-white text-base font-medium"
              >
                View Case Studies
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Introduction */}
      <div className="w-full bg-white py-20 md:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
              Optimizing Asset Value in Casablanca & Beyond
            </h2>
            <div className="h-1 w-20 bg-black rounded-full"></div>
            <p className="text-slate-600 leading-relaxed text-lg">
              In a rapidly evolving urban environment, architectural success
              requires more than aesthetic vision. It demands strategic
              foresight, regulatory mastery, and technical precision.
            </p>
            <p className="text-slate-600 leading-relaxed text-lg">
              Our consulting division bridges the gap between investment goals
              and technical reality. We partner with developers, public
              institutions, and private investors to de-risk projects from the
              earliest phases of conception.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative h-[400px] md:h-[500px] rounded-xl overflow-hidden shadow-2xl group"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
            <div className="absolute bottom-8 left-8 z-20 pr-8">
              <div className="flex items-center gap-2 text-white mb-3">
                <MapPin className="w-5 h-5 text-white" />
                <span className="font-bold text-sm tracking-wide uppercase">
                  Casablanca Finance City
                </span>
              </div>
              <p className="text-slate-200 text-base">
                Urban feasibility study for mixed-use high-rise.
              </p>
            </div>
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
              alt="Modern glass skyscraper"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </div>

      {/* Core Consulting Pillars */}
      <div className="w-full bg-slate-50 py-24 px-4 sm:px-6 lg:px-8 border-y border-slate-200">
        <div className="max-w-7xl mx-auto flex flex-col gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <span className="text-black font-bold tracking-widest text-sm uppercase mb-4 block">
              Our Expertise
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Core Consulting Pillars
            </h2>
            <p className="text-slate-500 text-lg">
              Structured expertise designed to navigate complexity and ensure
              project viability.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Service 1 */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-black scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300"></div>
              <div className="flex flex-col h-full">
                <div className="w-14 h-14 rounded-lg bg-black/5 flex items-center justify-center text-black mb-8 group-hover:bg-black group-hover:text-white transition-colors">
                  <ClipboardList className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  Technical Audits
                </h3>
                <p className="text-slate-600 text-sm mb-8 leading-relaxed flex-grow">
                  Deep dive analysis of existing structures to ensure safety,
                  identify risks, and ensure code compliance.
                </p>
                <div className="mt-auto border-t border-slate-100 pt-6">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4 opacity-70">
                    Key Deliverables
                  </h4>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 text-sm text-slate-600">
                      <CheckCircle2 className="w-5 h-5 text-black shrink-0" />
                      <span>Structural Integrity Checks</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-600">
                      <CheckCircle2 className="w-5 h-5 text-black shrink-0" />
                      <span>Safety Compliance Reports</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-600">
                      <CheckCircle2 className="w-5 h-5 text-black shrink-0" />
                      <span>Renovation Feasibility</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Service 2 */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-black scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300"></div>
              <div className="flex flex-col h-full">
                <div className="w-14 h-14 rounded-lg bg-black/5 flex items-center justify-center text-black mb-8 group-hover:bg-black group-hover:text-white transition-colors">
                  <Leaf className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  Sustainability
                </h3>
                <p className="text-slate-600 text-sm mb-8 leading-relaxed flex-grow">
                  Eco-design strategies and energy efficiency modeling for
                  modern standards and long-term value.
                </p>
                <div className="mt-auto border-t border-slate-100 pt-6">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4 opacity-70">
                    Key Deliverables
                  </h4>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 text-sm text-slate-600">
                      <CheckCircle2 className="w-5 h-5 text-black shrink-0" />
                      <span>LEED/HQE Certification</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-600">
                      <CheckCircle2 className="w-5 h-5 text-black shrink-0" />
                      <span>Energy Modeling</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-600">
                      <CheckCircle2 className="w-5 h-5 text-black shrink-0" />
                      <span>Bioclimatic Analysis</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Service 3 */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-black scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300"></div>
              <div className="flex flex-col h-full">
                <div className="w-14 h-14 rounded-lg bg-black/5 flex items-center justify-center text-black mb-8 group-hover:bg-black group-hover:text-white transition-colors">
                  <Map className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  Urban Planning
                </h3>
                <p className="text-slate-600 text-sm mb-8 leading-relaxed flex-grow">
                  Zoning analysis and land-use optimization for complex urban
                  projects and masterplans.
                </p>
                <div className="mt-auto border-t border-slate-100 pt-6">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4 opacity-70">
                    Key Deliverables
                  </h4>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 text-sm text-slate-600">
                      <CheckCircle2 className="w-5 h-5 text-black shrink-0" />
                      <span>Feasibility Studies</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-600">
                      <CheckCircle2 className="w-5 h-5 text-black shrink-0" />
                      <span>Zoning Analysis</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-600">
                      <CheckCircle2 className="w-5 h-5 text-black shrink-0" />
                      <span>Land-use Optimization</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Service 4 */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-black scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300"></div>
              <div className="flex flex-col h-full">
                <div className="w-14 h-14 rounded-lg bg-black/5 flex items-center justify-center text-black mb-8 group-hover:bg-black group-hover:text-white transition-colors">
                  <HardHat className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  Project Management
                </h3>
                <p className="text-slate-600 text-sm mb-8 leading-relaxed flex-grow">
                  Comprehensive cost estimation, timeline management, and
                  contractor coordination for seamless execution.
                </p>
                <div className="mt-auto border-t border-slate-100 pt-6">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4 opacity-70">
                    Key Deliverables
                  </h4>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 text-sm text-slate-600">
                      <CheckCircle2 className="w-5 h-5 text-black shrink-0" />
                      <span>Cost Estimation</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-600">
                      <CheckCircle2 className="w-5 h-5 text-black shrink-0" />
                      <span>Timeline Management</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-600">
                      <CheckCircle2 className="w-5 h-5 text-black shrink-0" />
                      <span>Contractor Coordination</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Why ARPIO / Local Context */}
      <div className="w-full bg-white py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto bg-slate-50 rounded-3xl p-8 md:p-16 border border-slate-100 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute -right-40 -top-40 w-96 h-96 bg-black/5 rounded-full blur-3xl"></div>

          <div className="flex flex-col lg:flex-row gap-16 relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="flex-1 flex flex-col justify-center"
            >
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                Why ARPIO Consulting?
              </h3>
              <p className="text-slate-600 text-lg mb-10 leading-relaxed">
                We combine international architectural standards with deep local
                expertise in Casablanca's regulatory environment. Our team
                navigates the complexities of Moroccan urban planning codes so
                you don't have to.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="flex gap-4">
                  <div className="mt-1">
                    <Gavel className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">
                      Regulatory Mastery
                    </h4>
                    <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                      Expert navigation of local zoning laws and permit
                      processes.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="mt-1">
                    <Globe className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">
                      Global Standards
                    </h4>
                    <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                      Technical precision meeting international benchmarks.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="flex-1 flex items-center justify-center lg:justify-end"
            >
              <div className="grid grid-cols-2 gap-4 w-full max-w-lg">
                <div className="space-y-4 mt-12">
                  <img
                    src="https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80"
                    alt="Architecture detail"
                    className="h-48 w-full object-cover rounded-xl shadow-md"
                    referrerPolicy="no-referrer"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80"
                    alt="Office interior"
                    className="h-32 w-full object-cover rounded-xl shadow-md"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="space-y-4">
                  <img
                    src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80"
                    alt="Architects working"
                    className="h-32 w-full object-cover rounded-xl shadow-md"
                    referrerPolicy="no-referrer"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                    alt="Modern building"
                    className="h-48 w-full object-cover rounded-xl shadow-md"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="w-full bg-[#101922] py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-800">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center flex flex-col items-center gap-8"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Ready to optimize your project's potential?
          </h2>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl leading-relaxed">
            Schedule a consultation with our strategic team in Casablanca to
            discuss feasibility, sustainability, and technical execution.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-4">
            <Link
              to="/contact"
              className="flex items-center justify-center gap-2 rounded-lg h-14 px-8 bg-white hover:bg-gray-100 transition-colors text-black text-lg font-bold w-full sm:w-auto"
            >
              <span>Request Consultation</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/contact"
              className="flex items-center justify-center gap-2 rounded-lg h-14 px-8 bg-transparent border border-slate-600 hover:bg-white/10 hover:border-white transition-colors text-white text-lg font-medium w-full sm:w-auto"
            >
              <span>Contact Studio</span>
            </Link>
          </div>
          <p className="text-slate-500 text-sm mt-4">
            Or call us directly at{" "}
            <span className="text-slate-300 font-semibold">
              {SITE_CONTACT.phoneDisplay}
            </span>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
