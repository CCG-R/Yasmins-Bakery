import { motion } from 'motion/react';
import { Clock, Tag, Heart, PenTool, Sparkles, MapPin } from 'lucide-react';

const reasons = [
  { icon: Clock, title: "Fresh Daily", desc: "Baked from scratch every morning." },
  { icon: Tag, title: "Affordable Prices", desc: "Quality food that won't break the bank." },
  { icon: MapPin, title: "Trusted Local", desc: "A true Middlesbrough community favourite." },
  { icon: PenTool, title: "Custom Orders", desc: "If you can dream it, we can bake it." },
  { icon: Heart, title: "Friendly Service", desc: "We welcome you like family." },
  { icon: Sparkles, title: "Quality Ingredients", desc: "Only the best goes into our bakes." }
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-bakery-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-serif text-bakery-900 mb-6"
          >
            Why Choose <span className="italic text-bakery-action">Yasmins</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-bakery-800 text-lg"
          >
            We put our heart into every batch, making sure you get the freshest, most delicious bakes possible.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl text-center border border-bakery-200/50 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-bakery-200 mb-6">
                <reason.icon className="w-6 h-6 text-bakery-action" />
              </div>
              <h3 className="text-xl font-medium text-bakery-900 mb-3">{reason.title}</h3>
              <p className="text-bakery-800">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
