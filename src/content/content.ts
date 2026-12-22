// Todo o conteúdo do site vive aqui. Para atualizar o portfólio, edite este arquivo.
// All site copy lives here. To update the portfolio, edit this file only.

import type { StackIcon } from "@/components/stackIcons";

export type Locale = "pt" | "en";

export const site = {
  url: "https://jplira.dev",
  name: "João Pedro Lira",
  email: "contact.dev.jplira@gmail.com",
  github: "https://github.com/lirajoaop",
  linkedin: "https://www.linkedin.com/in/jo%C3%A3o-pedro-lira/",
  // One résumé per language: PT at "/", EN at "/en".
  cv: { pt: "/curriculo-joao-pedro-lira.pdf", en: "/resume-joao-pedro-lira.pdf" } satisfies Record<Locale, string>,
};

/** `core` marks the main stack; `used` lists where it was used (only facts already on the site). */
export type StackItem = {
  name: string;
  icon?: StackIcon;
  core?: boolean;
  used?: { where: string; what: string }[];
};

/** A term in a decision's body that opens a short definition; `text` must appear verbatim in the body. */
export type GlossaryTerm = { id: string; text: string; title: string; def: string; example: string };

/** Copy for the PsiEncontra scoring demo. `{names}`, `{mean}` and `{n}` are filled in by the component. */
export type IpsativeDemoCopy = {
  tab: string;
  badge: string;
  title: string;
  note: string;
  rawLegend: string;
  ipsLegend: string;
  rawShort: string;
  ipsShort: string;
  rankFormat: string;
  numberLocale: string;
  and: string;
  dims: { key: string; label: string; example: number }[];
  styleOn: string;
  styleOff: string;
  flat: string;
  reset: string;
  messages: { idle: string; shifted: string; unshifted: string; flat: string; ceilingOne: string; ceilingMany: string; ips: string };
};

export type Project = {
  slug: string;
  name: string;
  kicker: string;
  /** Accessible name of the screenshot switcher; falls back to `projects.galleryLabel`. */
  galleryLabel?: string;
  /** Short status pills shown next to the name (e.g. "In development", "Private code"). */
  badges?: string[];
  tagline: string;
  problem: string;
  solution: string;
  decisions: { title: string; body: string; terms?: GlossaryTerm[] }[];
  stack: string[];
  links: { label: string; href: string; primary?: boolean }[];
  /** Small line under the buttons (e.g. demo credentials). */
  linkNote?: string;
  /** `srcDark` replaces `src` while the site is in dark theme. */
  images?: { src: string; srcDark?: string; alt: string; label: string }[];
  flow?: { step: string; detail: string }[];
  demo?: IpsativeDemoCopy;
};

export type Content = {
  meta: { title: string; description: string; ogLocale: string };
  nav: { label: string; href: string }[];
  ui: {
    cv: string;
    switchLang: string;
    switchLangHref: string;
    toggleTheme: string;
    skip: string;
    menu: string;
    backToTop: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    facts: { k: string; v: string }[];
  };
  experience: {
    label: string;
    title: string;
    company: string;
    companyAbout: string;
    location: string;
    roles: { title: string; period: string; current?: boolean; bullets: string[] }[];
  };
  projects: {
    label: string;
    title: string;
    lead?: string;
    problemLabel: string;
    solutionLabel: string;
    decisionsLabel: string;
    flowLabel: string;
    flowHint: string;
    galleryLabel: string;
    glossarySee: string;
    glossaryClose: string;
    items: Project[];
  };
  stack: {
    label: string;
    title: string;
    hint: string;
    coreLabel: string;
    groups: { name: string; items: StackItem[] }[];
  };
  learning: {
    label: string;
    title: string;
    featured: {
      badge: string;
      name: string;
      org: string;
      body: string;
      modules: { n: string; title: string; body: string }[];
    };
    degreesLabel: string;
    coursesLabel: string;
    items: { title: string; org: string; period: string; note?: string; kind: "degree" | "course" }[];
  };
  publications: {
    label: string;
    title: string;
    readLabel: string;
    items: { title: string; date: string; summary: string; href: string }[];
  };
  about: {
    label: string;
    title: string;
    paragraphs: string[];
    principlesTitle: string;
    principles: { title: string; body: string }[];
  };
  contact: {
    label: string;
    title: string;
    body: string;
    email: string;
  };
  terminal: TerminalCopy;
};

/**
 * Copy for the mini terminal. In messages, `{name}` is filled in by the component and shown in bold;
 * text between backticks is a command the visitor can tap to run.
 */
export type TerminalCopy = {
  button: string;
  close: string;
  input: string;
  placeholder: string;
  suggestions: string;
  welcome: string;
  /** Folder name per section id; the visitor can `cd` to either the folder or the id. */
  dirs: { id: string; dir: string }[];
  args: { section: string; project: string };
  help: { help: string; ls: string; cd: string; whoami: string; open: string; theme: string; email: string; cv: string; clear: string };
  whoami: string[];
  msg: {
    notFound: string;
    didYouMean: string;
    typeHelp: string;
    noSection: string;
    top: string;
    projects: string;
    opening: string;
    theme: string;
    light: string;
    dark: string;
    copied: string;
    copyFailed: string;
    cv: string;
    sudo: string;
  };
};

const pt: Content = {
  meta: {
    title: "João Pedro Lira | Desenvolvedor Fullstack (Go + Next.js)",
    description:
      "Desenvolvedor Fullstack na PontoGO. APIs em Go com concorrência e cache em Redis, interfaces em React/Next.js, apps em React Native e integrações com LLMs.",
    ogLocale: "pt_BR",
  },
  nav: [
    { label: "Experiência", href: "#experiencia" },
    { label: "Projetos", href: "#projetos" },
    { label: "Stack", href: "#stack" },
    { label: "Formação", href: "#formacao" },
    { label: "Contato", href: "#contato" },
  ],
  ui: {
    cv: "Currículo",
    switchLang: "EN",
    switchLangHref: "/en",
    toggleTheme: "Alternar tema",
    skip: "Pular para o conteúdo",
    menu: "Menu",
    backToTop: "Voltar ao topo",
  },
  hero: {
    eyebrow: "Desenvolvedor Fullstack · Go + Next.js",
    title: "Faço backends rápidos em Go",
    titleAccent: "e interfaces que as pessoas entendem.",
    lead:
      "Sou fullstack na PontoGO. Trabalho com APIs em Go, cache em Redis e apps em React, Next.js e React Native rodando em produção. Me formei em Psicologia, e isso me deixou com o costume de entender o problema antes de pensar no código.",
    ctaPrimary: "Ver projetos",
    ctaSecondary: "Baixar currículo",
    facts: [
      { k: "Atualmente", v: "Fullstack @ PontoGO" },
      { k: "Local", v: "Fortaleza, CE" },
      { k: "Idiomas", v: "PT nativo, EN avançado" },
    ],
  },
  experience: {
    label: "Experiência",
    title: "O que eu já entreguei em produção",
    company: "PontoGO",
    companyAbout: "Plataforma de controle de ponto e gestão de jornada",
    location: "Fortaleza, CE",
    roles: [
      {
        title: "Desenvolvedor Fullstack",
        period: "mai/2025 até hoje",
        current: true,
        bullets: [
          "Implementei caches com Redis e sua lógica de invalidação, como parte do projeto de cache da plataforma.",
          "Paralelizei em Go a geração de relatórios com grande volume de dados, antes processada em sequência e responsável por falhas no carregamento da página. Com goroutines, sync.WaitGroup e um semáforo limitando a concorrência, a página se estabilizou e ganhou desempenho.",
          "Criei as páginas de espelho de ponto e de assinatura e cancelamento e fiz o redesign da gestão de pessoas e do back-office (painel administrativo), com estado gerenciado por Context e Redux e renderização no servidor com Next.js.",
          "Desenvolvo a lógica de formulários complexos com validação, como escalas, tolerâncias e regras de jornada, além de logs e relatórios em PDF e Excel.",
          "Sou responsável pela estilização de toda a aplicação com TailwindCSS (telas, modais e componentes) e desenvolvo os aplicativos mobile em React Native com TypeScript.",
          "Usei Grafana e Prometheus para acompanhar as métricas da plataforma.",
          "Sou responsável por deploys e pela publicação de aplicativos em produção, com acompanhamento na Vercel e configuração de domínios.",
          "Modelo e integro dados no Firestore e corrijo bugs para manter o sistema estável.",
          "Treino e acompanho estagiários e participo das entrevistas técnicas.",
        ],
      },
      {
        title: "Estagiário de Desenvolvimento",
        period: "out/2024 a mai/2025",
        bullets: [
          "Implementei Dark Mode em toda a aplicação, com consistência visual entre as telas.",
          "Construí telas novas, da interface à lógica, e melhorei fluxos que já existiam.",
          "Corrigi bugs e refinei componentes do frontend.",
        ],
      },
    ],
  },
  projects: {
    label: "Projetos",
    title: "Quatro estudos de caso, todos no ar",
    problemLabel: "Problema",
    solutionLabel: "Solução",
    decisionsLabel: "Decisões técnicas",
    flowLabel: "Fluxo de uma requisição",
    flowHint: "Toque numa etapa para ver o que ela faz.",
    galleryLabel: "Telas do PsiEncontra",
    glossarySee: "Ver na prática",
    glossaryClose: "Fechar",
    items: [
      {
        slug: "rastrolab",
        name: "RastroLab",
        kicker: "Produto em desenvolvimento, já em uso em campo",
        badges: ["Em desenvolvimento", "Código privado"],
        tagline:
          "Um app para o controle tecnológico de obras, começando pela ficha de concretagem. Nasceu de um pedido de um engenheiro de campo, que o usa em concretagens reais de uma obra de infraestrutura urbana.",
        problem:
          "Na fiscalização de uma concretagem, cada caminhão gera um registro: nota fiscal, horários de saída da usina, chegada e descarga, abatimento, temperatura, volume e água adicionada. O técnico preenche isso no canteiro, muitas vezes sem sinal, e depois monta o relatório no modelo da contratante. O ponto de partida foi uma ficha em HTML que guardava tudo no próprio celular: sem equipe, sem histórico e sem cópia fora do aparelho.",
        solution:
          "Um PWA que funciona sem internet e sincroniza quando o sinal volta. Cada técnico entra com usuário e senha criados pelo administrador, vê só as obras em que trabalha e registra as fichas no celular, com alertas em tempo real (tempo até a chegada, tempo até o fim da descarga, temperatura do concreto) e o relatório em PDF no modelo oficial. Cada ficha tem um responsável, pode ser passada para outro técnico e guarda o histórico de cada campo alterado. A primeira fase está concluída e em uso em campo desde novembro de 2026.",
        decisions: [
          {
            title: "Sincronização própria, com conflito visível",
            body: "O app é offline-first: cada registro tem um número de versão, e o que é feito sem conexão entra numa fila de saída e sobe quando o sinal volta. Se outra pessoa alterou a mesma ficha nesse meio-tempo, o app mostra o conflito a quem está editando, em vez de sobrescrever. Avaliei serviços prontos de sincronização, mas eles resolvem a edição simultânea de verdade, que aqui não existe: cada ficha tem um responsável por vez.",
            terms: [
              {
                id: "offline",
                text: "offline-first",
                title: "Offline-first",
                def: "O dado é gravado primeiro no aparelho e só depois enviado ao servidor. O app abre e funciona sem internet.",
                example: "Exemplo: o técnico registra três caminhões no subsolo, sem sinal; ao subir, as três fichas sincronizam sozinhas.",
              },
            ],
          },
          {
            title: "API em Go que nunca enxerga mais do que o usuário",
            body: "A API roda cada requisição dentro de uma transação com a identidade de quem chamou, então as regras de acesso do banco (RLS) continuam valendo. O papel de banco da API não tem acesso a nenhuma tabela: uma consulta que esquecesse de assumir o usuário recebe “permissão negada”, e não os dados de todas as empresas.",
            terms: [
              {
                id: "rls",
                text: "RLS",
                title: "RLS",
                def: "Row-level security: regras dentro do PostgreSQL que decidem quais linhas cada usuário pode ler ou alterar.",
                example: "Exemplo: um técnico da obra A pede a lista de fichas e o banco devolve só as da obra A, mesmo que a consulta não tenha filtro.",
              },
            ],
          },
          {
            title: "O banco do celular como esquema distribuído",
            body: "Cada celular atualiza o próprio banco quando abre o app, às vezes semanas depois e pulando versões. Toda ficha que entra no app (do aparelho, do servidor ou de um backup) passa por um único normalizador que preenche campos ausentes, e campos desconhecidos são preservados, para que uma versão antiga do app não apague o que uma versão nova gravou.",
          },
          {
            title: "Criar usuário sem transação entre dois sistemas",
            body: "A conta fica no Supabase Auth e o perfil no PostgreSQL, sem transação em comum. A API cria a conta, grava perfil e acessos numa transação só e, se essa parte falhar, apaga a conta criada (compensação). Se até a exclusão falhar, a conta órfã é registrada no log para remoção manual.",
          },
          {
            title: "Testes em três camadas: banco, lógica e ponta a ponta",
            body: "252 asserções em pgTAP testam as regras de acesso direto no PostgreSQL, a última barreira: valem para o app, para a API e para quem chamar o banco com a chave pública. 246 testes de unidade (Vitest) cobrem as regras puras, o normalizador e a fila de sincronização. Mais de 50 testes de ponta a ponta com Playwright cobrem o app, entre eles um teste de aceitação com dois celulares: um trabalha offline, os dois editam a mesma ficha, o conflito é resolvido e a ficha muda de responsável. Uma auditoria com axe verifica a acessibilidade, e outro teste confere as telas de 320 px.",
          },
        ],
        stack: ["Go", "pgx", "PostgreSQL", "Supabase (Auth e RLS)", "React 19", "TypeScript", "Vite", "Dexie (IndexedDB)", "PWA", "Tailwind 4", "jsPDF", "Playwright", "pgTAP", "Sentry", "Railway", "Vercel"],
        links: [{ label: "Ver a demo", href: "https://rastrolab-demo.vercel.app", primary: true }],
        linkNote: "Entre com o usuário “visitante” e a senha “conheca-o-rastrolab”. Os dados são fictícios.",
        galleryLabel: "Telas do RastroLab",
        images: [
          { src: "/projects/rastrolab-lista.png", srcDark: "/projects/rastrolab-lista-dark.png", label: "Lista de concretagens", alt: "Três telas da lista de concretagens do RastroLab no celular: a lista completa, o filtro “Este mês” ativo e o intervalo de datas aberto, com Início e Fim" },
          { src: "/projects/rastrolab-ficha.png", srcDark: "/projects/rastrolab-ficha-dark.png", label: "Ficha", alt: "Três telas de ficha do RastroLab no celular: o resumo de uma laje finalizada com 40 m³, o caminhão com slump de 140 mm fora da faixa de 100 ± 20 mm e um pilar em andamento com um caminhão descarregando" },
          { src: "/projects/rastrolab-pdf.png", srcDark: "/projects/rastrolab-pdf-dark.png", label: "Relatório em PDF", alt: "Primeira página do relatório em PDF Rastreabilidade do Concreto, com a tabela de caminhões da concretagem" },
        ],
      },
      {
        slug: "psiencontra",
        name: "PsiEncontra",
        kicker: "Psicologia + Engenharia + IA",
        tagline:
          "Uma plataforma que ajuda estudantes de Psicologia a descobrir com quais abordagens teóricas e campos de atuação têm mais afinidade. É onde as minhas duas formações se juntam.",
        problem:
          "Nos primeiros semestres, o estudante de Psicologia se depara com várias abordagens (Psicanálise, TCC, Gestalt, Fenomenologia…) e vários campos de atuação, e não tem ferramentas práticas para refletir sobre as próprias inclinações.",
        solution:
          "Há dois modos de questionário. No simples, uma IA interpreta respostas abertas. No detalhado, são cerca de 76 itens Likert pontuados por um algoritmo determinístico. O resultado mostra rankings de 8 abordagens e 9 campos, gráficos radar, explicações personalizadas e um PDF para exportar.",
        decisions: [
          {
            title: "Pontuação determinística em Go",
            body: "No modo detalhado uso normalização ipsativa, que mede o desvio de cada pessoa em relação à própria média. Isso anula o viés de aquiescência e torna o resultado reproduzível. A IA só escreve os textos, não dá a nota.",
            terms: [
              {
                id: "ips",
                text: "normalização ipsativa",
                title: "Normalização ipsativa",
                def: "Comparar cada resposta com a média da própria pessoa, e não com a escala de 1 a 5. A nota indica o que ela prefere mais e o que prefere menos.",
                example: "Exemplo: um 4 de quem marca quase tudo 5 é uma preferência fraca. Um 4 de quem costuma marcar 2 é uma preferência forte.",
              },
              {
                id: "aq",
                text: "viés de aquiescência",
                title: "Viés de aquiescência",
                def: "A tendência de concordar com as afirmações quase sempre, qualquer que seja o conteúdo.",
                example: "Exemplo: duas estudantes preferem Psicanálise a TCC na mesma medida, mas uma marca 4 e 2, e a outra, que concorda com tudo, marca 5 e 3. Pela nota bruta, a segunda parece gostar mais das duas abordagens.",
              },
            ],
          },
          {
            title: "IA com fallback automático",
            body: "O provedor principal é o Gemini Flash-Lite. Se ele falhar, o sistema passa para o Groq (Llama 3.3 70B) e o usuário não fica sem resposta.",
          },
          {
            title: "Rate limiting por escopo",
            body: "Token bucket por IP: 60 req/min no geral, 10 nas rotas de autenticação e 5 no envio de respostas, que é a rota mais cara.",
          },
          {
            title: "Fluxo anônimo com claim",
            body: "Dá para responder sem ter conta. Depois, ao fazer login, a pessoa vincula a sessão à conta (JWT por cookie ou Bearer, Google OAuth, bcrypt).",
          },
          {
            title: "Artefatos gerados no servidor",
            body: "O PDF é gerado em Go com gofpdf e o Story de 1080×1920 com QR code sai do next/og, para compartilhar o resultado.",
          },
        ],
        stack: ["Go", "Gin", "GORM", "PostgreSQL", "Next.js 16", "React 19", "Tailwind 4", "Recharts", "Gemini", "Groq", "Docker", "Railway", "Vercel"],
        links: [
          { label: "Ver ao vivo", href: "https://psiencontra.vercel.app", primary: true },
          { label: "Código", href: "https://github.com/lirajoaop/psiencontra" },
        ],
        demo: {
          tab: "Pontuação",
          badge: "interativo",
          title: "Como a nota é calculada",
          note: "Simulação reduzida: 1 resposta por abordagem. No app são 5, com uma invertida.",
          rawLegend: "Nota bruta (média de 1 a 5)",
          ipsLegend: "Nota ipsativa (5 a 95)",
          rawShort: "Bruta",
          ipsShort: "Ipsativa",
          rankFormat: "{n}º",
          numberLocale: "pt-BR",
          and: "e",
          dims: [
            { key: "psicanalise", label: "Psicanálise", example: 4 },
            { key: "tcc", label: "TCC", example: 2 },
            { key: "humanismo", label: "Humanismo", example: 3 },
            { key: "gestalt", label: "Gestalt", example: 1 },
          ],
          styleOn: "Responder tudo +1",
          styleOff: "Voltar ao estilo original",
          flat: "Tudo igual",
          reset: "Voltar ao exemplo",
          messages: {
            idle: "Mude as respostas ou aperte “Responder tudo +1” para simular a mesma pessoa com um estilo de resposta mais concordante.",
            shifted: "Mesma pessoa, estilo mais concordante: as notas brutas subiram, mas o perfil ipsativo e o ranking não mudaram. A nota mede preferência relativa, não o quanto a pessoa concorda com tudo.",
            unshifted: "Estilo original de volta. O perfil ipsativo continua o mesmo.",
            flat: "Todas as respostas iguais: não há preferência relativa, então todas as abordagens ficam em 50.",
            ceilingOne: "{names} já estava em 5 e não pôde subir. A preferência relativa mudou e, por isso, o perfil também mudou: é o efeito teto da escala.",
            ceilingMany: "{names} já estavam em 5 e não puderam subir. A preferência relativa mudou e, por isso, o perfil também mudou: é o efeito teto da escala.",
            ips: "As barras azuis são a nota ipsativa: cada abordagem comparada com a média das próprias respostas ({mean} neste exemplo). A mais acima da média vira 95, e a mais abaixo vira 5.",
          },
        },
        images: [
          { src: "/projects/result.png", label: "Resultado", alt: "Tela de resultado do PsiEncontra com gráficos radar de abordagens teóricas e campos de atuação" },
          { src: "/projects/questionnaire.png", label: "Questionário", alt: "Pergunta 15 de 76 do modo detalhado do PsiEncontra, com escala de 1 (Discordo totalmente) a 5 (Concordo totalmente)" },
          { src: "/projects/landing.png", label: "Página inicial", alt: "Página inicial do PsiEncontra" },
        ],
      },
      {
        slug: "vota-ai",
        name: "Vota aí",
        kicker: "Jogo multiplayer em tempo real, com servidor em Go",
        tagline:
          "Um jogo de festa para 3 a 12 pessoas: sai uma carta “quem da roda é mais provável de...”, cada jogador vota pelo próprio celular e o mais votado leva a carta. Se houver uma TV por perto, ela vira o telão da partida.",
        problem:
          "Um jogo de festa precisa começar em instantes, só com os celulares de quem está na roda, sem instalar aplicativo nem criar conta. A parte técnica é manter todos os aparelhos na mesma rodada ao mesmo tempo, com voto secreto e prazo comum, mesmo quando a conexão de alguém cai no meio da partida.",
        solution:
          "Quem cria a sala recebe um código de quatro letras e um link, e os demais entram pelo navegador. O servidor em Go guarda o estado da partida, aplica as regras e envia cada mudança por WebSocket aos celulares e ao telão. São 120 cartas em português e 120 em inglês, além das que o próprio grupo escreve. Não há cadastro nem banco de dados: a sala existe só na memória do servidor e é encerrada após 10 minutos sem ninguém conectado. A primeira partida completa com amigos orientou correções no contador de votos, no empate do placar e nas configurações da sala.",
        decisions: [
          {
            title: "Uma goroutine por sala, sem mutex na partida",
            body: "Só a goroutine da sala lê e altera o estado da partida. Votos, quedas de conexão e prazos esgotados entram na fila de um canal e são aplicados um de cada vez, na ordem de chegada. Um voto enviado no último segundo e o fim do tempo nunca alteram a rodada ao mesmo tempo, e as regras do jogo ficam em código sequencial, sem travas. O único mutex protege o registro de salas abertas.",
          },
          {
            title: "Voto secreto garantido no servidor",
            body: "A cada mudança, o servidor monta um snapshot para cada conexão. O jogador recebe o próprio voto e, dos outros, apenas se já votaram; a revelação traz só a contagem. Esconder os votos na interface não bastaria: quem inspecionasse o tráfego no navegador os encontraria. Aqui, os votos alheios nunca chegam ao aparelho.",
            terms: [
              {
                id: "snapshot",
                text: "snapshot",
                title: "Snapshot",
                def: "Uma cópia completa do estado naquele instante, e não apenas do que mudou desde a última mensagem.",
                example: "Exemplo: um celular fica sem sinal por duas rodadas; ao reconectar, um único snapshot traz a partida como ela está agora.",
              },
            ],
          },
          {
            title: "Reconexão no mesmo lugar",
            body: "Ao entrar na sala, o navegador guarda um token aleatório. Se a conexão cai, o cliente tenta de novo em intervalos crescentes, e o token devolve o mesmo lugar, com as mesmas cartas. Enquanto isso, a rodada não trava: a revelação espera apenas os jogadores conectados.",
          },
          {
            title: "Um só prazo para todas as telas",
            body: "O prazo da votação é definido pelo servidor, e cada mensagem de estado leva também a hora do servidor. O cliente calcula a diferença em relação a um relógio monotônico do navegador, então um celular com a hora errada mostra a mesma contagem regressiva do telão.",
          },
          {
            title: "Testes que não esperam o relógio",
            body: "O relógio do servidor é injetável: os testes adiantam o tempo para encerrar uma votação de 30 segundos ou uma sala ociosa sem espera real. No CI, a suíte em Go roda com o detector de corridas, e o Vitest cobre as telas e a conexão do frontend.",
          },
        ],
        stack: ["Go", "WebSocket", "React 19", "TypeScript", "Vite", "Tailwind 4", "Vitest", "Docker", "Railway", "Vercel"],
        links: [
          { label: "Ver ao vivo", href: "https://vota-ai-five.vercel.app", primary: true },
          { label: "Código", href: "https://github.com/lirajoaop/vota-ai" },
        ],
        linkNote: "Uma partida começa com pelo menos 3 jogadores conectados.",
        galleryLabel: "Telas do Vota aí",
        images: [
          { src: "/projects/vota-ai-votacao.png", label: "Votação", alt: "Votação no Vota aí: a TV mostra a carta “Quem da roda é mais provável de fazer amizade com o segurança?”, quem já votou e 26 segundos restantes; ao lado, o celular mostra a lista de jogadores com o voto em Lucas e a mesma contagem" },
          { src: "/projects/vota-ai-revelacao.png", label: "Revelação", alt: "Revelação no Vota aí: a TV mostra que Lucas leva a carta, com 3 votos, seguido de Marina e Rafael, com 1 voto cada; ao lado, o celular do anfitrião pede para olhar para a TV e traz os botões Próxima carta e Pausar" },
          { src: "/projects/vota-ai-celular.png", label: "Só com celulares", alt: "Três telas do Vota aí no celular, sem telão: a sala com código e cinco jogadores, a votação com a carta e a lista de nomes, e a revelação com a contagem de votos" },
        ],
      },
      {
        slug: "gopportunities",
        name: "Go Opportunities",
        kicker: "API REST em Go + Frontend Next.js",
        tagline:
          "Uma plataforma completa para gerenciar vagas de emprego, com API em Go organizada em camadas e frontend em React 19 e Next.js. Está em produção com frontend, backend e banco hospedados separadamente.",
        problem:
          "Eu queria uma base de API em Go que fosse fácil de manter, testar e evoluir, e que tivesse um frontend de verdade consumindo ela em produção. Um CRUD de exemplo não resolvia isso.",
        solution:
          "A API foi feita com Gin e GORM em Handler, Service e Repository, documentada com Swagger e empacotada em Docker multi-stage. O frontend tem busca em tempo real, filtros por modalidade, dashboard de estatísticas, validação de formulário, toasts e Dark Mode.",
        decisions: [
          {
            title: "Arquitetura em camadas",
            body: "O HTTP, as regras de negócio e o acesso a dados ficam separados. Assim dá para trocar o banco ou testar uma regra sem mexer no resto.",
          },
          {
            title: "Contrato documentado",
            body: "O Swagger é gerado a partir do código com swag, então a documentação da API não fica desatualizada.",
          },
          {
            title: "Deploy desacoplado",
            body: "Frontend na Vercel, API no Render e PostgreSQL gerenciado no Neon. Cada parte escala e é publicada sem depender das outras.",
          },
          {
            title: "Imagem enxuta",
            body: "O Dockerfile multi-stage compila o binário Go numa etapa e entrega uma imagem final pequena.",
          },
        ],
        flow: [
          { step: "Client", detail: "O frontend em Next.js chama a API REST com fetch." },
          { step: "Router", detail: "O Gin direciona a rota /api/v1/openings e aplica o middleware de CORS." },
          { step: "Handler", detail: "A camada HTTP recebe a requisição, valida a entrada e devolve a resposta em JSON." },
          { step: "Service", detail: "As regras de negócio ficam aqui, sem saber nada de HTTP nem de banco." },
          { step: "Repository", detail: "O acesso a dados: as consultas com GORM ficam isoladas nesta camada." },
          { step: "PostgreSQL", detail: "O banco gerenciado no Neon, separado da API no Render." },
        ],
        stack: ["Go", "Gin", "GORM", "PostgreSQL", "Swagger", "Docker", "Next.js 16", "React 19", "Tailwind 4", "Vercel", "Render", "Neon"],
        links: [
          { label: "Ver ao vivo", href: "https://gopportunities-front-end.vercel.app", primary: true },
          { label: "API (código)", href: "https://github.com/lirajoaop/gopportunities" },
          { label: "Frontend (código)", href: "https://github.com/lirajoaop/gopportunities-front-end" },
        ],
      },
    ],
  },
  stack: {
    label: "Stack",
    title: "Ferramentas que uso no dia a dia",
    hint: "Passe o mouse ou toque numa tecnologia para ver onde eu usei.",
    coreLabel: "Principal",
    groups: [
      {
        name: "Backend",
        items: [
          {
            name: "Go",
            icon: "go",
            core: true,
            used: [
              { where: "PontoGO", what: "Geração paralela de relatórios com grande volume de dados: goroutines, sync.WaitGroup e semáforo no lugar do processamento em sequência, que causava falhas no carregamento da página." },
              { where: "PsiEncontra", what: "API e pontuação determinística do modo detalhado, além do PDF gerado com gofpdf." },
              { where: "Go Opportunities", what: "API REST em camadas Handler, Service e Repository." },
            ],
          },
          {
            name: "Gin",
            icon: "gin",
            used: [
              { where: "PsiEncontra", what: "Rotas da API." },
              { where: "Go Opportunities", what: "Rotas da API e middleware de CORS." },
            ],
          },
          {
            name: "GORM",
            used: [
              { where: "PsiEncontra", what: "Acesso ao PostgreSQL." },
              { where: "Go Opportunities", what: "Consultas isoladas na camada Repository." },
            ],
          },
          {
            name: "Swagger",
            icon: "swagger",
            used: [
              { where: "Go Opportunities", what: "Documentação gerada a partir do código com swag." },
            ],
          },
        ],
      },
      {
        name: "Frontend",
        items: [
          {
            name: "Next.js",
            icon: "nextdotjs",
            core: true,
            used: [
              { where: "PontoGO", what: "Telas do produto, com renderização no servidor." },
              { where: "PsiEncontra", what: "Frontend em Next.js 16 e o Story de 1080×1920 gerado com next/og." },
              { where: "Go Opportunities", what: "Frontend com busca em tempo real, filtros e dashboard." },
              { where: "Este portfólio", what: "Next.js 15 com páginas estáticas, em PT e EN." },
            ],
          },
          {
            name: "React",
            icon: "react",
            core: true,
            used: [
              { where: "PontoGO", what: "Criei as páginas de espelho de ponto e de assinatura e cancelamento. Fiz o redesign da gestão de pessoas e do back-office, o painel administrativo, entre outras telas e diversos modais, com o estado gerenciado por Context e Redux." },
              { where: "PsiEncontra", what: "Questionário com escala Likert, resultado com gráficos radar e o login que vincula o resultado à conta." },
              { where: "Go Opportunities", what: "Cards de vagas, formulário em modal com validação, toasts e confirmação antes de excluir." },
            ],
          },
          {
            name: "React Native",
            icon: "react",
            core: true,
            used: [
              { where: "PontoGO", what: "Apps mobile, da construção à publicação em produção." },
            ],
          },
          {
            name: "TypeScript",
            icon: "typescript",
            core: true,
            used: [
              { where: "PontoGO", what: "Apps mobile em React Native." },
              { where: "Este portfólio", what: "Todo o código do site." },
            ],
          },
          {
            name: "JavaScript",
            icon: "javascript",
            used: [
              { where: "PontoGO", what: "A lógica da aplicação: formulários complexos com validação, como escalas, tolerâncias e regras de jornada, além de logs e relatórios em PDF e Excel." },
              { where: "PsiEncontra", what: "Toda a lógica do frontend, do login ao questionário, aos resultados e ao compartilhamento." },
              { where: "Go Opportunities", what: "Busca em tempo real, filtros, estatísticas e formulário com validação campo a campo, só com React e Next.js." },
            ],
          },
          {
            name: "Redux",
            icon: "redux",
            used: [
              { where: "PontoGO", what: "Store e slices do estado global, inclusive nas páginas renderizadas no servidor." },
            ],
          },
          {
            name: "TailwindCSS",
            icon: "tailwindcss",
            used: [
              { where: "PontoGO", what: "Toda a estilização da aplicação: telas, modais e componentes, incluindo o Dark Mode." },
              { where: "PsiEncontra", what: "Tailwind 4 com design tokens e tema claro e escuro em toda a interface, do questionário ao resultado." },
              { where: "Go Opportunities", what: "Tailwind 4 com tema próprio e Dark Mode." },
              { where: "Este portfólio", what: "Sistema visual próprio em Tailwind 4: tokens de cor para tema claro e escuro, escala tipográfica e layout pensado primeiro para o celular." },
            ],
          },
          {
            name: "Recharts",
            used: [
              { where: "PsiEncontra", what: "Gráficos radar das abordagens e dos campos de atuação." },
            ],
          },
        ],
      },
      {
        name: "Dados",
        items: [
          {
            name: "PostgreSQL",
            icon: "postgresql",
            core: true,
            used: [
              { where: "PsiEncontra", what: "Banco principal, com GORM." },
              { where: "Go Opportunities", what: "Banco gerenciado no Neon, separado da API." },
            ],
          },
          {
            name: "Redis",
            icon: "redis",
            core: true,
            used: [
              { where: "PontoGO", what: "Caches e sua lógica de invalidação, no projeto de cache da plataforma." },
            ],
          },
          {
            name: "Firestore",
            icon: "firebase",
            used: [
              { where: "PontoGO", what: "Modelagem e integração dos dados do produto." },
            ],
          },
        ],
      },
      {
        name: "Infra & Observabilidade",
        items: [
          {
            name: "Docker",
            icon: "docker",
            used: [
              { where: "PsiEncontra", what: "API e banco rodando com Docker Compose." },
              { where: "Go Opportunities", what: "Dockerfile multi-stage que entrega uma imagem final pequena." },
            ],
          },
          {
            name: "Grafana",
            icon: "grafana",
            used: [
              { where: "PontoGO", what: "Painéis com as métricas da plataforma." },
            ],
          },
          {
            name: "Prometheus",
            icon: "prometheus",
            used: [
              { where: "PontoGO", what: "Coleta das métricas da plataforma." },
            ],
          },
          {
            name: "Vercel",
            icon: "vercel",
            used: [
              { where: "PontoGO", what: "Acompanhamento dos deploys, configuração de domínios e métricas." },
              { where: "PsiEncontra", what: "Frontend e funções no servidor: a imagem do Story gerada na hora e uma prévia própria de cada resultado quando o link é compartilhado." },
              { where: "Go Opportunities", what: "Frontend publicado à parte, com a API no Render e o banco no Neon." },
              { where: "Este portfólio", what: "Uma prévia publicada para cada PR antes do merge, e Analytics que separa as visitas por origem." },
            ],
          },
          {
            name: "Render",
            icon: "render",
            used: [
              { where: "Go Opportunities", what: "API." },
            ],
          },
          {
            name: "Railway",
            icon: "railway",
            used: [
              { where: "PsiEncontra", what: "API." },
            ],
          },
          {
            name: "Neon",
            used: [
              { where: "Go Opportunities", what: "PostgreSQL gerenciado." },
            ],
          },
        ],
      },
      {
        name: "IA",
        items: [
          {
            name: "Gemini",
            icon: "googlegemini",
            used: [
              { where: "PsiEncontra", what: "Provedor principal: interpreta as respostas abertas e escreve as explicações do resultado." },
            ],
          },
          {
            name: "Groq / Llama",
            icon: "meta",
            used: [
              { where: "PsiEncontra", what: "Fallback automático com Llama 3.3 70B quando o Gemini falha." },
            ],
          },
        ],
      },
    ],
  },
  learning: {
    label: "Formação",
    title: "Continuo estudando",
    degreesLabel: "Graduação",
    coursesLabel: "Cursos e certificações",
    featured: {
      badge: "Concluído em 2026",
      name: "Engenharia de Software com IA",
      org: "Geração Tech 4.0, FullCycle, 96h, Top 50, Medalha de Bronze",
      body: "Um programa de engenharia de software com IA aplicada ao ciclo inteiro de desenvolvimento, do ambiente ao system design.",
      modules: [
        { n: "01", title: "Engenharia de Software e IA aplicada", body: "Ambiente com Docker, revisão de POO, SOLID e Clean Architecture, e IA para refatoração, code review e geração de código." },
        { n: "02", title: "Qualidade de software e testes com IA", body: "Pirâmide de testes, testes automatizados gerados e analisados com IA, e pipelines de CI/CD com inspeção contínua." },
        { n: "03", title: "Workflows com IA, APIs e LLMs", body: "Consumo de APIs de IA, criação de assistentes, automação com n8n e um microsserviço com IA." },
        { n: "04", title: "System design e arquitetura escalável", body: "Como desenhar sistemas que crescem, com IA no processo de arquitetura." },
      ],
    },
    items: [
      { title: "Análise e Desenvolvimento de Sistemas", org: "UNIGRANDE", period: "2025 a 2027", note: "Em andamento", kind: "degree" },
      { title: "Bacharelado em Psicologia", org: "Universidade Federal do Ceará (UFC)", period: "2020 a 2025", kind: "degree" },
      { title: "Geração Tech 3.0: IA e Soft Skills para Programadores", org: "Top 50, Medalha de Prata", period: "Certificação", kind: "course" },
      { title: "Geração Tech 2.0", org: "Certificação", period: "Certificação", kind: "course" },
      { title: "Introdução ao Go", org: "Certificação", period: "Certificação", kind: "course" },
    ],
  },
  publications: {
    label: "Publicações",
    title: "O que eu escrevo no LinkedIn",
    readLabel: "Ler no LinkedIn",
    items: [
      {
        title: "O que eu trouxe do DevFest Fortaleza 2026",
        date: "nov/2026",
        summary:
          "Notas das palestras do evento do GDG Fortaleza: o papel do dev quando a IA escreve o código, que deixa de cuidar só da própria parte e passa a planejar, dividir e revisar o trabalho; regras de negócio numa camada própria; e agentes com o Google ADK.",
        href: "https://www.linkedin.com/posts/jo%C3%A3o-pedro-lira_devfest-devfestfortaleza-gdgfortaleza-ugcPost-7528981043538845696-fE72/",
      },
      {
        title: "Onde a Psicologia e o Código se encontram: PsiEncontra",
        date: "abr/2026",
        summary:
          "Por que criei o PsiEncontra: a angústia de escolher uma abordagem na graduação, o que vi como facilitador no Na Lida da Vida e como Go, Next.js e IA viraram a resposta, no projeto final do Geração Tech 3.0.",
        href: "https://www.linkedin.com/posts/jo%C3%A3o-pedro-lira_fullstack-golang-nextjs-ugcPost-7450735615211425792-AnTI/",
      },
    ],
  },
  about: {
    label: "Sobre",
    title: "Da Psicologia para a engenharia",
    paragraphs: [
      "Me formei em Psicologia na UFC, com foco em Psicologia do Trabalho. Fiz parte do NUTRA, o núcleo de Psicologia do Trabalho da universidade, e estagiei em recrutamento e seleção no SINE/IDT.",
      "A virada veio no Na Lida da Vida, um projeto de extensão da UFC sobre o sentido do trabalho e a orientação para o mercado. Enquanto ajudava estudantes a pensar no próprio caminho, fiz a mesma pergunta para mim e percebi que queria construir software. Mudei de rota e fiquei.",
      "Fora do código, sou movido a música: toco violão, já fui baixista, e The Masterplan, do Oasis, é a que mais toca nos meus fones. Também sou fã de futebol e, quando sobra tempo, jogo um LoL com os amigos.",
    ],
    principlesTitle: "Como eu trabalho",
    principles: [
      {
        title: "Contexto antes do código",
        body: "Antes de qualquer alteração, levanto o contexto do problema: frequência, reprodutibilidade, impacto e urgência. Quando a solução extrapola o meu escopo, escalo com o diagnóstico do que foi investigado, testado e esperado.",
      },
      {
        title: "Menor alteração, efeito controlado",
        body: "Priorizo a menor alteração capaz de resolver o problema, reduzindo o risco de efeitos colaterais em outros fluxos. A entrega só é concluída após a validação em produção, com acompanhamento de logs e métricas.",
      },
      {
        title: "Revisão como diálogo",
        body: "Nas revisões, cobro consistência de padrões, indentação e nomenclatura clara de variáveis e funções. Conduzo a revisão como diálogo: verifico se a solução faz sentido para quem a escreveu e mantenho abertura para rever a minha posição.",
      },
    ],
  },
  contact: {
    label: "Contato",
    title: "Vamos conversar?",
    body: "Gosto de conversar sobre Go, backend e produtos bem feitos. Se quiser trocar uma ideia, me chama.",
    email: "Enviar e-mail",
  },
  terminal: {
    button: "Terminal",
    close: "Fechar terminal",
    input: "Comando",
    placeholder: "digite help",
    suggestions: "Comandos sugeridos",
    welcome: "Digite `help` ou toque num comando abaixo.",
    dirs: [
      { id: "experiencia", dir: "experiencia" },
      { id: "projetos", dir: "projetos" },
      { id: "stack", dir: "stack" },
      { id: "formacao", dir: "formacao" },
      { id: "publicacoes", dir: "publicacoes" },
      { id: "sobre", dir: "sobre" },
      { id: "contato", dir: "contato" },
    ],
    args: { section: "<seção>", project: "<projeto>" },
    help: {
      help: "lista os comandos",
      ls: "mostra as seções do site",
      cd: "vai até a seção na página",
      whoami: "quem eu sou, em três linhas",
      open: "abre o estudo de caso",
      theme: "troca o tema do site",
      email: "copia o meu e-mail",
      cv: "link do currículo em PDF",
      clear: "limpa a tela",
    },
    whoami: [
      "{name}, desenvolvedor fullstack na PontoGO, em Fortaleza.",
      "APIs em Go com cache em Redis e apps em React, Next.js e React Native em produção.",
      "Formado em Psicologia pela UFC. Use `cd sobre` para a história da virada.",
    ],
    msg: {
      notFound: "Comando não encontrado: {name}.",
      didYouMean: "Você quis dizer `{name}`?",
      typeHelp: "Digite `help`.",
      noSection: "Não existe a seção {name}. Use `ls` para ver as que existem.",
      top: "De volta ao topo.",
      projects: "Projetos:",
      opening: "Abrindo o estudo de caso do {name} na página.",
      theme: "Tema {name}.",
      light: "claro",
      dark: "escuro",
      copied: "Copiado.",
      copyFailed: "Não deu para copiar aqui. Selecione o endereço acima.",
      cv: "Currículo em PDF:",
      sudo: "Sem permissão por aqui. Mas dá para me mandar um e-mail: `email`",
    },
  },
};

const en: Content = {
  meta: {
    title: "João Pedro Lira | Fullstack Developer (Go + Next.js)",
    description:
      "Fullstack Developer at PontoGO. Concurrent Go APIs with Redis caching, React/Next.js interfaces, React Native apps, and LLM integrations.",
    ogLocale: "en_US",
  },
  nav: [
    { label: "Experience", href: "#experiencia" },
    { label: "Projects", href: "#projetos" },
    { label: "Stack", href: "#stack" },
    { label: "Education", href: "#formacao" },
    { label: "Contact", href: "#contato" },
  ],
  ui: {
    cv: "Résumé",
    switchLang: "PT",
    switchLangHref: "/",
    toggleTheme: "Toggle theme",
    skip: "Skip to content",
    menu: "Menu",
    backToTop: "Back to top",
  },
  hero: {
    eyebrow: "Fullstack Developer · Go + Next.js",
    title: "I build fast Go backends",
    titleAccent: "and interfaces people understand.",
    lead:
      "I'm a fullstack developer at PontoGO. I work on Go APIs, Redis caching, and React, Next.js and React Native apps that run in production. I have a degree in Psychology, which left me with the habit of understanding the problem before thinking about code.",
    ctaPrimary: "See projects",
    ctaSecondary: "Download résumé",
    facts: [
      { k: "Currently", v: "Fullstack @ PontoGO" },
      { k: "Location", v: "Fortaleza, Brazil" },
      { k: "Languages", v: "PT native, EN advanced" },
    ],
  },
  experience: {
    label: "Experience",
    title: "What I've shipped to production",
    company: "PontoGO",
    companyAbout: "Time tracking and working-hours management platform",
    location: "Fortaleza, Brazil",
    roles: [
      {
        title: "Fullstack Developer",
        period: "May 2025 to present",
        current: true,
        bullets: [
          "Implemented Redis caches and their invalidation logic as part of the platform's caching project.",
          "Parallelized in Go the generation of high-volume reports, previously processed sequentially and causing the page to fail to load. With goroutines, sync.WaitGroup and a semaphore capping concurrency, the page became stable and faster.",
          "Built the timesheet page and the subscription and cancellation pages, and redesigned people management and the back-office admin panel, with state managed through Context and Redux and server-side rendering in Next.js.",
          "Build the logic for complex forms with validation, such as work schedules, tolerances and working-hours rules, plus logs and PDF and Excel reports.",
          "Style the whole app with TailwindCSS (screens, modals and components) and build the mobile apps in React Native with TypeScript.",
          "Used Grafana and Prometheus to track platform metrics.",
          "Own deployments and app releases to production, including monitoring on Vercel and domain setup.",
          "Model and integrate data in Firestore and fix bugs to keep the system stable.",
          "Train and mentor interns and take part in technical interviews.",
        ],
      },
      {
        title: "Software Development Intern",
        period: "Oct 2024 to May 2025",
        bullets: [
          "Shipped Dark Mode across the whole application with consistent visuals between screens.",
          "Built new screens, from UI to logic, and improved existing flows.",
          "Fixed bugs and refined frontend components.",
        ],
      },
    ],
  },
  projects: {
    label: "Projects",
    title: "Four case studies, all live",
    problemLabel: "Problem",
    solutionLabel: "Solution",
    decisionsLabel: "Technical decisions",
    flowLabel: "How a request flows",
    flowHint: "Tap a step to see what it does.",
    galleryLabel: "PsiEncontra screens",
    glossarySee: "See it in action",
    glossaryClose: "Close",
    items: [
      {
        slug: "rastrolab",
        name: "RastroLab",
        kicker: "Product in development, already in use in the field",
        badges: ["In development", "Private code"],
        tagline:
          "An app for construction quality control, starting with the concrete pour log. It began with a request from a field engineer, who uses it on real pours at an urban infrastructure project.",
        problem:
          "When a concrete pour is inspected, every truck produces a record: invoice number, times of leaving the plant, arrival and discharge, slump, temperature, volume and added water. The technician fills this in on site, often with no signal, and later builds the report in the client's template. The starting point was an HTML form that kept everything on the phone itself: no team, no history and no copy off the device.",
        solution:
          "A PWA that works offline and syncs when the signal returns. Each technician signs in with a username and password created by the administrator, sees only the projects they work on and logs the pour sheets on the phone, with real-time alerts (time to arrival, time to finish discharging, concrete temperature) and the PDF report in the official template. Each sheet has an owner, can be handed to another technician and keeps the history of every field changed. The first phase is complete and has been in use in the field since November 2026.",
        decisions: [
          {
            title: "Custom sync, with visible conflicts",
            body: "The app is offline-first: every record has a version number, and whatever is done without a connection goes into an outbox queue and is sent when the signal returns. If someone else changed the same sheet in the meantime, the app shows the conflict to the person editing instead of overwriting it. I evaluated off-the-shelf sync services, but they solve true simultaneous editing, which doesn't exist here: each sheet has one owner at a time.",
            terms: [
              {
                id: "offline",
                text: "offline-first",
                title: "Offline-first",
                def: "Data is written to the device first and only then sent to the server. The app opens and works without internet.",
                example: "Example: a technician logs three trucks in a basement with no signal; when they come back up, the three sheets sync on their own.",
              },
            ],
          },
          {
            title: "A Go API that never sees more than the user does",
            body: "The API runs every request inside a transaction with the identity of the caller, so the database's access rules (RLS) still apply. The API's database role has access to no table at all: a query that forgot to assume the user gets “permission denied” instead of the data of every company.",
            terms: [
              {
                id: "rls",
                text: "RLS",
                title: "RLS",
                def: "Row-level security: rules inside PostgreSQL that decide which rows each user can read or change.",
                example: "Example: a technician on project A asks for the list of sheets and the database returns only project A's, even if the query has no filter.",
              },
            ],
          },
          {
            title: "The phone's database as a distributed schema",
            body: "Each phone upgrades its own database when the app opens, sometimes weeks later and skipping versions. Every sheet that enters the app (from the device, the server or a backup) goes through a single normalizer that fills in missing fields, and unknown fields are preserved, so an old version of the app doesn't erase what a newer version wrote.",
          },
          {
            title: "Creating a user without a transaction across two systems",
            body: "The account lives in Supabase Auth and the profile in PostgreSQL, with no shared transaction. The API creates the account, writes the profile and access rows in a single transaction and, if that part fails, deletes the account it created (compensation). If even the deletion fails, the orphaned account is written to the log for manual removal.",
          },
          {
            title: "Tests in three layers: database, logic and end to end",
            body: "252 pgTAP assertions test the access rules directly in PostgreSQL, the last barrier: they hold for the app, for the API and for anyone calling the database with the public key. 246 unit tests (Vitest) cover the pure rules, the normalizer and the sync queue. More than 50 end-to-end tests with Playwright cover the app, including an acceptance test with two phones: one works offline, both edit the same sheet, the conflict is resolved and the sheet changes owner. An axe audit checks accessibility, and another test checks the 320 px screens.",
          },
        ],
        stack: ["Go", "pgx", "PostgreSQL", "Supabase (Auth and RLS)", "React 19", "TypeScript", "Vite", "Dexie (IndexedDB)", "PWA", "Tailwind 4", "jsPDF", "Playwright", "pgTAP", "Sentry", "Railway", "Vercel"],
        links: [{ label: "View the demo", href: "https://rastrolab-demo.vercel.app", primary: true }],
        linkNote: "Sign in with the username “visitante” and the password “conheca-o-rastrolab”. The data is fictional.",
        galleryLabel: "RastroLab screens",
        images: [
          { src: "/projects/rastrolab-lista.png", srcDark: "/projects/rastrolab-lista-dark.png", label: "Pour list", alt: "Three screens of the RastroLab pour list on a phone: the full list, the “Este mês” (this month) filter on, and the date range picker open, with start and end" },
          { src: "/projects/rastrolab-ficha.png", srcDark: "/projects/rastrolab-ficha-dark.png", label: "Pour sheet", alt: "Three RastroLab pour sheet screens on a phone: the summary of a finished 40 m³ slab, the truck with a 140 mm slump outside the 100 ± 20 mm range, and a column in progress with a truck unloading" },
          { src: "/projects/rastrolab-pdf.png", srcDark: "/projects/rastrolab-pdf-dark.png", label: "PDF report", alt: "First page of the Rastreabilidade do Concreto PDF report, with the table of trucks for the pour" },
        ],
      },
      {
        slug: "psiencontra",
        name: "PsiEncontra",
        kicker: "Psychology + Engineering + AI",
        tagline:
          "A platform that helps Psychology students find which theoretical approaches and fields of practice they relate to most. It's where my two backgrounds come together.",
        problem:
          "Early on, Psychology students run into many approaches (Psychoanalysis, CBT, Gestalt, Phenomenology…) and many fields of practice, with no practical tools to reflect on their own inclinations.",
        solution:
          "There are two questionnaire modes. In the simple one, an AI interprets open-ended answers. The detailed one has about 76 Likert items scored by a deterministic algorithm. The output is a ranking of 8 approaches and 9 fields, radar charts, personalized explanations and a PDF export.",
        decisions: [
          {
            title: "Deterministic scoring in Go",
            body: "The detailed mode uses ipsative normalization, which measures each person's deviation from their own mean. That cancels acquiescence bias and makes results reproducible. The AI only writes the text; it doesn't produce the score.",
            terms: [
              {
                id: "ips",
                text: "ipsative normalization",
                title: "Ipsative normalization",
                def: "Comparing each answer with the person's own average instead of the 1 to 5 scale. The score shows what they prefer more and what they prefer less.",
                example: "Example: a 4 from someone who marks almost everything 5 is a weak preference. A 4 from someone who usually marks 2 is a strong one.",
              },
              {
                id: "aq",
                text: "acquiescence bias",
                title: "Acquiescence bias",
                def: "The tendency to agree with statements almost regardless of what they say.",
                example: "Example: two students prefer Psychoanalysis over CBT by the same margin, but one answers 4 and 2, and the other, who agrees with everything, answers 5 and 3. By raw score, the second seems to like both approaches more.",
              },
            ],
          },
          { title: "AI with automatic fallback", body: "Gemini Flash-Lite is the primary provider. If it fails, the system switches to Groq (Llama 3.3 70B), so users still get an answer." },
          { title: "Scoped rate limiting", body: "Per-IP token bucket: 60 req/min overall, 10 on auth routes and 5 on answer submission, the most expensive route." },
          { title: "Anonymous flow with claim", body: "You can answer without an account. After signing in, you link that session to your account (JWT via cookie or Bearer, Google OAuth, bcrypt)." },
          { title: "Server-generated artifacts", body: "The PDF is generated in Go with gofpdf, and the 1080×1920 Story image with a QR code comes from next/og, for sharing results." },
        ],
        stack: ["Go", "Gin", "GORM", "PostgreSQL", "Next.js 16", "React 19", "Tailwind 4", "Recharts", "Gemini", "Groq", "Docker", "Railway", "Vercel"],
        links: [
          { label: "Live demo", href: "https://psiencontra.vercel.app", primary: true },
          { label: "Code", href: "https://github.com/lirajoaop/psiencontra" },
        ],
        demo: {
          tab: "Scoring",
          badge: "interactive",
          title: "How the score is calculated",
          note: "Reduced simulation: 1 answer per approach. The app uses 5, one of them reverse-coded.",
          rawLegend: "Raw score (mean from 1 to 5)",
          ipsLegend: "Ipsative score (5 to 95)",
          rawShort: "Raw",
          ipsShort: "Ipsative",
          rankFormat: "#{n}",
          numberLocale: "en",
          and: "and",
          dims: [
            { key: "psicanalise", label: "Psychoanalysis", example: 4 },
            { key: "tcc", label: "CBT", example: 2 },
            { key: "humanismo", label: "Humanism", example: 3 },
            { key: "gestalt", label: "Gestalt", example: 1 },
          ],
          styleOn: "Answer everything +1",
          styleOff: "Back to the original style",
          flat: "All equal",
          reset: "Back to the example",
          messages: {
            idle: "Change the answers or press “Answer everything +1” to simulate the same person with a more agreeable answering style.",
            shifted: "Same person, more agreeable style: the raw scores went up, but the ipsative profile and the ranking stayed the same. The score measures relative preference, not how much the person agrees with everything.",
            unshifted: "Original style back. The ipsative profile is still the same.",
            flat: "All answers are equal: there is no relative preference, so every approach scores 50.",
            ceilingOne: "{names} was already at 5 and couldn't go up. The relative preference changed, so the profile changed too: that's the scale's ceiling effect.",
            ceilingMany: "{names} were already at 5 and couldn't go up. The relative preference changed, so the profile changed too: that's the scale's ceiling effect.",
            ips: "The blue bars are the ipsative score: each approach compared with the mean of the person's own answers ({mean} in this example). The one furthest above the mean becomes 95, and the one furthest below becomes 5.",
          },
        },
        images: [
          { src: "/projects/result.png", label: "Results", alt: "PsiEncontra results screen with radar charts for theoretical approaches and fields of practice" },
          { src: "/projects/questionnaire.png", label: "Questionnaire", alt: "Question 15 of 76 in the PsiEncontra detailed mode, with a 1 (strongly disagree) to 5 (strongly agree) scale" },
          { src: "/projects/landing.png", label: "Landing page", alt: "PsiEncontra landing page" },
        ],
      },
      {
        slug: "vota-ai",
        name: "Vota aí",
        kicker: "Real-time multiplayer game with a Go server",
        tagline:
          "A party game for 3 to 12 people: a “who here is most likely to...” card comes up, everyone votes on their own phone, and whoever gets the most votes takes the card. If there is a TV nearby, it becomes the game's big screen.",
        problem:
          "A party game has to start in moments, using only the phones people already have with them, with no app to install and no account to create. The technical side is keeping every device on the same round at the same time, with secret votes and a shared deadline, even when someone's connection drops mid-game.",
        solution:
          "Whoever creates the room gets a four-letter code and a link, and everyone else joins from the browser. The Go server holds the game state, applies the rules and sends every change over WebSocket to the phones and the big screen. There are 120 cards in Portuguese and 120 in English, plus the ones the group writes. There is no sign-up and no database: a room lives only in the server's memory and closes after 10 minutes with nobody connected. The first full game with friends led to fixes in the vote counter, tied rankings and the room settings.",
        decisions: [
          {
            title: "One goroutine per room, no mutex in the game",
            body: "Only the room's goroutine reads and changes the game state. Votes, dropped connections and expired deadlines go into a channel queue and are applied one at a time, in order of arrival. A last-second vote and the end of the timer never change the round at the same time, and the game rules stay as sequential code, free of locks. The only mutex guards the registry of open rooms.",
          },
          {
            title: "Secret votes enforced on the server",
            body: "On every change, the server builds a snapshot for each connection. Players receive their own vote and, for everyone else, only whether they have voted; the reveal carries just the counts. Hiding votes in the interface wouldn't be enough: anyone inspecting the browser's traffic would find them. Here, other people's votes never reach the device.",
            terms: [
              {
                id: "snapshot",
                text: "snapshot",
                title: "Snapshot",
                def: "A complete copy of the state at that instant, not just what changed since the last message.",
                example: "Example: a phone loses signal for two rounds; when it reconnects, a single snapshot brings the game as it stands now.",
              },
            ],
          },
          {
            title: "Reconnecting to the same seat",
            body: "On joining a room, the browser stores a random token. If the connection drops, the client retries at increasing intervals, and the token gives back the same seat with the same cards. Meanwhile, the round doesn't stall: the reveal waits only for connected players.",
          },
          {
            title: "One deadline for every screen",
            body: "The server sets the voting deadline, and every state message also carries the server's time. The client computes the offset from a monotonic browser clock, so a phone with the wrong time shows the same countdown as the big screen.",
          },
          {
            title: "Tests that don't wait for the clock",
            body: "The server's clock is injectable: tests move time forward to end a 30-second vote or close an idle room without actually waiting. In CI, the Go suite runs with the race detector, and Vitest covers the frontend's screens and connection.",
          },
        ],
        stack: ["Go", "WebSocket", "React 19", "TypeScript", "Vite", "Tailwind 4", "Vitest", "Docker", "Railway", "Vercel"],
        links: [
          { label: "Live demo", href: "https://vota-ai-five.vercel.app", primary: true },
          { label: "Code", href: "https://github.com/lirajoaop/vota-ai" },
        ],
        linkNote: "A game starts with at least 3 connected players.",
        galleryLabel: "Vota aí screens",
        images: [
          { src: "/projects/vota-ai-votacao-en.png", label: "Voting", alt: "Voting in Vota aí: the TV shows the card “Who here is most likely to be the last person to leave the party?”, who has voted and 26 seconds left; next to it, the phone shows the player list with a vote for Lucas and the same countdown" },
          { src: "/projects/vota-ai-revelacao-en.png", label: "Reveal", alt: "Reveal in Vota aí: the TV shows that Lucas takes the card with 3 votes, followed by Maya and Daniel with 1 vote each; next to it, the host's phone says to look at the TV and has the Next card and Pause buttons" },
          { src: "/projects/vota-ai-celular-en.png", label: "Phones only", alt: "Three Vota aí phone screens, without a TV: the room with its code and five players, voting with the card and the list of names, and the reveal with the vote counts" },
        ],
      },
      {
        slug: "gopportunities",
        name: "Go Opportunities",
        kicker: "Go REST API + Next.js frontend",
        tagline:
          "A full platform for managing job openings, with a layered Go API and a React 19 and Next.js frontend. It runs in production with frontend, backend and database hosted separately.",
        problem:
          "I wanted a Go API base that was easy to maintain, test and extend, with a real frontend consuming it in production. A sample CRUD didn't cover that.",
        solution:
          "The API uses Gin and GORM in Handler, Service and Repository layers, is documented with Swagger and is packaged with a multi-stage Docker build. The frontend has real-time search, work-type filters, a stats dashboard, form validation, toasts and Dark Mode.",
        decisions: [
          { title: "Layered architecture", body: "HTTP, business rules and data access are kept apart, so I can swap the database or test a rule without touching the rest." },
          { title: "Documented contract", body: "Swagger is generated from the code with swag, so the API docs don't go out of date." },
          { title: "Decoupled deploys", body: "Frontend on Vercel, API on Render and managed PostgreSQL on Neon. Each part scales and ships without depending on the others." },
          { title: "Lean image", body: "The multi-stage Dockerfile compiles the Go binary in one stage and ships a small final image." },
        ],
        flow: [
          { step: "Client", detail: "The Next.js frontend calls the REST API with fetch." },
          { step: "Router", detail: "Gin routes /api/v1/openings and applies the CORS middleware." },
          { step: "Handler", detail: "The HTTP layer takes the request, validates the input and returns JSON." },
          { step: "Service", detail: "Business rules live here, unaware of HTTP or the database." },
          { step: "Repository", detail: "Data access: the GORM queries are kept in this layer." },
          { step: "PostgreSQL", detail: "The managed database on Neon, separate from the API on Render." },
        ],
        stack: ["Go", "Gin", "GORM", "PostgreSQL", "Swagger", "Docker", "Next.js 16", "React 19", "Tailwind 4", "Vercel", "Render", "Neon"],
        links: [
          { label: "Live demo", href: "https://gopportunities-front-end.vercel.app", primary: true },
          { label: "API code", href: "https://github.com/lirajoaop/gopportunities" },
          { label: "Frontend code", href: "https://github.com/lirajoaop/gopportunities-front-end" },
        ],
      },
    ],
  },
  stack: {
    label: "Stack",
    title: "Tools I use every day",
    hint: "Hover or tap a technology to see where I used it.",
    coreLabel: "Core",
    groups: [
      {
        name: "Backend",
        items: [
          {
            name: "Go",
            icon: "go",
            core: true,
            used: [
              { where: "PontoGO", what: "Parallel generation of high-volume reports: goroutines, sync.WaitGroup and a semaphore instead of sequential processing, which caused the page to fail to load." },
              { where: "PsiEncontra", what: "API and the deterministic scoring of the detailed mode, plus the PDF built with gofpdf." },
              { where: "Go Opportunities", what: "REST API in Handler, Service and Repository layers." },
            ],
          },
          {
            name: "Gin",
            icon: "gin",
            used: [
              { where: "PsiEncontra", what: "API routes." },
              { where: "Go Opportunities", what: "API routes and CORS middleware." },
            ],
          },
          {
            name: "GORM",
            used: [
              { where: "PsiEncontra", what: "PostgreSQL access." },
              { where: "Go Opportunities", what: "Queries isolated in the Repository layer." },
            ],
          },
          {
            name: "Swagger",
            icon: "swagger",
            used: [
              { where: "Go Opportunities", what: "Docs generated from the code with swag." },
            ],
          },
        ],
      },
      {
        name: "Frontend",
        items: [
          {
            name: "Next.js",
            icon: "nextdotjs",
            core: true,
            used: [
              { where: "PontoGO", what: "Product screens, with server-side rendering." },
              { where: "PsiEncontra", what: "Next.js 16 frontend and the 1080×1920 Story built with next/og." },
              { where: "Go Opportunities", what: "Frontend with live search, filters and a dashboard." },
              { where: "This portfolio", what: "Next.js 15 with static pages, in PT and EN." },
            ],
          },
          {
            name: "React",
            icon: "react",
            core: true,
            used: [
              { where: "PontoGO", what: "Built the timesheet page and the subscription and cancellation pages. Redesigned people management and the back-office admin panel, among other screens and many modals, with state managed through Context and Redux." },
              { where: "PsiEncontra", what: "Likert-scale questionnaire, results with radar charts and the login that links the result to the account." },
              { where: "Go Opportunities", what: "Job cards, a modal form with validation, toasts and a confirmation before deleting." },
            ],
          },
          {
            name: "React Native",
            icon: "react",
            core: true,
            used: [
              { where: "PontoGO", what: "Mobile apps, from building them to shipping them to production." },
            ],
          },
          {
            name: "TypeScript",
            icon: "typescript",
            core: true,
            used: [
              { where: "PontoGO", what: "Mobile apps in React Native." },
              { where: "This portfolio", what: "All of the site's code." },
            ],
          },
          {
            name: "JavaScript",
            icon: "javascript",
            used: [
              { where: "PontoGO", what: "The app's logic: complex forms with validation, such as work schedules, tolerances and working-hours rules, plus logs and PDF and Excel reports." },
              { where: "PsiEncontra", what: "All of the frontend logic, from login to the questionnaire, the results and sharing." },
              { where: "Go Opportunities", what: "Live search, filters, stats and a form with per-field validation, using only React and Next.js." },
            ],
          },
          {
            name: "Redux",
            icon: "redux",
            used: [
              { where: "PontoGO", what: "Global state store and slices, including on server-rendered pages." },
            ],
          },
          {
            name: "TailwindCSS",
            icon: "tailwindcss",
            used: [
              { where: "PontoGO", what: "All of the app's styling: screens, modals and components, including Dark Mode." },
              { where: "PsiEncontra", what: "Tailwind 4 with design tokens and light and dark themes across the whole interface, from the questionnaire to the results." },
              { where: "Go Opportunities", what: "Tailwind 4 with its own theme and Dark Mode." },
              { where: "This portfolio", what: "A custom visual system in Tailwind 4: color tokens for light and dark themes, a type scale and a mobile-first layout." },
            ],
          },
          {
            name: "Recharts",
            used: [
              { where: "PsiEncontra", what: "Radar charts for approaches and fields of practice." },
            ],
          },
        ],
      },
      {
        name: "Data",
        items: [
          {
            name: "PostgreSQL",
            icon: "postgresql",
            core: true,
            used: [
              { where: "PsiEncontra", what: "Main database, with GORM." },
              { where: "Go Opportunities", what: "Managed database on Neon, separate from the API." },
            ],
          },
          {
            name: "Redis",
            icon: "redis",
            core: true,
            used: [
              { where: "PontoGO", what: "Caches and their invalidation logic, in the platform's caching project." },
            ],
          },
          {
            name: "Firestore",
            icon: "firebase",
            used: [
              { where: "PontoGO", what: "Modeling and integrating the product's data." },
            ],
          },
        ],
      },
      {
        name: "Infra & Observability",
        items: [
          {
            name: "Docker",
            icon: "docker",
            used: [
              { where: "PsiEncontra", what: "API and database running with Docker Compose." },
              { where: "Go Opportunities", what: "Multi-stage Dockerfile that ships a small final image." },
            ],
          },
          {
            name: "Grafana",
            icon: "grafana",
            used: [
              { where: "PontoGO", what: "Dashboards with the platform's metrics." },
            ],
          },
          {
            name: "Prometheus",
            icon: "prometheus",
            used: [
              { where: "PontoGO", what: "Collecting the platform's metrics." },
            ],
          },
          {
            name: "Vercel",
            icon: "vercel",
            used: [
              { where: "PontoGO", what: "Monitoring deploys, setting up domains and metrics." },
              { where: "PsiEncontra", what: "Frontend and server functions: the Story image generated on demand and a preview of each result when its link is shared." },
              { where: "Go Opportunities", what: "Frontend deployed on its own, with the API on Render and the database on Neon." },
              { where: "This portfolio", what: "A preview deployed for every PR before merging, and Analytics that splits visits by source." },
            ],
          },
          {
            name: "Render",
            icon: "render",
            used: [
              { where: "Go Opportunities", what: "API." },
            ],
          },
          {
            name: "Railway",
            icon: "railway",
            used: [
              { where: "PsiEncontra", what: "API." },
            ],
          },
          {
            name: "Neon",
            used: [
              { where: "Go Opportunities", what: "Managed PostgreSQL." },
            ],
          },
        ],
      },
      {
        name: "AI",
        items: [
          {
            name: "Gemini",
            icon: "googlegemini",
            used: [
              { where: "PsiEncontra", what: "Main provider: reads the open answers and writes the result explanations." },
            ],
          },
          {
            name: "Groq / Llama",
            icon: "meta",
            used: [
              { where: "PsiEncontra", what: "Automatic fallback to Llama 3.3 70B when Gemini fails." },
            ],
          },
        ],
      },
    ],
  },
  learning: {
    label: "Education",
    title: "Still learning",
    degreesLabel: "Degrees",
    coursesLabel: "Courses and certifications",
    featured: {
      badge: "Completed in 2026",
      name: "Software Engineering with AI",
      org: "Geração Tech 4.0, FullCycle, 96h, Top 50, Bronze Medal",
      body: "A software engineering program that applies AI across the whole development cycle, from environment setup to system design.",
      modules: [
        { n: "01", title: "Software engineering & applied AI", body: "Docker environments, a review of OOP, SOLID and Clean Architecture, and AI for refactoring, code review and code generation." },
        { n: "02", title: "Software quality & testing with AI", body: "The test pyramid, automated tests generated and analyzed with AI, and CI/CD pipelines with continuous inspection." },
        { n: "03", title: "AI workflows, APIs & LLMs", body: "Consuming AI APIs, building assistants, automating with n8n, and an AI-powered microservice." },
        { n: "04", title: "System design & scalable architecture", body: "How to design systems that grow, with AI in the architecture process." },
      ],
    },
    items: [
      { title: "Systems Analysis and Development (associate degree)", org: "UNIGRANDE", period: "2025 to 2027", note: "In progress", kind: "degree" },
      { title: "B.Sc. in Psychology", org: "Federal University of Ceará (UFC)", period: "2020 to 2025", kind: "degree" },
      { title: "Geração Tech 3.0: AI & Soft Skills for Developers", org: "Top 50, Silver Medal", period: "Certification", kind: "course" },
      { title: "Geração Tech 2.0", org: "Certification", period: "Certification", kind: "course" },
      { title: "Introduction to Go", org: "Certification", period: "Certification", kind: "course" },
    ],
  },
  publications: {
    label: "Writing",
    title: "What I post on LinkedIn",
    readLabel: "Read on LinkedIn",
    items: [
      {
        title: "What I took from DevFest Fortaleza 2026",
        date: "Nov 2026",
        summary:
          "Notes from the GDG Fortaleza talks: the developer's role when AI writes the code, moving from owning one piece to planning, splitting and reviewing the work; business rules in their own layer; and agents with Google ADK.",
        href: "https://www.linkedin.com/posts/jo%C3%A3o-pedro-lira_devfest-devfestfortaleza-gdgfortaleza-ugcPost-7528981043538845696-fE72/",
      },
      {
        title: "Where Psychology and code meet: PsiEncontra",
        date: "Apr 2026",
        summary:
          "Why I built PsiEncontra: the anxiety of choosing a theoretical approach during my Psychology degree, what I saw as a facilitator in Na Lida da Vida, and how Go, Next.js and AI became the answer, as my Geração Tech 3.0 final project.",
        href: "https://www.linkedin.com/posts/jo%C3%A3o-pedro-lira_fullstack-golang-nextjs-ugcPost-7450735615211425792-AnTI/",
      },
    ],
  },
  about: {
    label: "About",
    title: "From Psychology to engineering",
    paragraphs: [
      "I studied Psychology at the Federal University of Ceará, focusing on work psychology. I was part of NUTRA, the university's work psychology group, and interned in recruitment and selection at SINE/IDT, the public employment service in Ceará.",
      "The turn came in Na Lida da Vida, a UFC outreach project about finding meaning in work and preparing for the job market. While helping students think about their own paths, I asked myself the same question and realized I wanted to build software. I changed course and stayed.",
      "Outside of code, music keeps me going: I play acoustic guitar, I used to be a bassist, and Oasis's The Masterplan is the song I play the most. I'm also a football fan and, when there's time, I play League of Legends with friends.",
    ],
    principlesTitle: "How I work",
    principles: [
      {
        title: "Context before code",
        body: "Before any change, I gather the problem's context: frequency, reproducibility, impact and urgency. When the solution goes beyond my scope, I escalate with a diagnosis of what was investigated, tested and expected.",
      },
      {
        title: "Smallest change, controlled impact",
        body: "I favor the smallest change that solves the problem, reducing the risk of side effects in other flows. A delivery is only done after it is validated in production, with logs and metrics monitored.",
      },
      {
        title: "Review as dialogue",
        body: "In reviews, I check for consistent patterns, indentation and clear naming of variables and functions. I run the review as a dialogue: I make sure the solution makes sense to whoever wrote it and stay open to changing my mind.",
      },
    ],
  },
  contact: {
    label: "Contact",
    title: "Let's talk",
    body: "I enjoy talking about Go, backend and well-built products. If you'd like to swap ideas, reach out.",
    email: "Send an email",
  },
  terminal: {
    button: "Terminal",
    close: "Close terminal",
    input: "Command",
    placeholder: "type help",
    suggestions: "Suggested commands",
    welcome: "Type `help` or tap a command below.",
    dirs: [
      { id: "experiencia", dir: "experience" },
      { id: "projetos", dir: "projects" },
      { id: "stack", dir: "stack" },
      { id: "formacao", dir: "education" },
      { id: "publicacoes", dir: "publications" },
      { id: "sobre", dir: "about" },
      { id: "contato", dir: "contact" },
    ],
    args: { section: "<section>", project: "<project>" },
    help: {
      help: "lists the commands",
      ls: "shows the site's sections",
      cd: "jumps to the section on the page",
      whoami: "who I am, in three lines",
      open: "opens the case study",
      theme: "switches the site's theme",
      email: "copies my email",
      cv: "link to my résumé (PDF)",
      clear: "clears the screen",
    },
    whoami: [
      "{name}, fullstack developer at PontoGO, in Fortaleza, Brazil.",
      "Go APIs with Redis caching, and React, Next.js and React Native apps in production.",
      "Psychology degree from UFC. Try `cd about` for how I switched careers.",
    ],
    msg: {
      notFound: "Command not found: {name}.",
      didYouMean: "Did you mean `{name}`?",
      typeHelp: "Type `help`.",
      noSection: "There's no section called {name}. Use `ls` to see the ones that exist.",
      top: "Back to the top.",
      projects: "Projects:",
      opening: "Opening the {name} case study on the page.",
      theme: "{name} theme.",
      light: "Light",
      dark: "Dark",
      copied: "Copied.",
      copyFailed: "Couldn't copy here. Select the address above.",
      cv: "Résumé (PDF):",
      sudo: "No permission here. But you can send me an email: `email`",
    },
  },
};

export const content: Record<Locale, Content> = { pt, en };
