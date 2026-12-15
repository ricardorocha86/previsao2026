import React from 'react';
import { Trophy, ShieldCheck } from 'lucide-react';
import bannerImage from '../assets/banner2.webp';

type HomeViewTarget = 'copa';

interface HeroProps {
  onNavigate: (view: HomeViewTarget) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section className="relative overflow-hidden bg-brand-light text-brand-dark">
      <div className="absolute inset-0">
        <img
          src={bannerImage}
          alt=""
          className="h-full w-full object-cover object-center opacity-90"
          decoding="async"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(241,241,241,0.92)_0%,rgba(241,241,241,0.75)_35%,rgba(241,241,241,0.3)_60%,rgba(241,241,241,0)_80%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1080px] px-4 py-12 sm:px-6 md:py-14 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="mb-4 inline-flex items-center gap-3 border border-brand-dark/10 bg-white/60 px-4 py-2 text-[11px] font-bold uppercase text-brand-dark/70 backdrop-blur-md">
            <ShieldCheck className="h-4 w-4 text-brand-green" />
            Cobertura da Copa do Mundo 2026
          </h1>

          <div className="flex items-center">
            <img
              src="/assets/LogoMPrevisao.webp"
              alt="Previsão Esportiva"
              width="6250"
              height="3125"
              className="h-40 md:h-60 w-auto object-contain drop-shadow-[0_10px_40px_rgba(0,0,0,0.08)]"
              decoding="async"
            />
          </div>

          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-brand-dark/75 md:text-xl">
            A Espanha foi campeã. Reveja como as probabilidades das 48 seleções mudaram
            ao longo dos 104 jogos e compare as previsões com os resultados em campo.
          </p>

          <div className="mt-10 flex">
            <button
              type="button"
              onClick={() => onNavigate('copa')}
              className="inline-flex items-center justify-center gap-3 bg-brand-green px-5 sm:px-8 py-5 font-montserrat text-sm sm:text-base font-bold uppercase text-white transition hover:bg-brand-grad2 shadow-[0_20px_40px_-12px_rgba(32,153,39,0.30)]"
              style={{ borderRadius: 12 }}
            >
              Ver Previsões Copa 2026
              <Trophy className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
