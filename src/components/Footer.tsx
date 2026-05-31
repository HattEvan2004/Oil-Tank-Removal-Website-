import { Shield, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <Shield className="w-8 h-8 text-blue-500" />
              <span className="text-white text-xl font-bold tracking-tight uppercase">Halifax Oil Tank Pros</span>
            </div>
            <p className="max-w-sm mb-6">
              The HRM's most trusted oil tank specialists. Licensed, insured, and dedicated to environmental safety.
            </p>
            <div className="flex space-x-4">
              {/* Trust Logos Placeholder */}
              <div className="h-8 w-px bg-slate-800"></div>
              <p className="text-xs uppercase tracking-widest text-slate-500 flex items-center">Established 2012</p>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm">
                <Phone className="w-5 h-5 text-blue-500 shrink-0" />
                <span>(902) 555-0123</span>
              </li>
              <li className="flex items-start space-x-3 text-sm">
                <Mail className="w-5 h-5 text-blue-500 shrink-0" />
                <span>office@halifaxtankpros.ca</span>
              </li>
              <li className="flex items-start space-x-3 text-sm">
                <MapPin className="w-5 h-5 text-blue-500 shrink-0" />
                <span>Halifax, Nova Scotia, Canada</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Services</h4>
            <ul className="space-y-3 text-sm">
              <li>Residential Tank Removal</li>
              <li>New Tank Installation</li>
              <li>Soil Remediation</li>
              <li>Emergency Leak Response</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-900 text-xs flex flex-col md:row justify-between items-center opacity-50">
          <p>© 2024 Halifax Oil Tank Pros. All rights reserved.</p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
