// Fonte única dos dados do negócio. Nenhum componente deve repetir estes valores.
// Origem: briefing respondido pelo cliente em 27/10/2026 (material-cliente/referencias/briefing-consolidado-institucional.md).
export const site = {
  name: "João Garcia",
  brand: "João Garcia · Advogado",
  // razão social da ficha (decisão de 18/11/2026): só no rodapé e no schema. TODO: CNPJ e registro da sociedade na OAB/SC.
  legalName: "João Garcia Sociedade Individual de Advocacia",
  tagline: "Advogado empresarial em Itajaí",
  description:
    "Assessoria jurídica preventiva, contratos, cobranças e defesa em processos para micro, pequenas e médias empresas de Itajaí e região. OAB/SC 71.983.",
  // Domínio: NEXT_PUBLIC_SITE_URL (na Cloudflare, cadastrar como variável de build). Sem ela, o endereço atual na Vercel.
  // TODO: confirmar o domínio definitivo.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://joaogarciaadv.vercel.app",
  locale: "pt-BR",
  updated: "2026-12-01", // data da última revisão do conteúdo (rodapé e sitemap)

  phone: "(47) 99719-9120",
  phoneE164: "+5547997199120",
  whatsapp: "5547997199120",
  whatsappMessage: "Olá, João. Vim pelo site e quero conversar sobre uma questão da minha empresa.",
  email: "joberguilherme1@gmail.com",

  address: {
    street: "R. José Pereira Liberato, 1050, sala 5",
    district: "São João",
    city: "Itajaí",
    state: "SC",
    postalCode: "88304-401",
    country: "BR",
  },
  geo: { lat: -26.9008214, lng: -48.6826435 },
  // Briefing: "Itajaí/SC e região", com atendimento remoto para outras localidades.
  areaServed: ["Itajaí", "Santa Catarina"],
  // Horário do Perfil da Empresa no Google (print do Leite, 28/11/2026): segunda a sábado, 07h às 22h; domingo fechado.
  hours: {
    label: "Segunda a sábado, das 7h às 22h",
    schemaDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "07:00",
    closes: "22:00",
  },

  registry: { body: "OAB/SC", number: "71.983" },
  education: {
    graduation: "Direito pela Universidade do Vale do Itajaí (Univali)",
    // TODO: atualizar quando o cliente confirmar a conclusão.
    postgraduation: "pós-graduando em Direito do Trabalho e Direito Previdenciário pela PUC Minas",
  },

  // Crédito do estúdio no rodapé.

  social: {
    instagram: "https://www.instagram.com/joao.garcia.adv/",
    instagramHandle: "@joao.garcia.adv",
    google: "https://www.google.com/maps?cid=4455799305360882334",
  },
} as const;

export const whatsappUrl = (message: string = site.whatsappMessage) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.address.street}, ${site.address.district}, ${site.address.city} - ${site.address.state}`,
)}`;
