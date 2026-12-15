// ============================================================
//  TODOS OS DADOS DO NEGÓCIO FICAM AQUI. Edite à vontade.
//  Campos com "TODO" ainda precisam ser preenchidos: enquanto
//  estiverem assim, o site esconde ou usa um texto neutro.
// ============================================================

export const isTodo = (v?: string) => !v || v.trim() === "" || v.startsWith("TODO");

export type Servico = {
  nome: string;
  /** Valor de mão de obra em reais. Use null para "valor sob orçamento". */
  preco: number | null;
};

export const site = {
  nome: "GodFix Assistência Técnica",
  cidade: "Tuntum",
  estado: "MA",
  descricao:
    "Assistência técnica em Tuntum para celulares (Android e iPhone), computadores e notebooks. Orçamento rápido pelo WhatsApp e garantia no serviço.",

  // Endereço do site depois de publicado (ex.: "https://godfix.pages.dev"). Usado no SEO.
  url: "TODO: endereço do site",

  // WhatsApp: só números, com 55 + DDD. Exemplo: 5599912345678
  whatsapp: "559991957453",
  // Como o telefone aparece escrito na página. Exemplo: (99) 91234-5678
  telefoneExibicao: "TODO: (99) 99999-9999",

  endereco: "TODO: rua, número e bairro",
  // Link do Google Maps (botão "Compartilhar" > "Copiar link"). Se vazio, o site usa uma busca no Maps.
  mapaUrl: "TODO: link do Google Maps",

  horarios: [
    { dias: "Segunda a sexta", horas: "14h às 18h30" },
    { dias: "Sábado", horas: "TODO: horário de sábado" },
  ],

  // Prazo de garantia em dias (ajuste conforme sua política).
  garantiaDias: 90,

  redes: {
    instagram: "https://instagram.com/godfixx",
    facebook: "",
  },

  servicos: [
    {
      titulo: "Celular",
      itens: [
        { nome: "Troca de bateria", preco: 30 },
        { nome: "Conector de carga V8", preco: 50 },
        { nome: "Conector de carga tipo C", preco: 90 },
        { nome: "Câmera ou alto-falante", preco: 30 },
        { nome: "Limpeza de aparelho molhado", preco: 50 },
        { nome: "Formatação", preco: 60 },
        { nome: "Troca de tela", preco: null }, // TODO: defina o valor
        { nome: "Reballing de chip", preco: 100 },
        { nome: "Reparo de placa", preco: 80 },
      ] as Servico[],
    },
    {
      titulo: "Computador e notebook",
      // TODO: defina os valores abaixo (null = "valor sob orçamento")
      itens: [
        { nome: "Formatação com backup", preco: 130 },
        { nome: "Limpeza e troca de pasta térmica", preco: 70 },
        { nome: "Troca de HD ou SSD", preco: 30 },
        { nome: "Troca de tela e teclado de notebook", preco: null },
        { nome: "Remoção de vírus", preco: 50 },
        { nome: "Montagem de PC", preco: 70 },
      ] as Servico[],
    },
  ],
};
