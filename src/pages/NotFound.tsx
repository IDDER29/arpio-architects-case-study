import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-center pt-20">
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
        backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 0, 0, 0.1) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }}></div>
      
      <div className="relative z-10 max-w-2xl">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-9xl font-black text-slate-100 mb-8 tracking-tighter"
        >
          404
        </motion.h1>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl font-bold text-slate-900 mb-6 tracking-tight"
        >
          Page Not Found
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg text-slate-600 mb-12 font-light leading-relaxed"
        >
          The architectural space you are looking for does not exist or has been relocated. Let's guide you back to our foundation.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link 
            to="/" 
            className="bg-black text-white px-8 py-4 text-sm uppercase tracking-widest font-bold hover:bg-gray-800 transition-colors flex items-center gap-2 group"
          >
            Return Home <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link 
            to="/projects" 
            className="border-b border-black pb-1 text-sm uppercase tracking-widest font-bold hover:text-gray-600 transition-colors"
          >
            View Our Work
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
