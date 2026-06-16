import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Cake, Sparkles, ChefHat, Heart, Send, Check } from 'lucide-react';

const steps = [
  { icon: Cake, title: "Choose Occasion", desc: "Birthday, wedding or just because." },
  { icon: Sparkles, title: "Tell Us Your Design", desc: "Share your vision and theme with us." },
  { icon: ChefHat, title: "We Bake Fresh", desc: "Handcrafted with the finest ingredients." },
  { icon: Heart, title: "Collect & Enjoy", desc: "Pick up in-store and celebrate!" }
];

export function CustomCake() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        setFileName(null);
        (e.target as HTMLFormElement).reset();
      }, 4000);
    }, 1500);
  };

  return (
    <section className="py-24 bg-bakery-200" id="custom-cakes">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Visual Process */}
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-serif text-bakery-900 mb-6"
            >
              Your Perfect Cake <br/> <span className="italic text-bakery-action">Starts Here</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-bakery-800 text-lg mb-12 max-w-md"
            >
              Every celebration deserves a showstopper. Let us create something beautiful and delicious for your special day.
            </motion.p>

            <div className="space-y-8">
              {steps.map((step, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (index * 0.1) }}
                  className="flex items-start"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white flex items-center justify-center border border-bakery-300 mr-6 shadow-sm">
                    <step.icon className="w-5 h-5 text-bakery-action" />
                  </div>
                  <div>
                    <h4 className="text-xl font-medium text-bakery-900 mb-1">Step {index + 1}: {step.title}</h4>
                    <p className="text-bakery-800">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-bakery-200/50"
          >
            <h3 className="text-2xl font-serif text-bakery-900 mb-6">Request a Quote</h3>
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-bakery-900 mb-2">Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-bakery-200 focus:outline-none focus:ring-2 focus:ring-bakery-action/50 bg-bakery-100" placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-bakery-900 mb-2">Phone</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-lg border border-bakery-200 focus:outline-none focus:ring-2 focus:ring-bakery-action/50 bg-bakery-100" placeholder="Your number" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-bakery-900 mb-2">Date Needed</label>
                  <input type="date" className="w-full px-4 py-3 rounded-lg border border-bakery-200 focus:outline-none focus:ring-2 focus:ring-bakery-action/50 bg-bakery-100" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-bakery-900 mb-2">Cake Type</label>
                  <select className="w-full px-4 py-3 rounded-lg border border-bakery-200 focus:outline-none focus:ring-2 focus:ring-bakery-action/50 bg-bakery-100 text-bakery-900">
                    <option>Birthday</option>
                    <option>Wedding</option>
                    <option>Anniversary</option>
                    <option>Custom/Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-bakery-900 mb-2">Description & Ideas</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-bakery-200 focus:outline-none focus:ring-2 focus:ring-bakery-action/50 bg-bakery-100 resize-none" placeholder="Tell us about flavours, colors, and theme..."></textarea>
              </div>

              {/* File upload integration */}
              <div>
                <label className="block text-sm font-medium text-bakery-900 mb-2">Inspiration Image (Optional)</label>
                <input 
                  type="file" 
                  className="hidden" 
                  ref={fileInputRef} 
                  accept="image/*"
                  onChange={(e) => setFileName(e.target.files?.[0]?.name || null)} 
                />
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-bakery-300 rounded-lg p-6 text-center bg-bakery-100 hover:bg-bakery-200 transition-colors cursor-pointer"
                >
                  <span className="text-sm text-bakery-800">
                    {fileName ? `File added: ${fileName}` : "Click to upload or drag and drop"}
                  </span>
                </div>
              </div>

              <button 
                type="submit"
                disabled={isSubmitting || isSuccess}
                className={`w-full py-4 rounded-full font-bold flex items-center justify-center shadow-lg transition-all ${
                  isSuccess 
                    ? 'bg-green-600 text-white shadow-green-600/20' 
                    : 'bg-bakery-900 text-white shadow-bakery-900/20 hover:scale-[1.02] active:scale-[0.98]'
                } ${isSubmitting ? 'opacity-80' : ''}`}
              >
                {isSubmitting ? (
                  'Sending...'
                ) : isSuccess ? (
                  <>Enquiry Sent! <Check className="w-4 h-4 ml-2" /></>
                ) : (
                  <>Send Enquiry <Send className="w-4 h-4 ml-2" /></>
                )}
              </button>
              <p className="text-center text-xs text-bakery-800 pt-2">We typically reply within 24 hours.</p>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
