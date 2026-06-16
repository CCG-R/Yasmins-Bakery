import { motion } from 'motion/react';
import { Phone, ArrowRight } from 'lucide-react';

export function FinalCTA() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-bakery-200 rounded-full blur-3xl opacity-50 transform translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-bakery-300 rounded-full blur-3xl opacity-30 transform -translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-3xl">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-serif text-bakery-900 mb-6 leading-tight"
        >
          Ready For Your Next <span className="italic text-bakery-action">Celebration?</span>
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-bakery-800 text-lg md:text-xl mb-10"
        >
          Whether it's a bespoke cake or a full catering spread, we're here to make your day delicious. Give our friendly team a call or order online.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-4"
        >
          <a 
            href="tel:01642242737"
            className="w-full sm:w-auto flex items-center justify-center bg-bakery-900 text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-bakery-900/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <Phone className="w-5 h-5 mr-2" />
            Call Now: 01642 242737
          </a>
          <a 
            href="#custom-cakes"
            className="w-full sm:w-auto flex items-center justify-center bg-white text-bakery-900 border-2 border-bakery-200 px-8 py-4 rounded-full font-bold hover:bg-bakery-100 transition-all"
          >
            Order A Cake
            <ArrowRight className="w-5 h-5 ml-2 text-bakery-action" />
          </a>
        </motion.div>

        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           transition={{ delay: 0.4 }}
           className="mt-8 text-sm text-bakery-800"
        >
          Open Mon–Sun, 9:30am–4:00pm in Middlesbrough
        </motion.div>
      </div>
    </section>
  );
}
