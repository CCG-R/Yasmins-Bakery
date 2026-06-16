import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const products = [
  {
    title: "Celebration Cakes",
    desc: "Custom designs for your special moments.",
    image: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?q=80&w=800&auto=format&fit=crop",
    link: "#custom-cakes"
  },
  {
    title: "Fresh Pastries",
    desc: "Baked fresh daily, perfect for mornings.",
    image: "https://images.unsplash.com/photo-1549503402-236b22eb8cb9?q=80&w=800&auto=format&fit=crop",
    link: "#menu"
  },
  {
    title: "Buffets & Catering",
    desc: "Show-stopping spreads for any event.",
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=800&auto=format&fit=crop",
    link: "#catering"
  }
];

export function FeaturedProducts() {
  return (
    <section className="py-24 bg-white" id="menu">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-serif text-bakery-900 mb-4"
            >
              Fresh <span className="italic text-bakery-action">Favourites</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-bakery-800"
            >
              Made from scratch daily using quality ingredients.
            </motion.p>
          </div>
          <motion.a 
            href="#full-menu"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="hidden md:flex items-center text-bakery-action font-medium hover:text-[#b07060] transition-colors"
          >
            View all categories <ArrowRight className="ml-2 w-4 h-4" />
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.a
              key={index}
              href={product.link}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="group block"
            >
              <div className="relative overflow-hidden rounded-3xl shadow-xl aspect-[4/5] mb-6">
                <div className="absolute inset-0 bg-gradient-to-t from-bakery-900/60 to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity" />
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <h3 className="font-serif text-xl mb-2 text-bakery-900 group-hover:text-bakery-action transition-colors">{product.title}</h3>
              <p className="text-sm text-bakery-800 mb-4 leading-relaxed">{product.desc}</p>
              <span className="inline-flex items-center text-[10px] font-bold uppercase tracking-widest text-bakery-action transition-colors">
                Explore <ArrowRight className="ml-2 w-4 h-4" />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
