// Textos do site. Origem: briefing do cliente (27/10/2026) e textos do site anterior.
// Voz (28/11/2026): institucional. Primeira pessoa, frases completas e sóbrias, sem frase de efeito, sem pergunta
// retórica, sem "não X, mas Y" e sem fecho de impacto. Cada serviço diz o que é feito e como, sem prometer resultado.
// FAQ responde primeiro com "Sim." ou "Não.". Provimento 205/2021: sem promessa de resultado, sem preço.
// Itens marcados com TODO precisam de confirmação do João antes de publicar.

export const hero = {
  // Diz o que é e onde. TODO: o João aprovar.
  title: ["Advocacia empresarial", "em Itajaí"],
  supporting:
    "Assessoria preventiva, contratos, cobranças e defesa em processos para micro, pequenas e médias empresas. O atendimento é conduzido por mim, do primeiro contato ao encerramento do caso.",
  action: "Falar com o advogado",
  location: "Presencial em Itajaí (SC) e a distância para outras cidades.",
};

export const intro = {
  // Ideia da mensagem escrita pelo próprio cliente no briefing ("meu compromisso é encontrar soluções").
  title: "Meu compromisso é encontrar soluções",
  body: "Atuo na defesa de direitos, na proteção do patrimônio e na segurança jurídica de empresas. Cada caso recebe orientação e estratégia próprias e, quando o assunto exige, o apoio de uma rede de profissionais de confiança.",
};

// Os sete serviços, na ordem pedida no briefing. O hook é a situação que leva o empresário a procurar o João
// (resposta 11 do briefing), dita como assunto e não como pergunta. O detail diz o que é feito, em primeira pessoa,
// sem prometer resultado. Os painéis ficam empilhados na mesma célula: manter cada detail em duas frases.
// TODO: o João aprovar a descrição de cada serviço.
export const services = {
  title: "Áreas de atuação",
  intro: "Selecione a situação da sua empresa para ver como atuo em cada caso.",
  listLabel: "Situações",
  panelLabel: "Como atuo",
  topicsLabel: "Abrange",
  featured: {
    name: "Assessoria Jurídica Preventiva e Consultoria Mensal",
    hook: "Assessoria jurídica mensal",
    detail:
      "Acompanhamento jurídico contínuo, com reuniões periódicas e consulta sempre que uma decisão da empresa envolver risco. O objetivo é identificar e tratar os problemas antes que se tornem prejuízo ou processo.",
    topic: "assessoria jurídica mensal",
    topics: ["Consultorias periódicas", "Auditorias jurídicas internas", "Análise de riscos", "Orientação sobre obrigações legais", "Revisão de procedimentos"],
  },
  items: [
    {
      name: "Defesa em Processos Judiciais e Administrativos",
      hook: "Reclamação trabalhista ou ação judicial",
      detail:
        "Defesa da empresa em reclamações trabalhistas, ações cíveis e processos administrativos, da citação ao encerramento. Em cada etapa, avalio com você se um acordo é mais adequado do que seguir com o processo.",
      topic: "um processo contra a minha empresa",
      topics: ["Reclamações trabalhistas", "Ações de cobrança e execuções", "Disputas contratuais"],
    },
    {
      name: "Renegociação de Dívidas e Reestruturação de Passivos",
      hook: "Conta bloqueada ou dívidas acumuladas",
      detail:
        "Análise dos débitos da empresa, atuação em bloqueios de conta e negociação com os credores. O trabalho busca uma solução que preserve o caixa e permita à empresa continuar operando.",
      topic: "dívidas ou um bloqueio na conta da empresa",
      topics: ["Bloqueios de contas", "Acordos com credores", "Parcelamentos"],
    },
    {
      name: "Cobranças, Execuções e Recuperação de Créditos",
      hook: "Clientes inadimplentes",
      detail:
        "Cobrança dos valores devidos à empresa, começando pela notificação e pela negociação. Quando não há acordo, a cobrança segue pela via judicial, por ação ou execução.",
      topic: "um cliente que não paga",
      topics: ["Cobrança extrajudicial", "Negociação e acordos", "Ações e execuções"],
    },
    {
      name: "Elaboração, Revisão e Gestão de Contratos",
      hook: "Elaboração e revisão de contratos",
      detail:
        "Contratos redigidos ou revisados de acordo com a operação da empresa, com obrigações, prazos e responsabilidades definidos com clareza. Também acompanho os contratos em vigor.",
      topic: "um contrato",
      topics: ["Comerciais e de serviços", "Fornecedores e colaboradores", "Parcerias"],
    },
    {
      name: "Proteção Patrimonial e Gestão de Riscos Empresariais",
      hook: "Patrimônio da empresa e dos sócios",
      detail:
        "Análise da estrutura jurídica da empresa e da separação entre o patrimônio do negócio e o dos sócios. A partir dela, oriento medidas lícitas de proteção e de prevenção de conflitos.",
      topic: "a proteção do patrimônio da empresa e dos sócios",
      topics: ["Estrutura jurídica da empresa", "Patrimônio dos sócios", "Prevenção de conflitos"],
    },
    {
      name: "Regularização e Negociação de Débitos Tributários",
      hook: "Débitos com a Receita ou a PGFN",
      detail:
        "Análise dos débitos com a Receita Federal e a PGFN e das possibilidades de transação e parcelamento. Conduzo a negociação das condições de regularização, conforme os requisitos de cada programa.",
      topic: "débitos tributários",
      topics: ["Regularização de passivos", "Transação tributária", "Reforma Tributária, como apoio"],
    },
  ] as { name: string; hook: string; detail: string; topic: string; topics: string[] }[],
};

export const reviewsSection = {
  title: "Avaliações de clientes",
  intro: "Avaliações publicadas no perfil do escritório no Google.",
  action: "Falar com o advogado",
};

export const care = {
  title: "Como trabalho",
  // TODO: o João confirmar a redação destes cinco pontos (tirados do briefing).
  items: [
    { name: "Atendimento pessoal", text: "Mensagens e reuniões são conduzidas por mim, em todas as áreas, sem intermediários." },
    { name: "Linguagem clara", text: "Cada alternativa é explicada em termos simples, com os riscos envolvidos, para que você decida com segurança." },
    { name: "Atuação preventiva", text: "Contratos, rotinas e riscos são tratados antes de se tornarem litígio." },
    { name: "Proximidade com o negócio", text: "O acompanhamento é contínuo, e não apenas quando surge um problema." },
    { name: "Rede de parceiros", text: "Quando o caso exige outra especialidade, indico um profissional de confiança, com a sua concordância." },
  ],
};

export const process = {
  title: "Como funciona o atendimento",
  intro: "O atendimento começa pelo que é urgente. Resolvida a urgência, a empresa passa a ser acompanhada como um todo.",
  steps: [
    { name: "Primeiro contato", text: "Você descreve a situação pelo WhatsApp, em poucas linhas. A resposta é dada por mim." },
    { name: "Análise inicial", text: "Verifico prazos, valores e riscos imediatos e indico os documentos necessários. Não é preciso chegar com tudo organizado." },
    { name: "Estratégia", text: "Apresento as alternativas possíveis, como defesa, acordo ou negociação, com os riscos de cada uma, para a sua decisão." },
    { name: "Acompanhamento", text: "Conduzo o caso e informo o andamento de cada etapa. Ao final, avalio a empresa para evitar que o problema se repita." },
  ],
};

export const about = {
  title: "João Garcia",
  paragraphs: [
    "Sou advogado empresarial em Itajaí, formado em Direito pela Univali e pós-graduando em Direito do Trabalho e Direito Previdenciário pela PUC Minas.",
    "Entendo que o trabalho jurídico mais útil a uma empresa é o realizado antes do problema. Por isso atuo junto às decisões do negócio: contratos, cobranças, dívidas e relações de trabalho.",
    "O atendimento é conduzido por mim do início ao fim. Quando o caso exige outra especialidade, faço o primeiro atendimento e, com a sua concordância, indico um profissional de confiança.",
  ],
  // TODO: atualizar a pós-graduação quando o João confirmar a conclusão.
  credentials: ["Direito pela Univali", "Pós em Direito do Trabalho e Previdenciário pela PUC Minas, em conclusão", "OAB/SC 71.983"],
};

export const network = {
  title: "Outras áreas do Direito",
  intro:
    "Para questões fora da área empresarial, faço o primeiro atendimento e, quando necessário, indico um advogado parceiro, sempre com a sua concordância.",
  // Texto de cada área abre no clique (<details>): fica no HTML para o Google mesmo fechado.
  // TODO: o João revisar o texto de cada área.
  areas: [
    {
      name: "Direito do Trabalho",
      text: "Demissão, verbas rescisórias, horas extras, assédio e acordos trabalhistas. Oriento trabalhadores e empregadores de Itajaí e região sobre direitos, prazos e alternativas para cada caso.",
    },
    {
      name: "Direito Previdenciário",
      text: "Aposentadoria, auxílio por incapacidade, auxílio-acidente, pensão por morte e benefícios negados pelo INSS. Analiso a situação e explico o que pode ser requerido e de que forma.",
    },
    {
      name: "Civil e Contratual",
      text: "Contratos de compra e venda, locação e prestação de serviço, cobranças, indenizações e conflitos entre particulares. Reviso documentos antes da assinatura e oriento quando um acordo é descumprido.",
    },
    {
      name: "Família e Sucessões",
      text: "Divórcio, pensão alimentícia, guarda, união estável, inventário e testamento. Atendimento inicial para compreender o caso e orientar os próximos passos, com discrição.",
    },
    {
      name: "Direito Bancário",
      text: "Juros abusivos, revisão de financiamentos e empréstimos, cobranças indevidas, negativação e renegociação de dívidas bancárias. Analiso o contrato e apresento as alternativas.",
    },
    {
      name: "Direito do Consumidor",
      text: "Produtos com defeito, serviços não prestados, cobranças indevidas, compras online, planos de saúde e companhias aéreas. Oriento sobre os direitos do consumidor e as medidas cabíveis.",
    },
    {
      name: "Direito Tributário",
      text: "Dívidas com a Receita, parcelamentos, autuações fiscais e planejamento tributário para pessoas e empresas. Avalio a situação e oriento sobre regularização e planejamento.",
    },
    {
      name: "Direito Criminal, por parceiros",
      text: "Inquéritos, defesa em processos criminais e acompanhamento em delegacia. Faço o primeiro contato e, com a sua concordância, encaminho o caso a um advogado criminalista parceiro.",
    },
  ],
  action: "Falar sobre outra área",
  topic: "outra área do Direito",
};

export const office = {
  title: "Atendimento presencial e a distância",
  // TODO: o João detalhar as modalidades de atendimento presencial.
  paragraphs: [
    "O escritório fica no bairro São João, em Itajaí, e atende presencialmente empresas da cidade e da região.",
    "Empresas de outras cidades são atendidas a distância, com o mesmo contato direto.",
  ],
  pin: "Itajaí, Santa Catarina",
};

export const faqSection = {
  title: "Perguntas frequentes",
};

// Cada resposta começa pela resposta curta ("Sim." ou "Não.") e só depois explica.
// TODO: o João aprovar as duas perguntas novas (documentos e revisão de contrato), tiradas do fluxo do briefing.
export const faqs = [
  {
    question: "Preciso ter um processo para procurar assessoria?",
    answer:
      "Não. A assessoria preventiva cuida dos contratos, da rotina e das decisões da empresa antes que surja um conflito, para identificar riscos enquanto ainda podem ser evitados.",
  },
  {
    question: "Posso procurar você por uma demanda específica?",
    answer:
      "Sim. Muitas empresas chegam com uma questão urgente. Atendo a demanda pontual e, se for do seu interesse, ela pode se tornar um acompanhamento contínuo.",
  },
  {
    question: "Preciso chegar com os documentos organizados?",
    answer: "Não. No primeiro contato, entendo a situação. Em seguida, indico os documentos necessários para a análise.",
  },
  {
    question: "Vale revisar um contrato antes de assinar?",
    answer: "Sim. A revisão antes da assinatura permite ajustar cláusulas que poderiam gerar conflito no futuro.",
  },
  {
    question: "Quais empresas você atende?",
    answer:
      "Micro, pequenas e médias empresas que precisam de orientação em decisões, contratos, relações de trabalho, cobranças, dívidas e outras questões jurídicas do negócio.",
  },
  {
    question: "Você atende empresas de outras cidades?",
    answer: "Sim. Atendo presencialmente em Itajaí e região e, a distância, empresas de outras cidades, com o mesmo contato direto.",
  },
  {
    question: "Você atende outras áreas do Direito?",
    answer:
      "Sim. Faço o primeiro atendimento e, quando a demanda exige outra especialidade, indico um profissional parceiro de confiança, com a sua concordância.",
  },
  {
    question: "Como começo o atendimento?",
    answer:
      "Envie uma mensagem pelo WhatsApp com um breve relato do que aconteceu. A partir dessa conversa, indico os documentos necessários e definimos os próximos passos.",
  },
];

// Chamada final antes do rodapé. O rodapé não repete a chamada.
export const contact = {
  title: "Entre em contato",
  text: "Descreva brevemente a situação da sua empresa. O primeiro contato é pelo WhatsApp, e a resposta é dada por mim.",
  action: "Falar com o advogado",
};

export const subjectMessage = (topic: string) =>
  `Olá, João. Vim pelo site e quero conversar sobre ${topic}.`;

// Bloco recolhido no rodapé. Fica no HTML e o Google lê, sem pesar no visual. Só serviços reais do briefing.
// Não trocar por texto invisível (display:none ou cor do fundo): o Google trata como spam e pode penalizar o site.
// TODO: confirmar com o João se devem entrar cidades da região pelo nome.
export const seoFooter = {
  summary: "Áreas e região de atendimento",
  text: "João Garcia é advogado empresarial em Itajaí, Santa Catarina, com escritório no bairro São João. Atende micro, pequenas e médias empresas de Itajaí e região e, a distância, empresas de outras cidades.",
  terms: [
    "Advogado empresarial em Itajaí",
    "Advogado para empresas em Itajaí",
    "Assessoria jurídica empresarial em Itajaí",
    "Consultoria jurídica mensal para empresas",
    "Defesa de empresas em reclamação trabalhista",
    "Advogado trabalhista para empresas",
    "Bloqueio de conta bancária da empresa",
    "Cobrança de clientes inadimplentes",
    "Recuperação de créditos e execuções",
    "Renegociação de dívidas de empresas",
    "Proteção patrimonial de empresas e sócios",
    "Elaboração e revisão de contratos empresariais",
    "Regularização de débitos tributários",
    "Transação tributária com a PGFN",
  ],
};
