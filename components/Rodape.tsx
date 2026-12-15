import { ArrowLeft, Instagram, Mail, ShieldCheck } from 'lucide-react';
import { PARTNER_INSTITUTIONS, RESEARCH_CENTERS } from '../data/institutions';
import { ROUTES, type SeguirLink } from '../data/rotas';
import { instagramProjeto, menuCopa } from './Cabecalho';
import InstitutionLogos from './InstitutionLogos';
import { Logo } from './Logo';
import { ApoiosProjeto } from './SponsorBar';
import type { LegalTab } from './LegalModal';

interface Propriedades {
  naCopa: boolean;
  seguirLink: SeguirLink;
  abrirTermos: (aba: LegalTab) => void;
}

export default function Rodape({ naCopa, seguirLink, abrirTermos }: Propriedades) {
  return (
    <footer className="border-t border-brand-dark/10 bg-[#f4f7f5] text-sm text-[#354c40]">
      {naCopa ? (
        <div className="bg-[#0a3325] text-white">
          <div className="limites-site flex flex-wrap items-center gap-x-6 gap-y-4 py-8">
            <a href="/" onClick={seguirLink} className="mr-auto inline-flex items-center gap-2 font-bold hover:underline">
              <ArrowLeft size={17} /> Voltar ao Previsão Esportiva
            </a>
            {menuCopa.map(({ caminho, nome }) => (
              <a key={caminho} href={caminho} onClick={seguirLink} className="hover:underline">{nome}</a>
            ))}
          </div>
        </div>
      ) : (
        <>
          <div className="bg-[#0a3325] text-white">
            <div className="limites-site flex flex-wrap items-center justify-between gap-4 py-8">
              <p className="font-montserrat text-xl font-bold tracking-tight sm:text-2xl">Acompanhe o projeto no Instagram</p>
              <a href={instagramProjeto} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-base font-bold hover:underline">
                <Instagram size={21} /> @previsaoesportiva
              </a>
            </div>
          </div>

          <div className="limites-site grid gap-8 py-10 lg:grid-cols-[1fr_auto_auto] lg:gap-14">
            <div>
              <a href="/" className="inline-block" onClick={seguirLink}><Logo className="mb-3 h-16" /></a>
              <p className="max-w-lg leading-relaxed">As probabilidades têm finalidade informativa, educacional e científica.
                O projeto não possui vínculo com casas de apostas e não oferece aconselhamento de apostas.</p>
            </div>
            <div>
              <p className="mb-4 font-montserrat font-bold">Contato</p>
              <a href="mailto:equipeprevisaoesportiva@gmail.com" className="flex items-center gap-2 break-all hover:underline">
                <Mail className="h-5 w-5 shrink-0" /> equipeprevisaoesportiva@gmail.com
              </a>
            </div>
            <div className="grid grid-cols-2 gap-x-5 gap-y-3">
              <p className="col-span-2 font-montserrat font-bold">Navegação</p>
              <a href="/#atividades" onClick={seguirLink}>Atividades</a>
              <a href={ROUTES.cobertura} onClick={seguirLink}>Copa 2026</a>
              <a href={ROUTES.team} onClick={seguirLink}>Equipe</a>
              <a href={ROUTES.media} onClick={seguirLink}>Na mídia</a>
              <a href={ROUTES.science} onClick={seguirLink}>Artigos científicos</a>
              <a href="/#sobre" onClick={seguirLink}>Sobre o projeto</a>
            </div>
          </div>

          <div className="limites-site border-t border-brand-dark/10 py-7">
            <p className="mb-5 font-montserrat font-bold">Centros e instituições associadas</p>
            <InstitutionLogos institutions={[...RESEARCH_CENTERS, ...PARTNER_INSTITUTIONS]} compact />
          </div>
          <ApoiosProjeto />
        </>
      )}

      <div className="limites-site flex flex-wrap items-center gap-4 border-t border-brand-dark/10 py-5 text-xs">
        <span className="mr-auto">© 2026 Projeto Previsão Esportiva. Todos os direitos reservados.</span>
        <button type="button" onClick={() => abrirTermos('terms')} className="hover:underline">Termos de Uso</button>
        <button type="button" onClick={() => abrirTermos('privacy')} className="inline-flex items-center gap-1.5 hover:underline">
          <ShieldCheck size={14} /> Política de Privacidade
        </button>
      </div>
    </footer>
  );
}
