import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Cabecalho from './components/Cabecalho';
import CapaProjeto from './components/CapaProjeto';
import Rodape from './components/Rodape';
import LegalModal, { type LegalTab } from './components/LegalModal';
import SponsorBar from './components/SponsorBar';
import {
  BRAZIL_ELIMINATION_LEGACY_PATH, BRAZIL_ELIMINATION_OPINION_PATH,
  ROUTES, identificarPagina, paginasDoProjeto, type SeguirLink, type ViewState,
} from './data/rotas';

const CoberturaCopa = lazy(() => import('./components/CoberturaCopa'));
const WorldCupHub = lazy(() => import('./components/WorldCupHub'));
const MapPage = lazy(() => import('./components/MapPage'));
const SimulatorPage = lazy(() => import('./components/SimulatorPage'));
const BolaoPage = lazy(() => import('./components/BolaoPage'));
const TeamPage = lazy(() => import('./components/TeamPage'));
const SciencePage = lazy(() => import('./components/SciencePage'));
const MediaPage = lazy(() => import('./components/MediaPage'));
const MethodologyPage = lazy(() => import('./components/MethodologyPage'));
const HexaPage = lazy(() => import('./components/HexaPage'));
const PostRoundPage = lazy(() => import('./components/PostRoundPage'));
const SecondRoundPage = lazy(() => import('./components/SecondRoundPage'));
const KnockoutPage = lazy(() => import('./components/KnockoutPage'));
const RoundOf16Page = lazy(() => import('./components/RoundOf16Page'));
const QuarterfinalsPage = lazy(() => import('./components/QuarterfinalsPage'));
const SemifinalsPage = lazy(() => import('./components/SemifinalsPage'));
const FinalsPage = lazy(() => import('./components/FinalsPage'));
const ClosingReportPage = lazy(() => import('./components/ClosingReportPage'));
const BrazilEliminationChroniclePage = lazy(() => import('./components/BrazilEliminationChroniclePage'));

const SITE_ORIGIN = 'https://www.previsaoesportiva.com.br';

const PAGE_META: Record<ViewState, { title: string; description: string; ogImage?: string }> = {
  home: {
    title: 'Previsão Esportiva | Estatística e futebol',
    description: 'Projeto acadêmico de pesquisa e divulgação científica sobre futebol. Estudamos as chances de vitória, classificação e título com modelos estatísticos e simulações.',
  },
  cobertura: {
    title: 'Cobertura da Copa do Mundo 2026 | Previsão Esportiva',
    description: 'Reveja a cobertura da Copa do Mundo 2026 com previsões, reportagens, simulador, mapa das seleções, bolão e balanço final dos modelos.',
  },
  copa: {
    title: 'Previsões Copa do Mundo 2026 | Previsão Esportiva',
    description: 'Probabilidades de cada seleção avançar de fase e ser campeã da Copa do Mundo 2026, a partir de simulação estatística do torneio.',
  },
  mapa: {
    title: 'Mapa das Seleções | Previsão Esportiva',
    description: 'Explore dados das 48 seleções classificadas para a Copa do Mundo 2026 em um mapa interativo.',
  },
  simulador: {
    title: 'Simulador Interativo | Previsão Esportiva',
    description: 'Simule partidas e cenários da Copa do Mundo 2026 com os modelos estatísticos do Previsão Esportiva.',
  },
  bolao: {
    title: 'Bolão Copa do Mundo 2026 | Previsão Esportiva',
    description: 'Faça seus palpites para a Copa do Mundo 2026 e participe do bolão do projeto Previsão Esportiva.',
  },
  methodology: {
    title: 'Metodologia | Previsão Esportiva',
    description: 'Como transformamos dados de seleções em probabilidades: o modelo estatístico do Previsão Esportiva, passo a passo.',
  },
  science: {
    title: 'Artigos Científicos | Previsão Esportiva',
    description: 'Publicações acadêmicas que fundamentam a metodologia estatística do projeto Previsão Esportiva.',
  },
  media: {
    title: 'Na Mídia | Previsão Esportiva',
    description: 'Cobertura jornalística e repercussão pública das previsões científicas do projeto Previsão Esportiva.',
  },
  team: {
    title: 'Equipe de Pesquisa | Previsão Esportiva',
    description: 'Conheça os pesquisadores e as instituições por trás do projeto Previsão Esportiva.',
  },
  hexa: {
    title: 'Espanha Campeã: Balanço Final | Previsão Esportiva',
    description: 'Espanha campeã: o balanço final compara Modelo de Força e Bayesiano, revisita as probabilidades iniciais e avalia 72 previsões jogo a jogo.',
  },
  'balanco-final': {
    title: 'Espanha Campeã: Balanço Final | Previsão Esportiva',
    description: 'Espanha campeã: o balanço final compara Modelo de Força e Bayesiano, revisita as probabilidades iniciais e avalia 72 previsões jogo a jogo.',
  },
  'hexa-finais': {
    title: 'A Copa Cabe em um Jogo | Previsão Esportiva',
    description: 'Espanha e Argentina decidem a Copa do Mundo de 2026. A vantagem espanhola existe, mas a projeção mantém a final aberta.',
  },
  'hexa-semifinais': {
    title: 'Quatro na corrida pelo título | Previsão Esportiva',
    description: 'Após as quartas, França, Espanha, Inglaterra e Argentina avançam às semifinais; a França lidera com 38,3% de chance de título.',
  },
  'hexa-quartas': {
    title: 'O Hexa Acabou; França Segue Líder | Previsão Esportiva',
    description: 'Após Brasil 1 x 2 Noruega, o sonho do hexa acabou. França lidera com 33,5% de chance de título e oito seleções seguem vivas nas quartas.',
  },
  'hexa-oitavas': {
    title: 'França Dispara e o Brasil Respira | Previsão Esportiva',
    description: 'Após os 16-avos, a França chega a 32,8% de chance de título e o Brasil encara a Noruega com 61,5% de probabilidade de avanço.',
  },
  'hexa-mata-mata': {
    title: 'Agora É Mata-Mata | Previsão Esportiva',
    description: 'Com os 32 classificados definidos, o Brasil enfrenta o Japão nos 16-avos; França e Argentina abrem distância na nova simulação do mata-mata.',
  },
  'hexa-rodada2': {
    title: 'O Hexa Ficou Mais Difícil | Previsão Esportiva',
    description: 'Após a segunda rodada, o Brasil chega a 100% de classificação nas simulações, mas cai para 5,3% de chance de título; Argentina sobe e França mantém a liderança.',
  },
  'hexa-inicio': {
    title: 'O Caminho Rumo ao Hexa 🇧🇷 | Previsão Esportiva',
    description: 'O retrato de um milhão de simulações antes de a bola rolar na Copa do Mundo de 2026.',
  },
  'pos-rodada': {
    title: 'A Copa Mudou de Rosto | Previsão Esportiva',
    description: 'O que a primeira rodada da Copa do Mundo de 2026 mudou nas probabilidades: França assume a ponta, Brasil recua e novas forças entram no mapa.',
  },
  'cronica-eliminacao-brasil': {
    title: 'O verdadeiro culpado pela eliminação do Brasil na Copa do Mundo | Previsão Esportiva',
    description: 'Opinião sobre a eliminação do Brasil, a busca por culpados, decisões orientadas a resultado e a aleatoriedade do futebol.',
    ogImage: '/assets/cronica_eliminacao_brasil_share.webp',
  },
};

function lerEndereco() {
  const { pathname, hash } = window.location;
  const caminho = hash.startsWith('#/') ? hash.slice(1) : pathname;
  const pagina = identificarPagina(caminho) ?? 'home';
  const ancora = pagina === 'home' && ['#atividades', '#sobre'].includes(hash) ? hash : '';
  return { pagina, ancora };
}

function Teaser2027() {
  const dialog = useRef<HTMLDialogElement>(null);
  const continueButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (!element || typeof element.showModal !== 'function') return;
    element.showModal();
    continueButton.current?.focus();
    return () => {
      if (element.open) element.close();
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="teaser-2027-title"
      aria-describedby="teaser-2027-description"
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-2xl border border-emerald-300/35 bg-[#071b17] p-0 text-white shadow-2xl shadow-black/70 backdrop:bg-[#020c0a]/85 backdrop:backdrop-blur-sm"
    >
      <div className="relative isolate overflow-hidden px-6 pb-8 pt-12 text-center sm:px-12 sm:pb-10 sm:pt-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(52,211,153,0.24),transparent_70%)]"
        />
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 500 320"
          className="pointer-events-none absolute -right-24 -top-28 -z-10 h-80 w-[32rem] rotate-[-18deg] text-emerald-300/15"
          fill="none"
          stroke="currentColor"
        >
          <rect x="22" y="22" width="456" height="276" rx="12" />
          <path d="M250 22v276M22 94h75v132H22m456-132h-75v132h75" />
          <circle cx="250" cy="160" r="52" />
          <circle cx="250" cy="160" r="2" fill="currentColor" />
        </svg>

        <form method="dialog">
          <button
            type="submit"
            aria-label="Fechar aviso"
            className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full text-2xl leading-none text-emerald-50 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-300"
          >
            <span aria-hidden="true">×</span>
          </button>

          <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-emerald-300">
            Previsão Esportiva • Em breve
          </p>
          <h2 id="teaser-2027-title" className="text-3xl font-black leading-tight tracking-tight sm:text-5xl">
            O próximo jogo já começou.
          </h2>
          <p id="teaser-2027-description" className="mx-auto mt-4 max-w-xs text-base leading-relaxed text-emerald-50/90">
            Ainda não podemos mostrar o placar. <strong className="text-white">Aguardem novidades em 2027.</strong>
          </p>
          <button
            ref={continueButton}
            type="submit"
            className="mt-7 min-h-11 rounded-full bg-emerald-300 px-6 py-2.5 text-sm font-bold text-emerald-950 transition-colors hover:bg-emerald-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-200"
          >
            Continuar para o site
          </button>
        </form>
      </div>
    </dialog>
  );
}

export default function App() {
  const [{ pagina: currentView, ancora }, definirEndereco] = useState(lerEndereco);
  const naCopa = !paginasDoProjeto.includes(currentView);
  const [legalModal, setLegalModal] = useState<{ open: boolean; tab: LegalTab }>({ open: false, tab: 'terms' });
  const hasTrackedInitialPageView = useRef(false);

  const abrirTermos = (tab: LegalTab) => setLegalModal({ open: true, tab });

  useEffect(() => {
    if (window.location.pathname === BRAZIL_ELIMINATION_LEGACY_PATH) {
      window.history.replaceState(null, '', BRAZIL_ELIMINATION_OPINION_PATH);
    }
    const sincronizar = () => definirEndereco(lerEndereco());
    window.addEventListener('popstate', sincronizar);
    window.addEventListener('hashchange', sincronizar);
    return () => {
      window.removeEventListener('popstate', sincronizar);
      window.removeEventListener('hashchange', sincronizar);
    };
  }, []);

  useEffect(() => {
    if (!ancora) return;
    const secao = document.getElementById(ancora.slice(1));
    secao?.focus({ preventScroll: true });
    secao?.scrollIntoView();
  }, [ancora]);

  useEffect(() => {
    const meta = PAGE_META[currentView] ?? PAGE_META.home;
    const path = ROUTES[currentView] ?? '/';
    const url = path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`;

    document.title = meta.title;

    const setMeta = (selector: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', value);
    };
    setMeta('meta[name="description"]', meta.description);
    setMeta('meta[property="og:title"]', meta.title);
    setMeta('meta[property="og:description"]', meta.description);
    setMeta('meta[property="og:url"]', url);
    setMeta('meta[name="twitter:title"]', meta.title);
    setMeta('meta[name="twitter:description"]', meta.description);

    const imagem = naCopa ? '/assets/copa_previsoes_hero.webp' : '/assets/capa-projeto.webp';
    const ogImg = SITE_ORIGIN + (meta.ogImage ?? imagem);
    setMeta('meta[property="og:image:alt"]', meta.title);
    setMeta('meta[property="og:image"]', ogImg);
    setMeta('meta[name="twitter:image"]', ogImg);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', url);

    // O gtag config registra a primeira página; as demais navegações da SPA
    // precisam de um page_view explícito para aparecerem no GA4.
    if (hasTrackedInitialPageView.current) {
      const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
      gtag?.('event', 'page_view', {
        page_title: meta.title,
        page_location: url,
        page_path: path,
      });
    } else {
      hasTrackedInitialPageView.current = true;
    }
  }, [currentView, naCopa]);

  const navegar = (pagina: ViewState, destino = '') => {
    const caminho = ROUTES[pagina] + destino;
    if (window.location.pathname + window.location.hash !== caminho) {
      window.history.pushState(null, '', caminho);
    }
    definirEndereco(lerEndereco());
    if (!destino) {
      document.getElementById('conteudo')?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
    else if (destino === ancora) document.getElementById(destino.slice(1))?.scrollIntoView();
  };

  const seguirLink: SeguirLink = (evento) => {
    if (evento.button !== 0 || evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey) return;
    const { pathname, hash } = evento.currentTarget;
    const pagina = identificarPagina(pathname);
    if (!pagina) return;
    evento.preventDefault();
    navegar(pagina, hash);
  };

  return (
    <div className="min-h-screen bg-brand-light font-opensans selection:bg-brand-green selection:text-white flex flex-col text-brand-dark">
      <Cabecalho pagina={currentView} ancora={ancora} naCopa={naCopa} seguirLink={seguirLink} />

      <main id="conteudo" tabIndex={-1} className="flex-grow outline-none">
        {currentView === 'home' && <CapaProjeto seguirLink={seguirLink} />}
        {currentView !== 'home' && (
          <Suspense fallback={<div className="min-h-[60vh] bg-brand-light" />}>
            {currentView === 'cobertura' && <CoberturaCopa navegar={navegar} seguirLink={seguirLink} />}
            {currentView === 'copa' && <WorldCupHub />}
            {currentView === 'mapa' && <MapPage />}
            {currentView === 'simulador' && <SimulatorPage />}
            {currentView === 'bolao' && <BolaoPage />}
            {currentView === 'team' && <TeamPage />}
            {currentView === 'science' && <SciencePage />}
            {currentView === 'media' && <MediaPage />}
            {currentView === 'methodology' && <MethodologyPage />}
            {currentView === 'hexa' && <ClosingReportPage />}
            {currentView === 'balanco-final' && <ClosingReportPage />}
            {currentView === 'hexa-finais' && <FinalsPage />}
            {currentView === 'hexa-semifinais' && <SemifinalsPage />}
            {currentView === 'hexa-quartas' && <QuarterfinalsPage />}
            {currentView === 'hexa-oitavas' && <RoundOf16Page />}
            {currentView === 'hexa-mata-mata' && <KnockoutPage />}
            {currentView === 'hexa-rodada2' && <SecondRoundPage />}
            {currentView === 'pos-rodada' && <PostRoundPage />}
            {currentView === 'hexa-inicio' && <HexaPage />}
            {currentView === 'cronica-eliminacao-brasil' && <BrazilEliminationChroniclePage />}
          </Suspense>
        )}
      </main>

      {currentView !== 'simulador' && (
        <Rodape naCopa={naCopa} seguirLink={seguirLink} abrirTermos={abrirTermos} />
      )}

      <LegalModal
        open={legalModal.open}
        initialTab={legalModal.tab}
        onClose={() => setLegalModal((prev) => ({ ...prev, open: false }))}
      />

      {naCopa && <SponsorBar />}

      <Teaser2027 />
      <Analytics />
    </div>
  );
}
