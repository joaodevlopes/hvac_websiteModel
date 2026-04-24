import { motion } from 'motion/react';
import { Wind, Wrench, Layout, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: <Wind size={40} />,
    title: "Instalação",
    desc: "Dimensionamento técnico e instalação de sistemas Split, VRF e Central com acabamento impecável.",
    img: "https://images.unsplash.com/photo-1599394022918-6c274da2b115?auto=format&fit=crop&q=80&w=800"
  },
  {
    icon: <Wrench size={40} />,
    title: "Manutenção",
    desc: "Limpeza profunda (PMOC), recarga de gás e correções para garantir a pureza do ar e vida útil do aparelho.",
    img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800"
  },
  {
    icon: <Layout size={40} />,
    title: "Projetos",
    desc: "Consultoria completa para construtoras e arquitetos, integrando a climatização ao design de interiores.",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800"
  }
];

export default function Services() {
  return (
    <section id="servicos" className="py-24 px-6 bg-brand-ice/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-brand-sky font-bold text-xs uppercase tracking-[0.3em] mb-4 block">
            Nossos Serviços
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-brand-deep">
            Soluções Sob Medida
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100"
            >
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={service.img} 
                  alt={service.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-brand-deep/20 group-hover:bg-transparent transition-colors duration-500" />
                <div className="absolute bottom-6 left-6 w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-brand-sky shadow-lg group-hover:bg-brand-sky group-hover:text-white transition-all">
                  {service.icon}
                </div>
              </div>
              
              <div className="p-10">
                <h3 className="text-2xl font-bold text-brand-deep mb-4 group-hover:text-brand-sky transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-500 leading-relaxed mb-8">
                  {service.desc}
                </p>
                <a href="#" className="flex items-center gap-2 font-bold text-xs uppercase tracking-widest text-brand-deep group-hover:gap-4 transition-all">
                  Saiba mais <ArrowRight size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
