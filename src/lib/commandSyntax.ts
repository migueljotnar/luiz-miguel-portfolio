/**
 * Realce de sintaxe de uma linha de comando, nas cores padrão do PowerShell (PSReadLine):
 * comando em amarelo, parâmetros e operadores em cinza, strings em azul-ciano, números em branco.
 */

export type CommandTokenType = 'command' | 'parameter' | 'operator' | 'string' | 'number' | 'argument' | 'space';

export interface CommandToken {
  type: CommandTokenType;
  text: string;
}

/** Operadores que encerram um comando: o próximo token volta a ser um comando. */
const COMMAND_SEPARATORS = new Set(['|', ';', '&', '&&', '||']);
const OTHER_OPERATORS = new Set(['>', '>>', '<', '2>']);

/** Divide em palavras sem perder os espaços; strings entre aspas, mesmo incompletas, ficam inteiras. */
const TOKEN_PATTERN = /\s+|"[^"]*"?|'[^']*'?|[^\s"']+/g;

function classify(word: string, expectsCommand: boolean): CommandTokenType {
  if (COMMAND_SEPARATORS.has(word) || OTHER_OPERATORS.has(word)) return 'operator';
  if (word.startsWith('"') || word.startsWith("'")) return 'string';
  if (expectsCommand) return 'command';
  if (/^[-/]\w/.test(word)) return 'parameter';
  if (/^\d+(\.\d+)?$/.test(word)) return 'number';
  return 'argument';
}

export function tokenizeCommand(command: string): CommandToken[] {
  let expectsCommand = true;

  return (command.match(TOKEN_PATTERN) ?? []).map((text) => {
    if (/^\s+$/.test(text)) return { type: 'space', text };

    const type = classify(text, expectsCommand);
    expectsCommand = COMMAND_SEPARATORS.has(text);
    return { type, text };
  });
}

/** Classe de cor de cada tipo de token. */
export const COMMAND_TOKEN_COLORS: Record<CommandTokenType, string> = {
  command: 'text-term-yellow',
  parameter: 'text-term-dim',
  operator: 'text-term-dim',
  string: 'text-term-cyan-dark',
  number: 'text-term-bright',
  argument: 'text-term-bright',
  space: '',
};
