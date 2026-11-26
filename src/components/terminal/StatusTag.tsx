type Status = 'ok' | 'info' | 'active' | 'copied' | 'error';

const STATUS_STYLES: Record<Status, { label: string; className: string }> = {
  ok: { label: 'OK', className: 'text-term-green' },
  info: { label: 'INFO', className: 'text-term-cyan' },
  active: { label: 'ATIVO', className: 'text-term-green' },
  copied: { label: 'COPIADO!', className: 'text-term-green' },
  error: { label: 'ERRO', className: 'text-term-red' },
};

interface StatusTagProps {
  status: Status;
}

/** Indicador de status no estilo de log de sistema, ex.: `[OK]`, com a cor do nível (verde, ciano, vermelho). */
export function StatusTag({ status }: StatusTagProps) {
  const { label, className } = STATUS_STYLES[status];

  return (
    <span className="font-semibold">
      <span className="text-term-dim">[</span>
      <span className={className}>{label}</span>
      <span className="text-term-dim">]</span>
    </span>
  );
}
