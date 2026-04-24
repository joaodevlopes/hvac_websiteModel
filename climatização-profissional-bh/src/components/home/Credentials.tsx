import { motion } from 'motion/react';

export default function Credentials() {
  return (
    <section className="py-20 px-6 bg-white border-t border-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-brand-deep rounded-full flex items-center justify-center text-white font-bold text-xl mb-3">
              CREA
            </div>
            <p className="text-[10px] font-bold tracking-widest uppercase">Certificação Federal</p>
          </div>
          
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-brand-sky rounded-full flex items-center justify-center text-white font-bold text-xl mb-3">
              ISO
            </div>
            <p className="text-[10px] font-bold tracking-widest uppercase">Qualidade 9001</p>
          </div>

          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/d/df/Samsung_Logo.svg" 
            alt="Partner" 
            className="h-8 md:h-12"
          />
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Logo-Lg-Electronics.svg/1024px-Logo-Lg-Electronics.svg.png" 
            alt="Partner" 
            className="h-8 md:h-12"
          />
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/3/36/Logo_Emerson_Electric.svg" 
            alt="Partner" 
            className="h-8 md:h-12"
          />
        </div>
      </div>
    </section>
  );
}
