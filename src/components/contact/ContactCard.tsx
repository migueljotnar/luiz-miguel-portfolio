import type { ReactNode } from 'react';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';
import type { CopyStatus } from '../../hooks/useCopyToClipboard';
import type { Contact } from '../../types/portfolio';
import { StatusTag } from '../terminal/StatusTag';
import { Card } from '../ui/Card';
import { ContactIcon } from '../ui/ContactIcon';
import { PILL_BASE, PILL_FILLED, PILL_OUTLINE } from '../ui/pill';

/** Rótulo do botão de copiar após a tentativa, no estilo de log do terminal. */
const COPY_LABELS: Record<Exclude<CopyStatus, 'idle'>, ReactNode> = {
  copied: <StatusTag status="copied" />,
  error: (
    <>
      <StatusTag status="error" /> copie manualmente
    </>
  ),
};

interface ContactCardProps {
  contact: Contact;
}

/** Contato como "conexão de rede": plataforma, usuário, link e cópia do endereço. */
export function ContactCard({ contact }: ContactCardProps) {
  const [copyStatus, copy] = useCopyToClipboard();
  // E-mail abre o programa de e-mail (sem nova aba) e copia o endereço, não o `mailto:`.
  const isEmail = contact.platform === 'email';
  const copyValue = isEmail ? contact.handle : contact.url;
  const copyWhat = isEmail ? 'e-mail' : 'link';

  return (
    <Card className="flex h-full flex-col items-center gap-4">
      {/* Cor da marca; o GitHub (quase preto) herda `text-term-bright`. */}
      <ContactIcon platform={contact.platform} className="size-9 text-term-bright" />

      <div className="flex flex-col gap-1">
        <h3 className="text-sm font-semibold text-term-bright">{contact.label}</h3>
        {/* `<wbr>` antes do "@": endereços longos quebram ali, e não no meio do domínio. */}
        <p className="text-xs wrap-anywhere text-term-muted">
          {contact.handle.split('@').map((part, index) => (
            <span key={index}>
              {index > 0 && (
                <>
                  <wbr />@
                </>
              )}
              {part}
            </span>
          ))}
        </p>
      </div>

      <div className="mt-auto flex flex-wrap justify-center gap-2">
        <a
          href={contact.url}
          {...(isEmail ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
          aria-label={isEmail ? `Enviar e-mail para ${contact.handle}` : `Abrir ${contact.label} em nova aba`}
          className={`${PILL_BASE} ${PILL_FILLED} hover:bg-term-text`}
        >
          {isEmail ? 'enviar e-mail' : 'abrir ↗'}
        </a>
        <button
          type="button"
          onClick={() => copy(copyValue)}
          aria-label={isEmail ? `Copiar o endereço ${contact.handle}` : `Copiar link do ${contact.label}`}
          className={`${PILL_BASE} ${PILL_OUTLINE}`}
        >
          {copyStatus === 'idle' ? `copiar ${copyWhat}` : COPY_LABELS[copyStatus]}
        </button>
      </div>

      {/* Anuncia o resultado da cópia para leitores de tela (o rótulo visual muda sozinho). */}
      <span role="status" className="sr-only">
        {copyStatus === 'copied' && `${isEmail ? 'E-mail' : `Link do ${contact.label}`} copiado`}
        {copyStatus === 'error' && `Não foi possível copiar o ${copyWhat}`}
      </span>
    </Card>
  );
}
