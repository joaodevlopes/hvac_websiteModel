import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Ana Carla Silveira",
    role: "Proprietária em Lourdes",
    text: "Instalamos o sistema completo em nosso apartamento e o silêncio é impressionante. A equipe foi extremamente cuidadosa com a limpeza durante a obra.",
    avatar: "https://i.pravatar.cc/150?u=ana"
  },
  {
    name: "Marcos Paulo",
    role: "Diretor da Tech Solutions",
    text: "Manter o ar condicionado da empresa em dia é vital para a produtividade. O atendimento deles é pontual e muito técnico. Nota 10.",
    avatar: "https://i.pravatar.cc/150?u=marcos"
  },
  {
    name: "Juliana Mendes",
    role: "Arquiteta",
    text: "Como arquiteta, prezo pelo design. Eles conseguem integrar as evaporadoras de forma harmônica nos meus projetos.",
    avatar: "https://i.pravatar.cc/150?u=ju"
  }
];

export default function SocialProof() {
  return (
    <section className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-16 mb-20">
          <div className="w-full md:w-1/3 p-10 bg-brand-deep rounded-[40px] text-white flex flex-col items-center text-center shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-sky/20 rounded-full blur-3xl" />
            <h4 className="text-6xl font-bold mb-2">5.0</h4>
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} fill="#FACC15" color="#FACC15" size={24} />)}
            </div>
            <p className="font-semibold tracking-[0.2em] uppercase text-xs opacity-70 mb-6">Nota Máxima no Google</p>
            <div className="w-full h-px bg-white/20 mb-6" />
            <p className="text-slate-300 text-sm italic">"Referência em climatização corporativa e residencial em BH"</p>
          </div>
          
          <div className="w-full md:w-2/3">
            <span className="text-brand-sky font-bold text-xs uppercase tracking-[0.3em] mb-4 block">
              Testemunhos
            </span>
            <h2 className="text-4xl font-bold text-brand-deep mb-8 leading-tight">
              O que dizem nossos <br /> clientes satisfeitos.
            </h2>
            <p className="text-slate-500 text-lg font-light leading-relaxed">
              A satisfação de quem confia em nosso trabalho é o que nos move a buscar sempre a perfeição técnica em cada instalação.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="p-10 rounded-3xl border border-slate-100 bg-slate-50/50 relative group transition-all"
            >
              <Quote className="absolute top-8 right-8 text-brand-sky/10" size={60} />
              <div className="flex items-center gap-4 mb-8">
                <img src={item.avatar} alt={item.name} className="w-14 h-14 rounded-full border-2 border-white shadow-md" />
                <div>
                  <h5 className="font-bold text-brand-deep">{item.name}</h5>
                  <p className="text-xs text-slate-400 uppercase tracking-widest">{item.role}</p>
                </div>
              </div>
              <p className="text-slate-600 leading-relaxed italic relative z-10">
                "{item.text}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
