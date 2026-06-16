import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const reviews = [
  {
    text: "Cake exceeded expectations and tasted wonderful. Ordered a custom birthday cake and the sponge was so light and fluffy.",
    author: "Sarah J.",
    date: "1 week ago"
  },
  {
    text: "Fresh food at reasonable prices. The daily specials are amazing and you can really taste the quality ingredients.",
    author: "Michael T.",
    date: "3 weeks ago"
  },
  {
    text: "Amazing birthday cakes! The team at Yasmins really listened to what we wanted. Looked great and tasted even better.",
    author: "Emma W.",
    date: "1 month ago"
  },
  {
    text: "Guests kept asking who catered the event. The buffet spread was beautifully presented and delicious. Highly recommend!",
    author: "David R.",
    date: "2 months ago"
  }
];

export function SocialProof() {
  return (
    <section className="py-24 bg-bakery-100 border-b border-bakery-200">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-serif text-bakery-900 mb-6"
          >
            Loved By Customers Across <span className="italic text-bakery-action">Middlesbrough</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-bakery-800 text-lg"
          >
            Don't just take our word for it. Here is what our community has to say about our fresh bakes and catering.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`p-8 rounded-3xl shadow-lg flex flex-col justify-between ${
                index % 2 === 0 
                ? 'bg-bakery-action text-white' 
                : 'bg-white border border-bakery-200/30 text-bakery-900'
              }`}
            >
              <div className="flex flex-col items-center text-center">
                <div className={`text-3xl mb-2 ${index % 2 === 0 ? 'text-white/80' : 'text-bakery-200'}`}>“</div>
                <p className="text-sm italic leading-relaxed mb-6">"{review.text}"</p>
              </div>
              <div className="mt-auto text-center border-t border-current/10 pt-4">
                <p className="text-[10px] font-bold uppercase tracking-widest">— {review.author}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
