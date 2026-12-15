import { Trophy, ArrowUpRight } from 'lucide-react';
import { ROUTES, type SeguirLink } from '../data/rotas';

const HomeOverview = ({ seguirLink }: { seguirLink: SeguirLink }) => {
  return (
    <div className="bg-brand-light pb-6 font-opensans">
      {/* CORE FEATURES GRID */}
      <section className="max-w-[1080px] mx-auto px-4 py-16">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-montserrat text-xs font-bold uppercase tracking-widest text-brand-green mb-3">
            Explore o site
          </p>
          <h2 className="text-3xl md:text-5xl font-montserrat font-black uppercase tracking-tight text-brand-dark leading-none">
            Análises e Simulações
          </h2>
          <p className="mt-4 text-base md:text-lg text-brand-dark/60 leading-relaxed">
            Acompanhe o caminho das seleções e teste cenários interativos com base em nossos modelos matemáticos.
          </p>
        </div>

        {/* PRIMARY HIGHLIGHT: PREVISÕES COPA 2026 */}
        <a
          href={ROUTES.copa}
          onClick={seguirLink}
          className="group block relative overflow-hidden rounded-[2.5rem] border-2 border-brand-green bg-white shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.01] cursor-pointer mb-10"
        >
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-0 items-stretch min-h-[380px]">
            {/* TEXT INFO */}
            <div className="p-8 md:p-12 flex flex-col justify-between relative z-10">
              <div className="absolute top-0 left-0 w-48 h-48 bg-brand-green/5 rounded-full blur-3xl -ml-20 -mt-20 group-hover:bg-brand-green/10 transition-colors duration-500" />
              
              <div className="relative">
                <div className="inline-flex items-center gap-2 text-brand-green font-montserrat text-xs font-black uppercase tracking-widest bg-brand-green/10 px-4 py-2 rounded-full mb-6">
                  <Trophy className="w-4 h-4 text-brand-yellow" />
                  Destaque Principal
                </div>
                
                <h3 className="font-montserrat font-black text-3xl md:text-5xl text-brand-dark uppercase tracking-tight leading-none group-hover:text-brand-green transition-colors duration-500">
                  Previsões Copa 2026
                </h3>
                
                <p className="mt-4 text-sm md:text-base text-brand-dark/65 leading-relaxed max-w-xl">
                  Acompanhe as probabilidades estatísticas de cada seleção nas fases de grupos e no chaveamento final. Nosso modelo simula a Copa do Mundo 1 milhão de vezes para calcular as chances reais de classificação e título.
                </p>
              </div>

              <div className="mt-8 flex items-center gap-2.5 font-montserrat font-bold text-xs uppercase tracking-widest text-brand-green">
                <span>Ver Previsões da Copa</span>
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </div>

            {/* DECORATIVE IMAGE */}
            <div className="relative bg-brand-dark overflow-hidden min-h-[260px] lg:min-h-full">
              <img 
                src="/assets/copa_previsoes_hero.webp"
                alt="Previsões Copa 2026" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-white via-white/10 to-transparent lg:from-white lg:via-white/5 lg:to-transparent pointer-events-none" />
            </div>
          </div>
        </a>

        {/* SECONDARY HIGHLIGHT GRID */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          
          {/* SIMULADOR INTERATIVO */}
          <a href={ROUTES.simulador}
            onClick={seguirLink}
            className="group relative overflow-hidden rounded-[2rem] border-2 border-brand-dark/5 hover:border-brand-green bg-white hover:shadow-2xl transition-all duration-500 cursor-pointer flex flex-col justify-between min-h-[400px]"
          >
            <div>
              {/* IMAGE CONTAINER */}
              <div className="h-[180px] bg-brand-dark overflow-hidden relative border-b border-brand-dark/5">
                <img 
                  src="/assets/simulator_ui_mockup.webp"
                  alt="Simulador Interativo" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 px-3 py-1 text-[9px] font-black font-montserrat uppercase tracking-widest bg-brand-green/20 text-brand-green backdrop-blur-md rounded-full border border-brand-green/30">
                  Simulação
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-montserrat font-black text-xl text-brand-dark uppercase tracking-tight leading-none group-hover:text-brand-green transition-colors duration-500">
                  Simulador Interativo
                </h3>
                <p className="mt-3 text-xs md:text-sm text-brand-dark/60 leading-relaxed">
                  Replique nossas simulações ou teste seus próprios parâmetros para prever as partidas da copa.
                </p>
              </div>
            </div>

            <div className="p-6 pt-0 flex items-center gap-2 font-montserrat font-bold text-[10px] uppercase tracking-widest text-brand-dark/55 group-hover:text-brand-green transition-colors">
              <span>Iniciar Simulador</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </a>

          {/* BOLÃO COPA 2026 */}
          <a href={ROUTES.bolao}
            onClick={seguirLink}
            className="group relative overflow-hidden rounded-[2rem] border-2 border-brand-dark/5 hover:border-brand-green bg-white hover:shadow-2xl transition-all duration-500 cursor-pointer flex flex-col justify-between min-h-[400px]"
          >
            <div>
              {/* IMAGE CONTAINER */}
              <div className="h-[180px] bg-brand-dark overflow-hidden relative border-b border-brand-dark/5">
                <img 
                  src="/assets/bracket_tournament_illustration.webp"
                  alt="Bolão Copa 2026" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 px-3 py-1 text-[9px] font-black font-montserrat uppercase tracking-widest bg-brand-green/20 text-brand-green backdrop-blur-md rounded-full border border-brand-green/30">
                  Palpites
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-montserrat font-black text-xl text-brand-dark uppercase tracking-tight leading-none group-hover:text-brand-green transition-colors duration-500">
                  Bolão Copa 2026
                </h3>
                <p className="mt-3 text-xs md:text-sm text-brand-dark/60 leading-relaxed">
                  Crie seus palpites para os confrontos de brackets e acompanhe o chaveamento de forma visual.
                </p>
              </div>
            </div>

            <div className="p-6 pt-0 flex items-center gap-2 font-montserrat font-bold text-[10px] uppercase tracking-widest text-brand-dark/55 group-hover:text-brand-green transition-colors">
              <span>Jogar Bolão</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </a>

          {/* MAPA DE SELEÇÕES */}
          <a href={ROUTES.mapa}
            onClick={seguirLink}
            className="group relative overflow-hidden rounded-[2rem] border-2 border-brand-dark/5 hover:border-brand-green bg-white hover:shadow-2xl transition-all duration-500 cursor-pointer flex flex-col justify-between min-h-[400px]"
          >
            <div>
              {/* IMAGE CONTAINER */}
              <div className="h-[180px] bg-brand-dark overflow-hidden relative border-b border-brand-dark/5">
                <img 
                  src="/assets/world_map_soccer.webp"
                  alt="Mapa de Seleções" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 px-3 py-1 text-[9px] font-black font-montserrat uppercase tracking-widest bg-brand-green/20 text-brand-green backdrop-blur-md rounded-full border border-brand-green/30">
                  Geografia
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-montserrat font-black text-xl text-brand-dark uppercase tracking-tight leading-none group-hover:text-brand-green transition-colors duration-500">
                  Mapa de Seleções
                </h3>
                <p className="mt-3 text-xs md:text-sm text-brand-dark/60 leading-relaxed">
                  Explore dados das 48 seleções classificadas navegando de forma interativa por nosso mapa.
                </p>
              </div>
            </div>

            <div className="p-6 pt-0 flex items-center gap-2 font-montserrat font-bold text-[10px] uppercase tracking-widest text-brand-dark/55 group-hover:text-brand-green transition-colors">
              <span>Abrir Mapa</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </a>
        </div>
      </section>

    </div>
  );
};

export default HomeOverview;
