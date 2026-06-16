import { motion } from 'motion/react';
import { Menu, Phone, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/50 backdrop-blur-md shadow-sm border-b border-bakery-200/40 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between pointer-events-auto">
        <a href="#" className="flex-shrink-0 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-bakery-action flex items-center justify-center text-white font-serif italic text-xl">Y</div>
          <span className="font-serif text-2xl font-bold text-bakery-900 tracking-tight">
            Yasmins <span className="text-bakery-action italic font-normal">Bakery</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#menu" className="text-sm font-bold uppercase tracking-widest hover:text-bakery-action transition-colors">Menu</a>
          <a href="#custom-cakes" className="text-sm font-bold uppercase tracking-widest hover:text-bakery-action transition-colors">Custom Cakes</a>
          <a href="#catering" className="text-sm font-bold uppercase tracking-widest hover:text-bakery-action transition-colors">Catering</a>
          <a href="#gallery" className="text-sm font-bold uppercase tracking-widest hover:text-bakery-action transition-colors">Gallery</a>
        </nav>

        <div className="hidden md:flex items-center space-x-4">
          <a href="tel:01642242737" className="flex items-center text-xs font-bold uppercase tracking-widest bg-bakery-900 text-bakery-100 px-5 py-2.5 rounded-full hover:bg-bakery-800 transition-colors shadow-sm">
            <Phone className="w-4 h-4 mr-2" />
            01642 242737
          </a>
          <a 
            href="#custom-cakes"
            className="border-2 border-bakery-200 text-bakery-900 bg-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-bakery-100 transition-colors"
          >
            Order Now
          </a>
        </div>

        {/* Mobile Nav Toggle */}
        <button 
          className="md:hidden text-bakery-900"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-bakery-100 shadow-lg py-6 px-4 md:hidden flex flex-col space-y-4"
        >
          <a href="#menu" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium hover:text-bakery-action">Menu</a>
          <a href="#custom-cakes" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium hover:text-bakery-action">Custom Cakes</a>
          <a href="#catering" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium hover:text-bakery-action">Catering</a>
          <a href="#gallery" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium hover:text-bakery-action">Gallery</a>
          <div className="pt-4 border-t border-bakery-200 flex flex-col space-y-4">
            <a href="tel:01642242737" className="flex items-center text-lg font-medium">
              <Phone className="w-5 h-5 mr-2 text-bakery-action" />
              01642 242737
            </a>
            <a 
              href="#custom-cakes"
              onClick={() => setIsMobileMenuOpen(false)}
              className="bg-bakery-900 text-center text-bakery-100 px-5 py-3 rounded-full font-medium"
            >
              Order Now
            </a>
          </div>
        </motion.div>
      )}
    </header>
  );
}
