import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { testimonials } from '../data';

export default function TestimonialCarousel() {
  return (
    <section className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <h2 className="text-3xl font-bold sm:text-4xl">Client Testimonials</h2>
        <p className="mt-4 text-slate-400">Trusted by hundreds of property owners across HRM.</p>
      </div>

      <div className="relative">
        <div className="flex gap-8 px-4 overflow-x-auto pb-8 snap-x no-scrollbar">
          {testimonials.map((t) => (
            <motion.div
              key={t.id}
              whileHover={{ y: -5 }}
              className="flex-shrink-0 w-full sm:w-[400px] bg-slate-800 p-8 rounded-2xl border border-slate-700 snap-center"
            >
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-lg text-slate-100 mb-6 italic">"{t.quote}"</p>
              <div>
                <p className="font-bold text-white text-lg">{t.name}</p>
                <p className="text-blue-400 text-sm">{t.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
