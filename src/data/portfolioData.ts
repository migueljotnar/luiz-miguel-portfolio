import type { Education, PortfolioData } from '../types/portfolio';

/**
 * FONTE ÚNICA DA VERDADE DO PORTFÓLIO
 *
 * Todo texto, tecnologia, projeto e link exibido no site vem deste arquivo.
 * Para atualizar o site, edite apenas aqui; os componentes se ajustam sozinhos.
 * Os formatos aceitos estão documentados em `src/types/portfolio.ts`.
 */

/** Formação: usada no perfil (INÍCIO) e no bloco de formação (SOBRE MIM). */
const education: Education = {
  degree: 'Análise e Desenvolvimento de Sistemas',
  level: 'Tecnólogo',
  // institution: 'Nome da instituição',
  // completionYear: 2025,
};

export const portfolioData: PortfolioData = {
  /* ---------------------------------------------------------------------- */
  /*  Janela e prompt no estilo CMD: C:\Users\luiz>                        */
  /* ---------------------------------------------------------------------- */
  terminal: {
    windowTitle: 'C:\\WINDOWS\\system32\\cmd.exe',
    promptPath: 'C:\\Users\\luiz',
  },

  /* ---------------------------------------------------------------------- */
  /*  Seções: alimentam o menu superior e o comando exibido em cada seção. */
  /*  A ordem aqui é a ordem no menu.                                       */
  /* ---------------------------------------------------------------------- */
  sections: [
    { id: 'inicio', label: 'INÍCIO', command: 'apresentacao.bat' },
    { id: 'sobre', label: 'SOBRE MIM', command: 'type sobre_mim.txt' },
    { id: 'tecnologias', label: 'TECNOLOGIAS', command: 'dir tecnologias' },
    { id: 'projetos', label: 'PROJETOS', command: 'dir projetos' },
    { id: 'contato', label: 'CONTATO', command: 'ping contato' },
  ],

  /* ---------------------------------------------------------------------- */
  /*  Seção INÍCIO: botões de ação rápida abaixo da apresentação            */
  /* ---------------------------------------------------------------------- */
  hero: {
    actions: [
      { label: 'VER PROJETOS', targetId: 'projetos', emphasis: 'primary' },
      { label: 'FALE COMIGO', targetId: 'contato', emphasis: 'secondary' },
    ],
  },

  /* ---------------------------------------------------------------------- */
  /*  Perfil                                                                */
  /* ---------------------------------------------------------------------- */
  profile: {
    fullName: 'Luiz Miguel Raydan Mota Dantas',
    displayName: 'Luiz Miguel',
    headline: 'Desenvolvedor Web · Front-end',
    education,
    summary: 'Construo aplicações web com React, Next.js e TypeScript.',
    photo: {
      // Gerada por `npm run optimize:photo` a partir de `media/profile-original.jpg`.
      src: 'profile.webp',
      alt: 'Foto de perfil de Luiz Miguel Raydan Mota Dantas',
    },
  },

  /* ---------------------------------------------------------------------- */
  /*  Seção SOBRE MIM                                                       */
  /*  Cada bloco vira uma coluna; adicione ou remova blocos à vontade.      */
  /* ---------------------------------------------------------------------- */
  about: {
    intro:
      'A graduação me deu visão do ciclo completo do software, do levantamento de requisitos à entrega. No front-end, aplico essa visão escrevendo código previsível: fácil de ler, testar e evoluir.',
    blocks: [
      {
        id: 'formacao',
        title: 'FORMAÇÃO ACADÊMICA',
        items: [
          'Análise de requisitos e modelagem de sistemas',
          'Programação orientada a objetos',
          'Banco de dados relacional e SQL',
          'Engenharia de software',
        ],
      },
      {
        id: 'foco',
        title: 'FOCO TÉCNICO',
        items: [
          'Interfaces responsivas e acessíveis',
          'Consumo de APIs REST',
          'Performance e SEO',
        ],
      },
      {
        id: 'filosofia',
        title: 'FILOSOFIA DE CÓDIGO',
        items: [
          'Tipagem estática para pegar erros cedo',
          'Componentes pequenos e reutilizáveis',
          'Dados separados da interface',
          'HTML semântico',
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------------- */
  /*  Tecnologias (nova tecnologia? veja o passo a passo em TechnologyId)  */
  /* ---------------------------------------------------------------------- */
  technologies: [
    {
      id: 'javascript',
      name: 'JavaScript',
      category: 'linguagem',
      description:
        'Base de toda a lógica no navegador: manipulação de dados, eventos, assincronismo com Promises e async/await e recursos modernos do ECMAScript.',
    },
    {
      id: 'typescript',
      name: 'TypeScript',
      category: 'linguagem',
      description:
        'Tipagem estrita de props, interfaces de domínio e modelos de dados, prevenindo erros em tempo de compilação e deixando o código autodocumentado.',
    },
    {
      id: 'tailwind',
      name: 'Tailwind CSS',
      category: 'estilização',
      description:
        'Estilização utilitária com design tokens centralizados no tema, layouts responsivos e consistência visual sem CSS duplicado.',
    },
    {
      id: 'react',
      name: 'React',
      category: 'biblioteca',
      description:
        'Interfaces componentizadas e reutilizáveis, gerenciamento de estado com hooks e renderização orientada a dados.',
    },
    {
      id: 'nextjs',
      name: 'Next.js',
      category: 'framework',
      description:
        'Aplicações React full-stack com roteamento baseado em arquivos, renderização no servidor (SSR/SSG) e otimizações de performance e SEO.',
    },
    {
      id: 'sql',
      name: 'SQL',
      category: 'linguagem',
      description:
        'Modelagem de bancos de dados relacionais, normalização e consultas com JOINs, agregações e filtros para extrair exatamente os dados de que a aplicação precisa.',
    },
    {
      id: 'docker',
      name: 'Docker',
      category: 'ferramenta',
      description:
        'Ambientes de desenvolvimento reproduzíveis com containers, Dockerfile e Docker Compose para subir aplicação e banco de dados com um único comando.',
    },
    {
      id: 'powershell',
      name: 'PowerShell',
      category: 'linguagem',
      description:
        'Automação de instalação e configuração no Windows com scripts modulares, registro de log, reversão de alterações em caso de falha e testes automatizados com Pester.',
    },
  ],

  /* ---------------------------------------------------------------------- */
  /*  Projetos                                                              */
  /* ---------------------------------------------------------------------- */
  // Modelo para adicionar um projeto (copie, descomente e preencha):
  // {
  //   id: 'nome-do-projeto',
  //   title: 'Nome do Projeto',
  //   description: 'Problema resolvido e como foi resolvido.',
  //   technologyIds: ['react', 'typescript', 'tailwind'],
  //   links: { repository: 'https://github.com/...', deploy: 'https://...' },
  // },
  projects: [
    {
      id: 'instalador-unificado',
      title: 'Instalador Unificado',
      description:
        'Instalador em autoatendimento que prepara o computador de trabalho conforme o perfil do usuário: VPN, telefonia, driver e rede em um único .exe, sem depender do suporte para configurar cada ferramenta. Verifica a máquina antes de alterar qualquer coisa, desfaz tudo se algo falhar e retoma instalações interrompidas. Telas em Inno Setup, lógica em módulos PowerShell e testes com Pester.',
      technologyIds: ['powershell'],
      links: {},
      notice: 'Código não disponível: projeto de uso interno, com repositório privado.',
    },
    {
      id: 'portfolio',
      title: 'Este Portfólio',
      description:
        'Interface no estilo do CMD do Windows, com cada seção como a saída de um comando. O conteúdo vem de um único arquivo de dados tipado e os componentes apenas o renderizam. Filtro de projetos por tecnologia, menu com scroll-spy, suporte a movimento reduzido e deploy contínuo no GitHub Pages via GitHub Actions.',
      technologyIds: ['react', 'typescript', 'tailwind'],
      links: { repository: 'https://github.com/migueljotnar/luiz-miguel-portfolio' },
      isCurrentSite: true,
    },
  ],

  /* ---------------------------------------------------------------------- */
  /*  Contatos                                                              */
  /* ---------------------------------------------------------------------- */
  contacts: [
    {
      platform: 'linkedin',
      label: 'LinkedIn',
      handle: 'lmr-motadantas',
      url: 'https://www.linkedin.com/in/lmr-motadantas/',
    },
    {
      platform: 'github',
      label: 'GitHub',
      handle: 'migueljotnar',
      url: 'https://github.com/migueljotnar',
    },
    {
      platform: 'email',
      label: 'E-mail',
      handle: 'arquivos.docluiz@gmail.com',
      url: 'mailto:arquivos.docluiz@gmail.com',
    },
  ],
};
