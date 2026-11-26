import { portfolioData } from '../../data/portfolioData';
import { COMMAND_TOKEN_COLORS, tokenizeCommand } from '../../lib/commandSyntax';
import { Cursor } from './Cursor';

interface TerminalPromptProps {
  /** Comando exibido após o `>`. Omita para um prompt vazio. */
  command?: string;
  /** Subpasta anexada ao diretório base, ex.: "projetos" -> `C:\Users\luiz\projetos>`. */
  path?: string;
  showCursor?: boolean;
}

/** Linha de prompt no formato do CMD (`C:\Users\luiz>comando`), com o comando realçado como no PowerShell. */
export function TerminalPrompt({ command, path, showCursor = false }: TerminalPromptProps) {
  const { promptPath } = portfolioData.terminal;
  const fullPath = path ? `${promptPath}\\${path}` : promptPath;

  return (
    <p className="text-sm">
      <span className="text-term-muted">{fullPath}&gt;</span>
      {command &&
        tokenizeCommand(command).map((token, index) => (
          <span key={index} className={COMMAND_TOKEN_COLORS[token.type]}>
            {token.text}
          </span>
        ))}
      {showCursor && <Cursor />}
    </p>
  );
}
