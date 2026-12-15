import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Instagram, Menu, Trophy, X } from 'lucide-react';
import { Logo } from './Logo';
import { ROUTES, type SeguirLink, type ViewState } from '../data/rotas';

export const instagramProjeto = 'https://www.instagram.com/previsaoesportiva/';

const menuProjeto = [
  { caminho: ROUTES.home, nome: 'Início' },
  { caminho: '/#atividades', nome: 'Atividades' },
  { caminho: ROUTES.cobertura, nome: 'Copa 2026' },
  { caminho: ROUTES.media, nome: 'Na mídia' },
  { caminho: ROUTES.team, nome: 'Equipe' },
  { caminho: '/#sobre', nome: 'Sobre o projeto' },
];

export const menuCopa = [
  { caminho: ROUTES.cobertura, nome: 'Copa 2026' },
  { caminho: ROUTES.copa, nome: 'Previsões' },
  { caminho: ROUTES.hexa, nome: 'Reportagens' },
  { caminho: ROUTES.bolao, nome: 'Bolão' },
  { caminho: ROUTES.mapa, nome: 'Mapa' },
  { caminho: ROUTES.simulador, nome: 'Simulador' },
  { caminho: ROUTES.methodology, nome: 'Metodologia' },
];

interface Propriedades {
  pagina: ViewState;
  ancora: string;
  naCopa: boolean;
  seguirLink: SeguirLink;
}

export default function Cabecalho({ pagina, ancora, naCopa, seguirLink }: Propriedades) {
  const [aberto, definirAberto] = useState(false);
  const botaoMenu = useRef<HTMLButtonElement>(null);
  const itens = naCopa ? menuCopa : menuProjeto;
  const atual = ROUTES[pagina] + ancora;

  useEffect(() => {
    definirAberto(false);
  }, [pagina, ancora]);

  const abrirPagina: SeguirLink = (evento) => {
    definirAberto(false);
    seguirLink(evento);
  };

  return (
    <nav
      aria-label={naCopa ? 'Cobertura da Copa do Mundo 2026' : 'Projeto Previsão Esportiva'}
      className="relative z-50 bg-white text-[#173429] font-montserrat"
      onKeyDown={(evento) => {
        if (evento.key === 'Escape' && aberto) {
          definirAberto(false);
          botaoMenu.current?.focus();
        }
      }}
    >
      <div className="limites-site flex h-[72px] items-center justify-between gap-5 md:h-[84px]">
        <a href="/" aria-label="Previsão Esportiva, início" onClick={abrirPagina}>
          <Logo className="h-[53px] md:h-[66px]" />
        </a>

        <div className="order-3 flex items-center gap-4">
          {naCopa ? (
            <a href="/" onClick={abrirPagina} className="flex items-center gap-1.5 text-[13px] font-bold text-brand-grad2 hover:underline">
              <ArrowLeft size={16} aria-hidden="true" /> Projeto
            </a>
          ) : (
            <a
              href={instagramProjeto}
              aria-label="Instagram do Previsão Esportiva"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-full border border-[#c6d7cf] p-2.5 text-sm font-bold hover:bg-green-50 sm:px-5"
            >
              <Instagram size={19} aria-hidden="true" />
              <span className="hidden sm:inline">Instagram</span>
            </a>
          )}
          <button
            type="button"
            className="py-2 min-[1080px]:hidden"
            ref={botaoMenu}
            onClick={() => definirAberto(!aberto)}
            aria-expanded={aberto}
            aria-controls="menu-principal"
            aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          >
            {aberto ? <X /> : <Menu />}
          </button>
        </div>

        <div
          id="menu-principal"
          className={`${aberto ? 'flex' : 'hidden'} absolute inset-x-0 top-full max-h-[calc(100dvh-84px)] flex-col overflow-y-auto border-t bg-white px-[5%] py-3 shadow-xl min-[1080px]:static min-[1080px]:flex min-[1080px]:flex-row min-[1080px]:items-center min-[1080px]:gap-6 min-[1080px]:overflow-visible min-[1080px]:border-none min-[1080px]:p-0 min-[1080px]:shadow-none xl:gap-8`}
        >
          {itens.map(({ caminho, nome }) => {
            const ativo = atual === caminho;
            return (
              <a
                key={caminho}
                href={caminho}
                onClick={abrirPagina}
                aria-current={ativo ? (ancora ? 'location' : 'page') : undefined}
                className={`flex items-center gap-1.5 whitespace-nowrap border-b-2 py-3.5 text-[15px] font-bold transition-colors min-[1080px]:py-2 min-[1080px]:text-sm hover:text-brand-grad2 ${ativo ? 'border-brand-green text-brand-grad2' : 'border-transparent'}`}
              >
                {caminho === ROUTES.cobertura && <Trophy size={16} aria-hidden="true" />}
                {nome}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
