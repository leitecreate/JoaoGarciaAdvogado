// Todas as fotos do site em um lugar só. Origem: PNGs do cliente em material-cliente/recebido/imagens.
// Para trocar, ajuste só esta lista. Não recomprimir antes: quem comprime é o next/image.
export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export const photos = {
  // Foto real de estúdio (fundo escuro), só com o fundo removido no Higgsfield (Seedream 5.5, 28/11/2026), rosto sem retoque.
  // Origem: material-cliente/fotos-publicaveis/joao-garcia-hero-site-real.png. TODO: aprovação do João antes de publicar.
  hero: { src: "/images/joao-garcia-hero-real.png", width: 1581, height: 2159, alt: "João Garcia de terno azul-marinho, camisa branca e gravata vinho escura, sentado com as mãos cruzadas, sorrindo" },
  // recorte de joao-garcia-atendimento.png sem a pessoa de costas, que podia ser gerada (01/12/2026; regra "sem pessoa gerada")
  mesa: { src: "/images/joao-garcia-mesa.png", width: 980, height: 1024, alt: "João Garcia à mesa do escritório" },
  // Fotos enviadas pelo Leite em 28/11/2026 (material-cliente/recebido/imagens), em JPEG como vieram.
  sobre: { src: "/images/joao-garcia-poltrona.jpg", width: 1288, height: 1600, alt: "João Garcia de terno cinza e gravata azul, sentado numa poltrona de couro no escritório" },
  escritorio: { src: "/images/escritorio.jpg", width: 1358, height: 1600, alt: "Sala do escritório de João Garcia em Itajaí, com mesa de reunião e divisória de vidro" },
  leitura: { src: "/images/joao-garcia-leitura.png", width: 1536, height: 1024, alt: "João Garcia lendo um livro na poltrona do escritório" },
} satisfies Record<string, Photo>;
