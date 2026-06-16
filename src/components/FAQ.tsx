import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "How do I order a custom cake?",
    answer: "You can order a custom cake by filling out the enquiry form in our Custom Cakes section, calling us directly, or popping into the shop. We'll discuss your design, flavours, and confirm the details with you."
  },
  {
    question: "How much notice do you need?",
    answer: "For standard celebration cakes, we kindly ask for at least 3-5 days notice. For highly detailed custom designs or large catering orders, 1-2 weeks notice is ideal."
  },
  {
    question: "Do you cater events?",
    answer: "Yes! We provide beautiful buffet and catering spreads for birthdays, office lunches, anniversaries, and family events. Give us a call to discuss our menu options and packages."
  },
  {
    question: "Can dietary requirements be accommodated?",
    answer: "We strive to accommodate dietary needs where possible. Please speak to us directly about your specific requirements, but please note our kitchen handles allergens like gluten, dairy, and nuts."
  },
  {
    question: "What are your opening hours?",
    answer: "We are open Monday to Sunday, from 9:30am to 4:00pm. Feel free to stop by for a fresh pastry or to discuss an order!"
  },
  {
    question: "How do collections work?",
    answer: "All orders can be collected from our shop at Parliament Rd, Middlesbrough TS1 4JE during our normal opening hours. We'll agree on a specific day when you place your order."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-bakery-200" id="faq">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-serif text-bakery-900 mb-6"
          >
            Frequently Asked <span className="italic text-bakery-action">Questions</span>
          </motion.h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-bakery-200/50"
            >
              <button 
                className="w-full px-6 py-5 text-left flex justify-between items-center bg-transparent focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-medium text-bakery-900 text-lg">{faq.question}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-bakery-800 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} 
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-bakery-800 border-t border-bakery-100 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
