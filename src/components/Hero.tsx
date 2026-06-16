import { motion } from 'motion/react';
import { Star, Phone } from 'lucide-react';
import heroImage from '../assets/images/hero_cake_natural_tones_1781528783009.jpg';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-bakery-100">
      {/* Background with slight parallax effect wrapper */}
      <div className="absolute top-0 right-0 lg:w-[45%] h-full z-0 opacity-20 lg:opacity-100">
        <motion.div 
          className="absolute inset-0 bg-cover bg-center lg:rounded-l-[3rem] shadow-xl"
          style={{ backgroundImage: `url(${heroImage})` }}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
        {/* Elegant overlay to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-bakery-100 via-bakery-100/50 to-transparent lg:rounded-l-[3rem]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6 flex flex-col lg:flex-row items-center">
        <div className="w-full lg:w-1/2 pt-12 pb-24 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-bakery-200 rounded-full mb-6 shadow-sm relative z-10"
          >
            <div className="flex text-yellow-400">
              <span className="text-sm">★★★★☆</span>
            </div>
            <span className="text-[10px] font-bold tracking-tighter uppercase text-bakery-900">
              4.1 Google Rating (122 Reviews)
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl lg:text-7xl font-serif text-bakery-900 leading-[0.95] mb-6 relative z-10"
          >
            Freshly Baked <br />
            <span className="italic font-light text-bakery-action">Happiness</span> <br />
            Made Daily.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-lg text-bakery-800 mb-10 max-w-lg leading-relaxed relative z-10"
          >
            Custom cakes, delicious bakes and catering made fresh in Middlesbrough. Family-run and loved by locals for over 10 years.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 relative z-10"
          >
            <a 
              href="#custom-cakes"
              className="px-8 py-4 bg-bakery-900 text-white rounded-full font-bold shadow-lg shadow-bakery-900/20 hover:scale-[1.02] active:scale-[0.98] transition-all text-center"
            >
              Order Your Cake
            </a>
            <a 
              href="#menu"
              className="px-8 py-4 bg-white border-2 border-bakery-200 rounded-full font-bold text-bakery-900 hover:bg-bakery-100 transition-all text-center"
            >
              View Menu
            </a>
          </motion.div>
          
          <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ duration: 1, delay: 1.2 }}
             className="mt-6 flex flex-wrap items-center gap-3 text-xs text-bakery-800 font-medium relative z-10"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span>Open Today: 9:30am–4:00pm</span>
            <span className="opacity-30 hidden sm:block">|</span>
            <span className="italic">“Popular celebration dates book quickly”</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
