import { motion } from 'motion/react';
import { Award, ShieldCheck, Zap } from 'lucide-react';

const stats = [
  {
    icon: <Award className="text-brand-sky" size={32} />,
    title: "CERTIFICAÇÃO CREA",
    desc: "Engenharia registrada e profissionais qualificados."
  },
  {
    icon: <ShieldCheck className="text-brand-sky" size={32} />,
    title: "TECNOLOGIA INVERTER",
    desc: "Sistemas sustentáveis com até 60% de economia."
  },
  {
    icon: <Zap className="text-brand-sky" size={32} />,
    title: "ATENDIMENTO 24H",
    desc: "Suporte especializado para manutenções urgentes."
  }
];

export default function Stats() {
  return (
    <section className="relative z-10 -mt-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-0 rounded-2xl overflow-hidden shadow-2xl bg-white border border-slate-100">
        {stats.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className={`p-10 flex flex-col items-center text-center transition-colors hover:bg-slate-50 ${
              index !== stats.length - 1 ? 'md:border-r border-slate-100' : ''
            }`}
          >
            <div className="mb-4 bg-brand-ice p-4 rounded-2xl">
              {item.icon}
            </div>
            <h4 className="font-bold text-brand-deep text-sm tracking-widest uppercase mb-2">
              {item.title}
            </h4>
            <p className="text-slate-500 text-sm leading-relaxed">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
