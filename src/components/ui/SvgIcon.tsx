/** Só o desenho importa: cobre os ícones do `simple-icons` e os desenhados no projeto. */
export interface IconShape {
  /** Caminho SVG em uma área de 24x24. */
  path: string;
  /** Cor característica da marca, em hex sem `#` (os ícones do `simple-icons` já trazem). */
  hex?: string;
}

/** Cores de marca escuras demais para o fundo preto do terminal: nesses casos o ícone herda a cor do texto. */
const UNREADABLE_ON_DARK = new Set(['000000', '181717']);

interface SvgIconProps {
  icon: IconShape;
  className?: string;
  /** Pinta o ícone com a cor da marca (`icon.hex`). Sem ela, ou se for ilegível no fundo escuro, herda a cor do texto. */
  colored?: boolean;
}

/** Ícone de uma cor só: a da marca ou a do texto (`currentColor`). Decorativo. */
export function SvgIcon({ icon, className = '', colored = false }: SvgIconProps) {
  const brandColor = colored && icon.hex && !UNREADABLE_ON_DARK.has(icon.hex) ? `#${icon.hex}` : undefined;
  return (
    <svg viewBox="0 0 24 24" fill={brandColor ?? 'currentColor'} aria-hidden="true" className={className}>
      <path d={icon.path} />
    </svg>
  );
}
