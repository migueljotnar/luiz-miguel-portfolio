import { portfolioData } from '../../data/portfolioData';

/** Rodapé no estilo barra de status do terminal: assinatura com o ano corrente. */
export function Footer() {
  const { profile } = portfolioData;

  return (
    <footer className="border-t border-term-border bg-term-surface">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-4 py-8 text-center text-xs">
        <p className="text-term-dim">
          © {new Date().getFullYear()} {profile.fullName}
        </p>
      </div>
    </footer>
  );
}
