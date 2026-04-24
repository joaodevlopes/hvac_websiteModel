import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Mail } from 'lucide-react';

export default function Navbar() {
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
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white/80 backdrop-blur-lg shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-brand-deep">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-brand-sky rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg">
            C
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg leading-none tracking-tight">CLIMATIZAÇÃO</span>
            <span className="text-[10px] font-medium tracking-[0.2em] text-brand-sky">PROFISSIONAL BH</span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 font-medium text-sm tracking-wide">
          <a href="#inicio" className="hover:text-brand-sky transition-colors">Início</a>
          <a href="#sobre" className="hover:text-brand-sky transition-colors">Quem Somos</a>
          <a href="#servicos" className="hover:text-brand-sky transition-colors">Serviços</a>
          <a href="#faq" className="hover:text-brand-sky transition-colors">FAQ</a>
          <a 
            href="#contato" 
            className="px-6 py-2.5 border-2 border-brand-sky text-brand-sky rounded-full hover:bg-brand-sky hover:text-white transition-all duration-300"
          >
            Orçamento
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-brand-deep" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-slate-100 py-8 px-6 flex flex-col gap-6 md:hidden"
          >
            <a href="#inicio" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Início</a>
            <a href="#sobre" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Quem Somos</a>
            <a href="#servicos" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Serviços</a>
            <a href="#faq" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>FAQ</a>
            <button className="btn-primary w-full shadow-md">Falar com Consultor</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
