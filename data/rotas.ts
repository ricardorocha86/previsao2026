import type { MouseEventHandler } from 'react';

export const BRAZIL_ELIMINATION_OPINION_PATH = '/opiniao/o-verdadeiro-culpado-pela-eliminacao-do-brasil-na-copa-do-mundo';
export const BRAZIL_ELIMINATION_LEGACY_PATH = '/cronicas/o-verdadeiro-culpado-pela-eliminacao-do-brasil-na-copa-do-mundo';

export const ROUTES = {
  home: '/',
  cobertura: '/cobertura/copa-2026',
  copa: '/copa-2026',
  mapa: '/mapa',
  simulador: '/simulador',
  bolao: '/bolao',
  methodology: '/metodologia',
  science: '/pesquisa',
  media: '/midia',
  team: '/equipe',
  hexa: '/caminho-do-hexa',
  'balanco-final': '/caminho-do-hexa/balanco-final-da-copa',
  'hexa-finais': '/caminho-do-hexa/inicio-das-finais',
  'hexa-semifinais': '/caminho-do-hexa/inicio-das-semifinais',
  'hexa-quartas': '/caminho-do-hexa/inicio-das-quartas',
  'hexa-oitavas': '/caminho-do-hexa/inicio-das-oitavas',
  'hexa-mata-mata': '/caminho-do-hexa/inicio-do-mata-mata',
  'hexa-rodada2': '/caminho-do-hexa/fim-da-segunda-rodada',
  'hexa-inicio': '/caminho-do-hexa/inicio-da-copa',
  'pos-rodada': '/a-copa-mudou-de-rosto',
  'cronica-eliminacao-brasil': BRAZIL_ELIMINATION_OPINION_PATH,
};

export type ViewState = keyof typeof ROUTES;
export type SeguirLink = MouseEventHandler<HTMLAnchorElement>;

export const paginasDoProjeto: ViewState[] = ['home', 'media', 'team', 'science'];

export function identificarPagina(caminho: string): ViewState | undefined {
  const rota = caminho.replace(/\/+$/, '') || '/';
  if (rota === BRAZIL_ELIMINATION_LEGACY_PATH) return 'cronica-eliminacao-brasil';
  return (Object.keys(ROUTES) as ViewState[]).find((pagina) => ROUTES[pagina] === rota);
}
