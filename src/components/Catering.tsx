import { motion } from 'motion/react';
import { Check } from 'lucide-react';

export function Catering() {
  return (
    <section className="py-24 bg-white" id="catering">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-16">
          
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-lg"
            >
              <img 
                src="https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=1200&auto=format&fit=crop" 
                alt="Beautiful Catering Buffet Spread"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bakery-900/60 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl">
                  <p className="italic font-serif text-bakery-900 text-lg mb-2">
                    "Guests kept asking who catered the event. The spread was beautiful!"
                  </p>
                  <p className="text-sm font-semibold text-bakery-800">— Emma & David</p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="w-full lg:w-1/2">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-serif text-bakery-900 mb-6"
            >
              Food That Brings <br/> <span className="italic text-bakery-action">Everyone Together</span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-bakery-800 text-lg mb-10 leading-relaxed"
            >
              From corporate lunches to family gatherings, our catering packages are designed to impress. We offer both traditional and modern menus made with locally sourced, fresh ingredients.
            </motion.p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              <div className="space-y-4">
                <h4 className="font-semibold text-bakery-900 mb-4 border-b border-bakery-200 pb-2">We Cater For</h4>
                {['Birthday Buffets', 'Office Lunches', 'Family Events', 'Anniversaries'].map((item, i) => (
                  <div key={i} className="flex items-center text-bakery-800">
                    <Check className="w-5 h-5 text-bakery-action mr-3 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                <h4 className="font-semibold text-bakery-900 mb-4 border-b border-bakery-200 pb-2">Menu Highlights</h4>
                {['Assorted Sandwiches', 'Savory Pastries', 'Mini Desserts', 'Fresh Fruit Platters'].map((item, i) => (
                  <div key={i} className="flex items-center text-bakery-800">
                    <Check className="w-5 h-5 text-bakery-action mr-3 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <a 
                href="tel:01642242737"
                className="inline-flex items-center justify-center bg-bakery-900 text-white px-8 py-4 rounded-full font-medium hover:bg-bakery-800 transition-colors shadow-sm"
              >
                Call to Discuss Packages
              </a>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
