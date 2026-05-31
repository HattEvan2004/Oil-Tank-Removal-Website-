import { motion } from 'motion/react';
import { Shield, CheckCircle, Award } from 'lucide-react';

export default function TrustSection() {
  const credentials = [
    {
      icon: <Award className="w-10 h-10 text-navy-900" />,
      title: 'BBB Accredited',
      description: 'A+ Rated professional business serving Nova Scotia for over a decade.',
    },
    {
      icon: <CheckCircle className="w-10 h-10 text-navy-900" />,
      title: 'NS Govt Certified',
      description: 'Fully licensed by the Nova Scotia Government for hazardous materials handling.',
    },
    {
      icon: <Shield className="w-10 h-10 text-navy-900" />,
      title: 'Fully Insured',
      description: 'Comprehensive environmental and liability coverage for your peace of mind.',
    },
  ];

  return (
    <section className="py-16 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {credentials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center text-center space-y-4"
            >
              <div className="p-3 bg-gray-50 rounded-full">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
              <p className="text-slate-600 max-w-xs">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
