import { motion } from 'motion/react';
import { projects } from '../data';

export default function ProjectGallery() {
  return (
    <section id="projects" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Project Gallery</h2>
          <p className="mt-4 text-xl text-slate-600">Surgical precision in every removal and installation.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100"
            >
              <div className="grid grid-cols-2">
                <div className="relative group">
                  <span className="absolute top-4 left-4 z-10 bg-slate-900/80 text-white text-xs px-2 py-1 rounded">BEFORE</span>
                  <img
                    src={project.beforeImage}
                    alt={`${project.title} Before`}
                    className="h-64 w-full object-cover transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="relative group border-l border-gray-100">
                  <span className="absolute top-4 left-4 z-10 bg-blue-600/80 text-white text-xs px-2 py-1 rounded">AFTER</span>
                  <img
                    src={project.afterImage}
                    alt={`${project.title} After`}
                    className="h-64 w-full object-cover transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{project.title}</h3>
                <p className="text-slate-600">{project.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
