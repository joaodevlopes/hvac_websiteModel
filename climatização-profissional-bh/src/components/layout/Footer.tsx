import { Phone, Mail, MapPin, Instagram, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contato" className="bg-brand-deep text-white pt-24 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-brand-sky rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg">
                C
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-none tracking-tight">CLIMATIZAÇÃO</span>
                <span className="text-[10px] font-medium tracking-[0.2em] text-brand-sky">PROFISSIONAL BH</span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              Transformando ambientes com tecnologia e design térmico. Especialistas em conforto e eficiência energética em toda Belo Horizonte e região metropolitana.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-sky transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-sky transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-sky transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          <div>
            <h5 className="font-bold text-lg mb-8 relative">
              Serviços
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-brand-sky -mb-2" />
            </h5>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Instalação Residencial</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Climatização Corporativa</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sistemas VRF / Multi-Split</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Manutenção Preventiva (PMOC)</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cálculo de Carga Térmica</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-lg mb-8 relative">
              Onde Atendemos
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-brand-sky -mb-2" />
            </h5>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Lourdes / Savassi</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Belvedere / Vila da Serra</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pampulha / Castelo</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Nova Lima (Condomínios)</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Grande BH & Contagem</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-lg mb-8 relative">
              Contato
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-brand-sky -mb-2" />
            </h5>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <MapPin className="text-brand-sky shrink-0" size={24} />
                <span className="text-slate-400 text-sm">
                  Av. Contorno, 8000, Santo Agostinho, Belo Horizonte - MG
                </span>
              </li>
              <li className="flex gap-4">
                <Phone className="text-brand-sky shrink-0" size={24} />
                <span className="text-slate-400 text-sm">
                  (31) 3333-3333 <br />
                  (31) 99999-9999 (WhatsApp)
                </span>
              </li>
              <li className="flex gap-4">
                <Mail className="text-brand-sky shrink-0" size={24} />
                <span className="text-slate-400 text-sm">
                  contato@climatizacaobh.com.br
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 uppercase tracking-widest font-bold">
          <p>© 2026 Climatização Profissional BH | Todos os direitos reservados.</p>
          <p className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Termos</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
