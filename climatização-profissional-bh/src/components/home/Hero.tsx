import { motion } from 'motion/react';
import { MessageSquare, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="inicio" className="relative h-screen w-full overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1600585154340-be6199f7d009?auto=format&fit=crop&q=80&w=2000" 
          alt="Modern Architecture" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-deep/80 via-brand-deep/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-6 flex flex-col justify-center items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl"
        >
          <span className="inline-block px-4 py-1.5 bg-brand-sky/20 backdrop-blur-md border border-brand-sky/30 text-brand-sky text-xs font-bold tracking-[0.3em] uppercase rounded-full mb-6">
            Líder em Conforto Térmico
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6 tracking-tight">
            Climatização <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-sky to-brand-ice">
              Profissional em BH
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-200 mb-10 leading-relaxed font-light">
            Sistemas inteligentes de ar-condicionado para residências de luxo e empresas que buscam eficiência, silêncio e ar puro.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button className="btn-primary flex items-center gap-3 group">
              Solicitar Orçamento 
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white font-semibold rounded-full hover:bg-white/20 transition-all">
              Nossos Projetos
            </button>
          </div>
        </motion.div>
      </div>

      {/* Pulsating WhatsApp Button */}
      <motion.a
        href="https://wa.me/5531999999999"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 1 }}
        className="fixed bottom-8 right-8 z-[100] w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white shadow-2xl animate-whatsapp"
      >
        <MessageSquare size={32} />
      </motion.a>

      {/* Decorative Blur */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-brand-sky/20 rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
}
