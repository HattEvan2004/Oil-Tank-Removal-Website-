import { Shield } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/10 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-2">
            <Shield className="w-8 h-8 text-blue-400" />
            <span className="text-white text-xl font-bold tracking-tight uppercase">Halifax Oil <span className="text-blue-400">Tank Pros</span></span>
          </div>
          
          <div className="hidden md:flex space-x-8">
            <a href="#projects" className="text-white/80 hover:text-white transition-colors py-2 text-sm font-medium">Projects</a>
            <a href="#testimonials" className="text-white/80 hover:text-white transition-colors py-2 text-sm font-medium">Testimonials</a>
            <a href="#contact" className="px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded hover:bg-blue-500 transition-colors">Emergency Service</a>
          </div>
        </div>
      </div>
    </nav>
  );
}
