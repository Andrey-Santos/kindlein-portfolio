export type Product = {
  id: string;
  name: string;
  /** Pra quem é, em uma frase curta (vira o rótulo do card). */
  forWho: string;
  headline: string;
  points: string[];
  /** Preço real, como está na página de planos do próprio app. */
  price: string;
  image: { src: string; alt: string; width: number; height: number };
  /** Arte de apresentação que já traz os aparelhos: aparece sem a moldura de dispositivo. */
  art?: boolean;
  /** Domínio mostrado na moldura de navegador (só em telas reais do app). */
  browser?: string;
  /** Cena cinematográfica da faixa de abertura da seção (public/cenas). */
  scene: string;
  card: string;
  /** Cor da marca do app, só no selo do card. */
  brand: string;
  /** Site público do app, pra ver funcionando sem criar conta. */
  siteUrl: string;
  /** Página com mais telas do app neste portfólio, quando existe. */
  casePath?: string;
  /** Cadastro/teste no próprio app. */
  trialUrl: string;
  trialLabel: string;
  /** Mensagem pronta do WhatsApp pra contratar. */
  whatsappMessage: string;
};

export const products: Product[] = [
  {
    id: "booking",
    scene: "/cenas/booking-cena.webp",
    card: "/cenas/cartao-booking.webp",
    name: "Kindlein Booking",
    forWho: "Salões, barbearias, estúdios e profissionais de serviço",
    headline: "Agenda online que preenche a vaga de quem cancelou.",
    points: [
      "Sua cliente agenda sozinha por um link ou QR code, sem depender de resposta.",
      "Você marca, consulta e remarca pelo WhatsApp, por texto ou áudio.",
      "Cancelou? A próxima da lista de espera recebe a vaga no WhatsApp.",
      "Lembrete e confirmação automáticos, e aviso de retorno por serviço.",
    ],
    price: "A partir de R$ 39,99/mês · 14 dias grátis",
    image: {
      src: "/tools/booking-arte.webp",
      alt: "Kindlein Booking no celular e no notebook, com a agenda da equipe e os horários de cada profissional",
      width: 1672,
      height: 941,
    },
    art: true,
    brand: "#7c3aed",
    siteUrl: "https://booking.kindlein.business/",
    trialUrl: "https://booking.kindlein.business/cadastro",
    trialLabel: "Testar 14 dias grátis",
    whatsappMessage: "Olá! Quero contratar o Kindlein Booking (agenda online).",
  },
  {
    id: "tickets",
    scene: "/cenas/tickets-cena.webp",
    card: "/cenas/cartao-tickets.webp",
    name: "Kindlein Tickets",
    forWho: "Produtores de baladas, festas, shows e eventos",
    headline: "Venda ingressos online e controle a entrada pelo celular.",
    points: [
      "Ingressos em lotes, com Pix e cartão, e página própria do evento.",
      "Acompanhe vendas e receita em tempo real, num painel só.",
      "Portaria por QR code: leia o ingresso no celular, sem lista de papel.",
      "10% de taxa por ingresso (mínimo R$ 3,99). Evento gratuito não paga taxa.",
    ],
    price: "Sem mensalidade · 10% por ingresso pago",
    image: {
      src: "/tools/tickets-arte.webp",
      alt: "Kindlein Tickets no celular, com a lista de eventos, e no tablet, com o painel de vendas e os lotes de ingressos",
      width: 1672,
      height: 941,
    },
    art: true,
    brand: "#10b981",
    siteUrl: "https://tickets.kindlein.business/",
    trialUrl: "https://tickets.kindlein.business/para-produtores",
    trialLabel: "Criar meu evento",
    whatsappMessage: "Olá! Quero vender os ingressos do meu evento no Kindlein Tickets.",
  },
  {
    id: "stock",
    scene: "/cenas/stock-cena.webp",
    card: "/cenas/cartao-stock.webp",
    name: "Kindlein Stock",
    forWho: "Lojas e revendas com muitos produtos e variações",
    headline: "Estoque e caixa simples, com o site conectado ao mesmo estoque.",
    points: [
      "Venda de balcão em poucos cliques, com sabor, cor e tamanho por produto.",
      "Seu site vende e o estoque baixa sozinho, sem planilha de sincronização.",
      "Compras, contas a pagar e receber e fechamento de caixa no mesmo lugar.",
      "Resultado do mês (DRE) pronto, pra saber o lucro de verdade.",
    ],
    price: "A partir de R$ 79,90/mês no plano anual · 30 dias grátis",
    image: {
      src: "/tools/stock-arte.webp",
      alt: "Kindlein Stock no celular, na tela de venda de balcão, e no tablet, com o painel de estoque e as vendas da semana",
      width: 1672,
      height: 941,
    },
    art: true,
    brand: "#4f46e5",
    siteUrl: "https://stock.kindlein.business/",
    casePath: "/projetos/kindlein-stock",
    trialUrl: "https://stock.kindlein.business/sign-up",
    trialLabel: "Testar 30 dias grátis",
    whatsappMessage: "Olá! Quero contratar o Kindlein Stock (estoque e caixa).",
  },
];
