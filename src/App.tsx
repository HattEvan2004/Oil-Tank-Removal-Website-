import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustSection from './components/TrustSection';
import ProjectGallery from './components/ProjectGallery';
import TestimonialCarousel from './components/TestimonialCarousel';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      <main>
        <Hero />
        <TrustSection />
        <ProjectGallery />
        <TestimonialCarousel />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
