import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    q: "Qual a periodicidade ideal para limpeza do ar-condicionado?",
    a: "Para uso residencial intenso, recomendamos a cada 6 meses. Para ambientes comerciais com PMOC obrigatório, o ciclo pode ser mensal ou trimestral dependendo da carga térmica."
  },
  {
    q: "Vocês fazem instalação em prédios com fachada tombada?",
    a: "Sim, realizamos estudos de viabilidade técnica para instalação em locais com restrições arquitetônicas, utilizando evaporadoras integradas ou sistemas multide Split."
  },
  {
    q: "Quanto tempo dura a instalação de um sistema Split?",
    a: "Uma instalação padrão costuma levar entre 4 a 6 horas por unidade, incluindo vácuo, testes de estanqueidade e isolamento térmico."
  },
  {
    q: "Qual a garantia oferecida nos serviços?",
    a: "Oferecemos 90 dias de garantia legal sobre a mão de obra, além da garantia do fabricante que pode chegar a 10 anos para compressores Inverter quando instalado por nossa rede autorizada."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 px-6 bg-brand-ice/20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <HelpCircle className="mx-auto text-brand-sky mb-4" size={48} />
          <h2 className="text-4xl font-bold text-brand-deep">Dúvidas Frequentes</h2>
          <p className="text-slate-500 mt-4">Transparência e clareza para sua decisão.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((item, i) => (
            <div key={i} className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full p-6 text-left flex justify-between items-center hover:bg-slate-50 transition-colors"
              >
                <span className="font-bold text-brand-deep pr-8">{item.q}</span>
                <motion.div
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown size={20} className="text-brand-sky" />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-50 pt-4">
                      {item.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
