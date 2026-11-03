import { useEffect, useState } from 'react';
import { portfolioData } from '../../data/portfolioData';
import { useActiveSection } from '../../hooks/useActiveSection';
import { SECTION_IDS } from '../../lib/sections';
import { Monogram } from '../ui/Monogram';

const { sections, profile } = portfolioData;
const MOBILE_MENU_ID = 'menu-celular';
/** Mesmo ponto de quebra do `md:` do Tailwind (48rem). */
const DESKTOP_QUERY = '(width >= 48rem)';

/**
 * Menu fixo no topo, com destaque da seção atual.
 * Desktop: monograma à esquerda e links centralizados.
 * Celular: monograma no centro e menu hambúrguer que abre a lista por baixo do header.
 */
export function Header() {
  const activeId = useActiveSection(SECTION_IDS);
  const [open, setOpen] = useState(false);

  // Fecha com Esc e ao passar para o layout de desktop (onde o menu fica sempre visível).
  useEffect(() => {
    if (!open) return;

    const desktop = window.matchMedia(DESKTOP_QUERY);
    const close = () => setOpen(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };

    desktop.addEventListener('change', close);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      desktop.removeEventListener('change', close);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const links = (onNavigate?: () => void) =>
    sections.map(({ id, label }) => {
      const isActive = id === activeId;

      return (
        <li key={id}>
          <a
            href={`#${id}`}
            aria-current={isActive ? 'location' : undefined}
            onClick={onNavigate}
            className={`block px-2 py-1.5 transition-colors ${
              isActive ? 'text-term-bright' : 'text-term-dim hover:text-term-text'
            }`}
          >
            <span aria-hidden="true" className={isActive ? undefined : 'invisible'}>
              &gt;
            </span>{' '}
            {label}
          </a>
        </li>
      );
    });

  return (
    <header className="sticky top-0 z-50 border-b border-term-border bg-term-bg/85 backdrop-blur-sm">
      {/* Três colunas: as laterais têm a mesma largura, então o meio fica no centro exato. */}
      <div className="mx-auto grid h-(--header-height) w-full max-w-4xl grid-cols-[1fr_auto_1fr] items-center px-4">
        <div className="flex justify-start max-md:col-start-2 max-md:row-start-1 max-md:justify-center">
          <a href="#inicio" aria-label={`${profile.displayName}: voltar ao início`} onClick={() => setOpen(false)}>
            <Monogram />
          </a>
        </div>

        <nav aria-label="Seções" className="max-md:hidden">
          <ul className="flex justify-center gap-2 text-sm">{links()}</ul>
        </nav>

        <div className="col-start-3 row-start-1 flex justify-end md:hidden">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={MOBILE_MENU_ID}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen((value) => !value)}
            className="flex size-9 cursor-pointer items-center justify-center rounded-md border border-term-border-strong text-term-bright"
          >
            <HamburgerIcon open={open} />
          </button>
        </div>
      </div>

      {/* Painel do celular: sobrepõe o conteúdo, sem mudar a altura do header. */}
      <nav
        id={MOBILE_MENU_ID}
        aria-label="Seções"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-term-border bg-term-bg md:hidden"
      >
        <ul className="mx-auto flex max-w-4xl flex-col px-4 py-2 text-sm">{links(() => setOpen(false))}</ul>
      </nav>
    </header>
  );
}

/** Três traços que viram um "X" quando o menu está aberto. */
function HamburgerIcon({ open }: { open: boolean }) {
  const bar = 'absolute left-0 h-0.5 w-full bg-current transition-transform duration-200';

  return (
    <span aria-hidden="true" className="relative block h-3 w-4">
      <span className={`${bar} top-0 ${open ? 'translate-y-[5px] rotate-45' : ''}`} />
      <span className={`${bar} top-[5px] ${open ? 'scale-x-0' : ''}`} />
      <span className={`${bar} top-[10px] ${open ? '-translate-y-[5px] -rotate-45' : ''}`} />
    </span>
  );
}
