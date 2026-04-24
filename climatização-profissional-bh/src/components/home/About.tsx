import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <section id="sobre" className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20 items-center">
        {/* Layered Images */}
        <div className="relative w-full md:w-1/2 group">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative z-10 rounded-2xl overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=1000" 
              alt="Technician at work" 
              className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="absolute -bottom-10 -right-10 z-20 w-3/5 h-64 border-8 border-white rounded-2xl overflow-hidden shadow-2xl hidden md:block"
          >
            <img 
              src="https://images.unsplash.com/photo-1621905252507-b35482cdca4b?auto=format&fit=crop&q=80&w=600" 
              alt="Air filter detail" 
              className="w-full h-full object-cover"
            />
          </motion.div>
          
          {/* Accent Blobs */}
          <div className="absolute -top-10 -left-10 w-32 h-32 bg-brand-sky rounded-full blur-3xl opacity-20" />
        </div>

        {/* Text Content */}
        <div className="w-full md:w-1/2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-brand-sky font-bold text-xs uppercase tracking-[0.3em] mb-4 block">
              Quem Somos
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-brand-deep leading-tight mb-8">
              Excelência em Ar <br />
              <span className="text-slate-400">Desde 2012 em BH.</span>
            </h2>
            <p className="text-slate-600 mb-8 text-lg leading-relaxed font-light">
              Fundada com o propósito de elevar o padrão de climatização no estado, nossa empresa combina engenharia de ponta com um atendimento personalizado para transformar ambientes através do ar puro.
            </p>

            <div className="space-y-4 mb-10">
              {[
                "Projetos personalizados para cada ambiente.",
                "Equipe técnica credenciada pelo CREA.",
                "Uso exclusivo de peças originais e sustentáveis.",
                "Garantia estendida em todos os serviços."
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                  <CheckCircle2 className="text-brand-sky shrink-0" size={24} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <button className="px-10 py-4 border-2 border-brand-deep text-brand-deep font-bold rounded-full hover:bg-brand-deep hover:text-white transition-all duration-300">
              Conheça Nossa História
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
