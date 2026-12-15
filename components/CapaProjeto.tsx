import { ArrowDown, ArrowRight, BookOpen, Newspaper, Users } from 'lucide-react';
import { ROUTES, type SeguirLink } from '../data/rotas';
import './capa-projeto.css';

const atividades = [
  'Campeonato Brasileiro',
  'Campeonatos Estaduais',
  'Copa do Mundo Feminina',
];

const destaques = [
  { titulo: 'Equipe de pesquisa', caminho: ROUTES.team, Icone: Users },
  { titulo: 'Artigos científicos', caminho: ROUTES.science, Icone: BookOpen },
  { titulo: 'Na mídia', caminho: ROUTES.media, Icone: Newspaper },
];

// Ilustração de trajetórias possíveis, sem representar estimativas do modelo.
function Trajetorias() {
  return (
    <svg className="trajetorias" viewBox="0 0 2060 764" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="traco" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="#fff" stopOpacity="0" />
          <stop offset=".35" stopColor="#fff" stopOpacity=".44" />
          <stop offset="1" stopColor="#fff" stopOpacity=".12" />
        </linearGradient>
      </defs>
      <g stroke="url(#traco)" strokeWidth="1.5">
        <path d="M760 645 Q1470 -240 2050 270" />
        <path d="M695 682 Q1360 -86 2040 204" />
        <path d="M812 645 Q1400 -184 2020 187" strokeDasharray="7 10" />
        <path d="M845 646 Q1535 -355 2128 415" />
      </g>
      <g stroke="#fff" strokeOpacity=".5" strokeWidth="1.5" strokeDasharray="3 7">
        <path d="M1001 397V603 M1194 246V546 M1407 149V199 M1811 160V480" />
      </g>
      <path d="M776 650 Q1400 -169 2050 284" stroke="#ffda53" strokeWidth="2.5" />
      {[[1001, 397], [1194, 246], [1407, 149], [1811, 160]].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="15" fill="#ffda53" fillOpacity=".18" />
          <circle cx={x} cy={y} r="6" fill="#ffda53" stroke="#fff8c1" strokeWidth="2" />
        </g>
      ))}
    </svg>
  );
}

export default function CapaProjeto({ seguirLink }: { seguirLink: SeguirLink }) {
  return (
    <div className="capa-projeto">
      <section className="abertura" aria-labelledby="titulo-projeto">
        <div className="campo">
          <img src="/assets/capa-projeto.webp" alt="" width="2061" height="763" />
          <Trajetorias />
        </div>
        <div className="limites-site relative">
          <h1 id="titulo-projeto">O futebol em<br />probabilidades<span>.</span></h1>
          <p>
            Usamos modelos estatísticos e simulações para calcular as chances de vitória,
            classificação e título de clubes e seleções.
          </p>
          <a href="/#sobre" onClick={seguirLink} className="botao-capa">
            Conheça o projeto <ArrowDown size={19} aria-hidden="true" />
          </a>
        </div>
      </section>

      <div className="limites-site">
        <section id="atividades" tabIndex={-1} aria-labelledby="titulo-atividades" className="atividades">
          <h2 id="titulo-atividades">Próximas atividades</h2>
          <ul className="lista-atividades">
            {atividades.map((atividade) => (
              <li key={atividade}>
                <h3>{atividade}</h3>
              </li>
            ))}
          </ul>
        </section>

        <a href={ROUTES.cobertura} onClick={seguirLink} className="arquivo-copa">
          <img src="/assets/copa_previsoes_hero.webp" alt="" loading="lazy" width="1024" height="1024" />
          <div className="relative">
            <h2>Veja nossa cobertura da Copa do Mundo 2026</h2>
            <p>Reveja as previsões, simule partidas e confira como os modelos se saíram do início da Copa à final.</p>
            <span className="botao-capa">Acessar cobertura <ArrowRight size={19} aria-hidden="true" /></span>
          </div>
        </a>

        <section id="sobre" tabIndex={-1} aria-labelledby="titulo-sobre" className="sobre-projeto">
          <div>
            <h2 id="titulo-sobre">Sobre o projeto</h2>
            <p>
              O Previsão Esportiva reúne pesquisadores de diferentes universidades para
              estudar o futebol e divulgar a estatística por meio do esporte.
            </p>
            <p>
              Quanto um empate muda as chances de classificação? Para responder a perguntas
              como essa, simulamos o restante do campeonato e comparamos os cenários.
              Depois dos jogos, avaliamos as previsões à luz dos resultados em campo.
            </p>
          </div>
          <div className="links-projeto">
            {destaques.map(({ titulo, caminho, Icone }) => (
              <a href={caminho} key={caminho} onClick={seguirLink}>
                <Icone size={23} aria-hidden="true" />
                {titulo}
                <ArrowRight className="ml-auto" size={20} aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
