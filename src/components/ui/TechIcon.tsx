import { siDocker, siJavascript, siNextdotjs, siReact, siTailwindcss, siTypescript } from 'simple-icons';
import type { TechnologyId } from '../../types/portfolio';
import { SvgIcon } from './SvgIcon';
import type { IconShape } from './SvgIcon';

/** Banco de dados genérico (cilindro em 3 faixas): o `simple-icons` não tem um ícone de "SQL". */
const DATABASE_ICON: IconShape = {
  path: 'M4 5a8 3 0 1 0 16 0a8 3 0 1 0-16 0zM4 7.5V11c0 1.66 3.58 3 8 3s8-1.34 8-3V7.5c-1.6 1.3-4.6 2-8 2s-6.4-.7-8-2zM4 13.5V19c0 1.66 3.58 3 8 3s8-1.34 8-3v-5.5c-1.6 1.3-4.6 2-8 2s-6.4-.7-8-2z',
  hex: '4479A1',
};

/** Janela inclinada com `>_` vazado: o `simple-icons` não tem o ícone do PowerShell. */
const POWERSHELL_ICON: IconShape = {
  path: 'M5.4 4H22.4a1.2 1.2 0 0 1 1.17 1.47l-2.9 12.9A2.1 2.1 0 0 1 18.6 20H1.6a1.2 1.2 0 0 1-1.17-1.47l2.9-12.9A2.1 2.1 0 0 1 5.4 4zM9.6 6.8L8.2 8.2L11.9 11.9L6 16L7 17.4L14.4 12.4V11.4zM12 15.6v1.7h5.5v-1.7z',
  hex: '5391FE',
};

/**
 * Ícone de cada tecnologia (pacote `simple-icons`, licença CC0), já com a cor da marca.
 * Nova tecnologia: importe o `si<Nome>` correspondente e registre aqui;
 * o `Record` faz o compilador acusar qualquer id sem ícone.
 * Catálogo de nomes: https://simpleicons.org
 */
const TECH_ICONS: Record<TechnologyId, IconShape> = {
  javascript: siJavascript,
  typescript: siTypescript,
  tailwind: siTailwindcss,
  react: siReact,
  nextjs: siNextdotjs,
  sql: DATABASE_ICON,
  docker: siDocker,
  powershell: POWERSHELL_ICON,
};

interface TechIconProps {
  id: TechnologyId;
  className?: string;
  /** `false` deixa o ícone na cor do texto (ex.: sobre fundo claro). Padrão: `true`. */
  colored?: boolean;
}

export function TechIcon({ id, className, colored = true }: TechIconProps) {
  return <SvgIcon icon={TECH_ICONS[id]} className={className} colored={colored} />;
}
