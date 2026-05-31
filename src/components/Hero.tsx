import { motion } from 'motion/react';
import { Anchor } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative h-screen min-h-[600px] w-full flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2000&auto=format&fit=crop" // Professional engineering/crew
          alt="Halifax Professional Crew mid-job"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-slate-900/60 transition-opacity"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="flex items-center space-x-2 text-blue-400 mb-6 tracking-widest text-sm font-bold uppercase">
            <Anchor className="w-5 h-5" />
            <span>Serving Halifax & Entire HRM</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-8">
            Safe Removals. <br />
            Clean Properties. <br />
            <span className="text-blue-400">Peace of Mind.</span>
          </h1>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <a
              href="#contact"
              className="px-8 py-5 bg-white text-slate-900 text-center font-bold rounded-lg hover:bg-gray-100 transition-colors shadow-lg shadow-white/10"
            >
              Get a Free Quote
            </a>
            <a
              href="#projects"
              className="px-8 py-5 border-2 border-white/30 text-white text-center font-bold rounded-lg hover:bg-white/10 transition-colors backdrop-blur-sm"
            >
              View Our Work
            </a>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
      >
        <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent"></div>
      </motion.div>
    </div>
  );
}
