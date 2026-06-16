import { Star, MapPin, Phone, Clock, Instagram, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white border-t border-bakery-200/40 text-bakery-900 pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div>
            <h3 className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 rounded-full bg-bakery-action flex items-center justify-center text-white font-serif italic text-xl">Y</div>
              <span className="font-serif text-2xl font-bold tracking-tight">
                Yasmins <span className="text-bakery-action italic font-normal">Bakery</span>
              </span>
            </h3>
            <p className="text-bakery-800 mb-6 leading-relaxed">
              Freshly made cakes, celebration bakes and homemade food loved by Middlesbrough locals. Premium quality, affordable prices.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-bakery-200 bg-bakery-100 flex items-center justify-center hover:bg-bakery-action hover:text-white hover:border-bakery-action transition-all">
                <Instagram className="w-5 h-5 text-current" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-bakery-200 bg-bakery-100 flex items-center justify-center hover:bg-bakery-action hover:text-white hover:border-bakery-action transition-all">
                <Facebook className="w-5 h-5 text-current" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-bakery-900 mb-6 uppercase tracking-widest text-[10px]">Navigation</h4>
            <ul className="space-y-4 text-bakery-800 text-sm font-medium">
              <li><a href="#menu" className="hover:text-bakery-action transition-colors">Menu & Favourites</a></li>
              <li><a href="#custom-cakes" className="hover:text-bakery-action transition-colors">Custom Cakes</a></li>
              <li><a href="#catering" className="hover:text-bakery-action transition-colors">Buffets & Catering</a></li>
              <li><a href="#gallery" className="hover:text-bakery-action transition-colors">Gallery</a></li>
              <li><a href="#faq" className="hover:text-bakery-action transition-colors">FAQs</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-bakery-900 mb-6 uppercase tracking-widest text-[10px]">Contact Us</h4>
            <ul className="space-y-4 text-bakery-800 text-sm font-medium">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 text-bakery-action flex-shrink-0 mt-0.5" />
                <span>Parliament Rd,<br/>Middlesbrough TS1 4JE</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-bakery-action flex-shrink-0" />
                <a href="tel:01642242737" className="hover:text-bakery-900 transition-colors">01642 242737</a>
              </li>
              <li className="flex items-start">
                <Clock className="w-5 h-5 mr-3 text-bakery-action flex-shrink-0 mt-0.5" />
                <span>Mon–Sun: 9:30am–4:00pm</span>
              </li>
            </ul>
          </div>

          {/* Review Snippet */}
          <div>
            <h4 className="font-bold text-bakery-900 mb-6 uppercase tracking-widest text-[10px]">Customer Rating</h4>
            <div className="bg-bakery-100 p-6 rounded-3xl border border-bakery-200/50 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5">
                 <Star className="w-24 h-24" />
              </div>
              <div className="flex text-yellow-400 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current relative z-10" />
                ))}
              </div>
              <p className="text-xl font-serif text-bakery-900 mb-1 relative z-10">4.1 / 5.0</p>
              <p className="text-bakery-800 text-xs mb-4 relative z-10">Based on 122 Google Reviews</p>
              <a href="#" className="inline-block text-xs font-bold tracking-widest uppercase text-bakery-action hover:text-bakery-900 transition-colors relative z-10">
                Read all reviews &rarr;
              </a>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-bakery-200/40 flex flex-col md:flex-row justify-between items-center text-xs font-medium text-bakery-800">
          <p>© {new Date().getFullYear()} Yasmins Bakery. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-bakery-900 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-bakery-900 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
