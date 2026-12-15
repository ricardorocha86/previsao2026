import Hero from './Hero';
import HomeOverview from './HomeOverview';
import HexaCallout from './HexaCallout';
import OpinionCallout from './OpinionCallout';
import type { SeguirLink, ViewState } from '../data/rotas';

interface Propriedades {
  navegar: (pagina: ViewState) => void;
  seguirLink: SeguirLink;
}

export default function CoberturaCopa({ navegar, seguirLink }: Propriedades) {
  return (
    <>
      <Hero onNavigate={navegar} />
      <OpinionCallout onNavigate={() => navegar('cronica-eliminacao-brasil')} />
      <HexaCallout onNavigate={() => navegar('balanco-final')} />
      <HomeOverview seguirLink={seguirLink} />
    </>
  );
}
