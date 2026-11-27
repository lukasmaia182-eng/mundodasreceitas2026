import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BookmarkCheck,
  BookOpen,
  Calculator,
  Calendar,
  Camera,
  Check,
  ChefHat,
  ClipboardList,
  Compass,
  Cookie,
  Flame,
  Gift,
  Heart,
  Layers,
  ListChecks,
  Megaphone,
  Package,
  Pizza,
  ShieldCheck,
  Smartphone,
  Sparkles,
  ThermometerSnowflake,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { conesOffer, formatPrice } from "@/lib/offer";
import heroMockupImg from "@/assets/images/pizzabox_gift_hero_mockup_v2.jpg";
import kinderPizzaImg from "@/assets/images/pizzabox_gift_kinder.jpg";
import ferreroPizzaImg from "@/assets/images/pizzabox_gift_ferrero.jpg";
import nutellaOreoPizzaImg from "@/assets/images/pizzabox_gift_nutella_oreo.jpg";
import ovenOrdersImg from "@/assets/images/pizzabox_gift_kitchen_orders.jpg";
import proKitMockupImg from "@/assets/images/pizzabox_kit_pro_1795817359685.jpg";

export const Route = createFileRoute("/pv3")({
  head: () => ({
    meta: [
      {
        title: "PizzaBox Gourmet — Seu Novo Campeão de Pedidos (+100 Sabores de Pizzas Doces)",
      },
      {
        name: "description",
        content:
          "Descubra mais de 100 sabores de pizzas doces gourmet com o Método PizzaBox Magnético 4D para transformar seu delivery em uma vitrine de desejos.",
      },
      {
        property: "og:title",
        content: "PizzaBox Gourmet — Seu Novo Campeão de Pedidos (+100 Sabores de Pizzas Doces)",
      },
      {
        property: "og:description",
        content:
          "Descubra mais de 100 sabores de pizzas doces gourmet com o Método PizzaBox Magnético 4D para transformar seu delivery em uma vitrine de desejos.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "PizzaBox Gourmet — Seu Novo Campeão de Pedidos (+100 Sabores de Pizzas Doces)",
      },
      {
        name: "twitter:description",
        content:
          "Descubra mais de 100 sabores de pizzas doces gourmet com o Método PizzaBox Magnético 4D para transformar seu delivery em uma vitrine de desejos.",
      },
    ],
  }),
  component: Pv3,
});

const heroBenefits = [
  "+100 sabores de pizzas doces gourmet.",
  "Fichas visuais de produção passo a passo.",
  "Combinações com chocolates famosos.",
  "Coberturas generosas e supercremosas.",
  "Técnicas de montagem e finalização gourmet.",
  "Estratégias de combos para aumentar o valor dos pedidos.",
  "Cardápio pensado para delivery e iFood.",
  "Produza na sua própria cozinha, mesmo começando do zero.",
];

const featuredPhotoFlavors = [
  {
    image: kinderPizzaImg,
    title: "01. Kinder Bueno Gourmet",
    detail:
      "Creme de chocolate branco e avelã, finalizado com pedaços crocantes de Kinder Bueno e fios de chocolate.",
  },
  {
    image: ferreroPizzaImg,
    title: "02. Ferrero Rocher Gourmet",
    detail:
      "Creme de avelã, chocolate ao leite, avelãs trituradas e bombons Ferrero Rocher para uma apresentação sofisticada.",
  },
  {
    image: nutellaOreoPizzaImg,
    title: "03. Oreo Supreme & 04. Nutella com Morango",
    detail:
      "Dupla campeã de pedidos: chocolate branco cremoso com Oreo e creme de avelã combinado com morangos frescos.",
  },
];

const showcaseFlavors = [
  {
    num: "03.",
    title: "Oreo Supreme",
    detail:
      "Cobertura cremosa de chocolate branco, pedaços generosos de Oreo e finalização com biscoitos triturados.",
    toneClass: "tasting-tone-chocolate",
  },
  {
    num: "04.",
    title: "Nutella com Morango",
    detail:
      "Uma generosa camada de creme de avelã combinada com morangos frescos e uma apresentação irresistível.",
    toneClass: "tasting-tone-berry",
  },
  {
    num: "05.",
    title: "KitKat Crocante",
    detail:
      "Chocolate ao leite cremoso, pedaços de KitKat e uma finalização que combina cremosidade e crocância.",
    toneClass: "tasting-tone-cocoa",
  },
  {
    num: "06.",
    title: "M&M’s Explosion",
    detail:
      "Chocolate cremoso com confeitos coloridos M&M’s, ideal para criar uma pizza divertida e visualmente atrativa.",
    toneClass: "tasting-tone-caramel",
  },
  {
    num: "07.",
    title: "Snickers Gourmet",
    detail: "Chocolate ao leite, caramelo cremoso, amendoim crocante e pedaços de Snickers.",
    toneClass: "tasting-tone-chocolate",
  },
  {
    num: "08.",
    title: "Twix Caramel",
    detail:
      "Chocolate cremoso, caramelo e pedaços crocantes de Twix para uma combinação especial de texturas.",
    toneClass: "tasting-tone-caramel",
  },
  {
    num: "09.",
    title: "Sonho de Valsa Trufado",
    detail:
      "Creme de chocolate, recheio inspirado no bombom e pedaços generosos de Sonho de Valsa.",
    toneClass: "tasting-tone-cocoa",
  },
  {
    num: "10.",
    title: "Ouro Branco Supreme",
    detail:
      "Chocolate branco cremoso, pedaços de Ouro Branco e finalização com raspas de chocolate.",
    toneClass: "tasting-tone-berry",
  },
];

const mechanismSteps = [
  {
    step: "ETAPA 01 — ESCOLHA SEUS SABORES",
    title: "ETAPA 01 — ESCOLHA SEUS SABORES",
    lines: [
      "Explore mais de 100 combinações de pizzas doces gourmet e selecione quais produtos deseja incluir no seu cardápio.",
      "Escolha entre sabores tradicionais, chocolates famosos, combinações frutadas e opções premium.",
    ],
  },
  {
    step: "ETAPA 02 — SIGA AS FICHAS DE PRODUÇÃO",
    title: "ETAPA 02 — SIGA AS FICHAS DE PRODUÇÃO",
    lines: [
      "Consulte os ingredientes, quantidades, massas, cremes, coberturas, montagem e finalização de cada pizza de maneira organizada e visual.",
    ],
  },
  {
    step: "ETAPA 03 — DESTAQUE SUA APRESENTAÇÃO",
    title: "ETAPA 03 — DESTAQUE SUA APRESENTAÇÃO",
    lines: [
      "Aprenda a combinar ingredientes, criar finalizações atrativas e apresentar suas pizzas de maneira que valorize o produto.",
    ],
  },
  {
    step: "ETAPA 04 — MONTE SEU CARDÁPIO E COMECE A VENDER",
    title: "ETAPA 04 — MONTE SEU CARDÁPIO E COMECE A VENDER",
    lines: [
      "Apresente suas opções aos clientes, organize seus preços, monte combos e divulgue seus produtos pelo WhatsApp, Instagram ou aplicativos de delivery.",
    ],
  },
];

const sheetElements = [
  {
    icon: Camera,
    title: "Fotografia do produto final",
    text: "Visualize a aparência, as coberturas, as combinações de ingredientes e a apresentação de cada pizza gourmet.",
  },
  {
    icon: ClipboardList,
    title: "Ingredientes e quantidades",
    text: "Saiba quais ingredientes separar antes de começar a produção de cada sabor.",
  },
  {
    icon: Cookie,
    title: "Preparo das massas",
    text: "Aprenda a preparar e organizar as bases das suas pizzas doces, considerando as características de cada receita.",
  },
  {
    icon: Sparkles,
    title: "Preparo dos cremes e coberturas",
    text: "Consulte as orientações para preparar brigadeiros, ganaches, cremes de chocolate, caramelos e combinações especiais.",
  },
  {
    icon: ChefHat,
    title: "Montagem ilustrada",
    text: "Entenda como distribuir os ingredientes, organizar as camadas e montar cada pizza.",
  },
  {
    icon: Flame,
    title: "Temperatura e tempo de forno",
    text: "Consulte as orientações de forneamento e os momentos adequados para adicionar ingredientes e coberturas.",
  },
  {
    icon: Layers,
    title: "Finalizações gourmet",
    text: "Descubra como utilizar chocolates, frutas, confeitos e ingredientes especiais para criar apresentações diferenciadas.",
  },
  {
    icon: ListChecks,
    title: "Rendimento por produção",
    text: "Organize seus lotes, planeje suas compras e acompanhe as quantidades necessárias.",
  },
  {
    icon: ThermometerSnowflake,
    title: "Conservação e armazenamento",
    text: "Consulte orientações de higiene, embalagem, transporte e conservação de acordo com os ingredientes utilizados.",
  },
];

const salesFormats = [
  "Pizzas doces individuais.",
  "Pizzas gourmet tradicionais.",
  "Minipizzas de chocolate.",
  "PizzaBox presenteável com visor transparente.",
  "Pizzas doces em caixas de presente.",
  "Combos de pizzas salgadas e doces.",
  "Sobremesas para delivery.",
  "Pedidos pelo WhatsApp.",
  "Divulgação pelo Instagram.",
  "Comercialização pelo iFood.",
  "Encomendas para festas.",
  "Combos especiais para datas comemorativas.",
];

const targetAudience = [
  "Deseja começar a vender pizzas doces em casa.",
  "Já possui uma pizzaria e quer ampliar seu cardápio.",
  "Trabalha com delivery de alimentos.",
  "Deseja oferecer sobremesas diferenciadas no iFood.",
  "Precisa complementar sua renda.",
  "Nunca produziu pizzas doces gourmet.",
  "Quer montar um cardápio sem desenvolver sabores do zero.",
  "Procura produtos visualmente atrativos para divulgar nas redes sociais.",
  "Deseja criar combinações com chocolates famosos.",
  "Quer aprender técnicas de montagem e finalização.",
  "Busca aumentar o valor médio dos pedidos com sobremesas e combos.",
  "Deseja organizar melhor sua produção.",
  "Quer apresentar produtos com aparência profissional.",
  "Busca uma atividade que possa realizar na própria cozinha.",
];

const materialPreviews = [
  {
    code: "FICHA 001",
    title: "Ficha de Produção — Kinder Bueno Gourmet",
    detail: "Creme de chocolate e avelã com pedaços crocantes de Kinder Bueno.",
    tags: ["Massa pré-assada", "Creme branco & avelã", "Finalização fria"],
  },
  {
    code: "FICHA 002",
    title: "Ficha de Produção — Ferrero Rocher Gourmet",
    detail: "Combinação de chocolate, creme de avelã, bombons e crocância.",
    tags: ["Ganache ao leite", "Avelã triturada", "Bombons inteiros"],
  },
  {
    code: "FICHA 003",
    title: "Ficha de Produção — Oreo Supreme",
    detail: "Chocolate branco cremoso com pedaços generosos de biscoito.",
    tags: ["Base cremosa", "Oreo em pedaços", "Borda crocante"],
  },
  {
    code: "FICHA 004",
    title: "Ficha de Produção — Nutella com Morango",
    detail: "Creme de avelã combinado com morangos frescos.",
    tags: ["Creme de avelã", "Morangos selecionados", "Pós-forno"],
  },
  {
    code: "FICHA 005",
    title: "Ficha de Produção — KitKat Crocante",
    detail: "Chocolate ao leite com pedaços de wafer crocante.",
    tags: ["Chocolate ao leite", "Wafer crocante", "Fios gourmet"],
  },
  {
    code: "FICHA 006",
    title: "Ficha de Produção — M&M’s Explosion",
    detail: "Uma combinação colorida de chocolate e confeitos.",
    tags: ["Brigadeiro cremoso", "Confeitos M&M’s", "Apelo visual"],
  },
  {
    code: "CATÁLOGO",
    title: "Modelo de Cardápio Comercial",
    detail: "Estrutura organizada por categorias para apresentar sabores, tamanhos e preços.",
    tags: ["Tamanhos e combos", "Descrições comerciais", "Delivery & WhatsApp"],
  },
  {
    code: "GESTÃO",
    title: "Guia de Organização da Produção",
    detail: "Planejamento de massas, ingredientes, coberturas, estoque e pedidos.",
    tags: ["Lotes de massa", "Separar insumos", "Controle diário"],
  },
];

const mainDeliverables = [
  "+100 sabores de pizzas doces gourmet.",
  "Fichas ilustradas de produção.",
  "Receitas de massas.",
  "Sabores clássicos.",
  "Sabores com chocolates famosos.",
  "Combinações trufadas.",
  "Combinações frutadas.",
  "Sabores premium.",
  "Brigadeiros e cremes especiais.",
  "Coberturas supercremosas.",
  "Técnicas de montagem.",
  "Finalizações gourmet.",
  "Ingredientes e quantidades.",
  "Orientações de forneamento.",
  "Rendimento por produção.",
  "Orientações de conservação.",
  "Modelo básico de cardápio comercial.",
  "Material digital para celular, tablet e computador.",
];

const bonusCards = [
  {
    icon: Calendar,
    badge: "BÔNUS 01",
    title: "PLANO DE PRODUÇÃO DOS PRIMEIROS 30 DIAS",
    text: "Um planejamento prático para organizar seus primeiros sabores, ingredientes, testes e lotes de produção.",
    benefits: [
      "Organização dos primeiros dias.",
      "Planejamento de compras.",
      "Seleção dos sabores iniciais.",
      "Testes de massas e coberturas.",
      "Organização dos primeiros pedidos.",
      "Preparação dos primeiros lotes.",
    ],
  },
  {
    icon: Calculator,
    badge: "BÔNUS 02",
    title: "GUIA DE PRECIFICAÇÃO E LUCRO DAS PIZZAS DOCES",
    text: "Aprenda a calcular seus custos de produção e definir preços considerando ingredientes, chocolates, embalagens, despesas e margem desejada.",
    benefits: [
      "Custo por pizza.",
      "Precificação por tamanho.",
      "Formação de preço.",
      "Margem de contribuição.",
      "Taxas de aplicativos de delivery.",
      "Controle de despesas.",
      "Organização financeira.",
    ],
  },
  {
    icon: Sparkles,
    badge: "BÔNUS 03",
    title: "50 CREMES, RECHEIOS E COBERTURAS PREMIUM",
    text: "Amplie suas possibilidades com cremes especiais, brigadeiros gourmet, ganaches e coberturas para personalizar suas pizzas.",
    benefits: [
      "Cremes de chocolate.",
      "Brigadeiros gourmet.",
      "Ganaches especiais.",
      "Caramelos cremosos.",
      "Cremes de frutas.",
      "Coberturas premium.",
      "Novas combinações de sabores.",
    ],
  },
  {
    icon: Package,
    badge: "BÔNUS 04",
    title: "EMBALAGENS E APRESENTAÇÃO QUE DESPERTAM DESEJO",
    text: "Aprenda a valorizar suas pizzas doces com caixas de presente, visores transparentes, faixas, etiquetas e apresentações que despertam desejo antes mesmo de abrir a caixa.",
    benefits: [
      "Caixas de presente para pizzas gourmet.",
      "Caixas com visor transparente.",
      "Embalagens para minipizzas.",
      "Faixas, laços e etiquetas personalizadas.",
      "Identidade visual das embalagens.",
      "PizzaBox presenteável para datas comemorativas.",
      "Cuidados durante o transporte.",
    ],
  },
  {
    icon: BookmarkCheck,
    badge: "BÔNUS 05",
    title: "CARDÁPIOS COMERCIAIS PRONTOS PARA PERSONALIZAR",
    text: "Receba modelos variados de cardápios comerciais para organizar seus sabores, inserir preços e apresentar seus produtos aos clientes.",
    benefits: [
      "Modelos de cardápio de pizzas doces.",
      "Organização por categorias.",
      "Espaços para tamanhos e preços.",
      "Descrições comerciais dos sabores.",
      "Apresentação de combos.",
      "Modelos para divulgação digital.",
    ],
  },
  {
    icon: Megaphone,
    badge: "BÔNUS 06",
    title: "CLIENTES PARA SUAS PIZZAS DOCES",
    text: "Aprenda estratégias práticas para divulgar suas pizzas gourmet e buscar novos clientes.",
    benefits: [
      "Divulgação pelo WhatsApp.",
      "Divulgação pelo Instagram.",
      "Organização do cardápio no delivery.",
      "Estratégias comerciais para o iFood.",
      "Apresentação dos produtos.",
      "Ideias de combos e promoções.",
      "Estratégias para datas comemorativas.",
      "Incentivo à recompra.",
    ],
  },
];

const extraTools = [
  {
    code: "EXTRA 01",
    title: "Lista de Compras Inteligente",
    detail:
      "Organize as massas, farinhas, chocolates, frutas, cremes, coberturas, confeitos e embalagens necessários para sua produção.",
  },
  {
    code: "EXTRA 02",
    title: "Ficha de Custos por Sabor",
    detail:
      "Registre os custos dos ingredientes de cada pizza para auxiliar na definição dos preços de venda.",
  },
  {
    code: "EXTRA 03",
    title: "Checklist de Higiene e Organização",
    detail:
      "Consulte boas práticas de higiene, manipulação dos ingredientes, organização da cozinha e preparação dos pedidos.",
  },
  {
    code: "EXTRA 04",
    title: "Controle de Produção e Estoque",
    detail:
      "Acompanhe os sabores produzidos, ingredientes disponíveis, quantidades, pedidos e encomendas.",
  },
];

const galleryPhotos = [
  {
    image: kinderPizzaImg,
    title: "Pizza Kinder Bueno Gourmet",
    detail: "Creme branco e avelã com pedaços de chocolate na caixa de presente com visor transparente.",
  },
  {
    image: ferreroPizzaImg,
    title: "Pizza Ferrero Rocher Gourmet",
    detail: "Ganache de chocolate, avelãs torradas e bombons inteiros.",
  },
  {
    image: nutellaOreoPizzaImg,
    title: "Pizza Nutella com Morango & Oreo",
    detail: "Apresentação vibrante de frutas frescas e biscoito Oreo na caixa presenteável.",
  },
];

const inspirationHighlights = [
  "Pizzas de Kinder Bueno em caixas de presente.",
  "Pizzas de Ferrero Rocher com finalizações gourmet.",
  "Pizzas de Oreo com coberturas cremosas.",
  "Pizzas de Nutella com morangos frescos.",
  "Minipizzas de chocolates variados.",
  "PizzaBox com quatro sabores diferentes.",
  "Caixas com visor transparente que valorizam o produto.",
  "Combos de pizzas salgadas e sobremesas.",
  "Encomendas organizadas para delivery.",
  "Cardápio digital apresentado pelo celular.",
];

const essentialPlanItems = [
  "+100 sabores de pizzas doces gourmet.",
  "Fichas visuais de produção.",
  "Receitas de massas.",
  "Ingredientes e quantidades.",
  "Combinações com chocolates famosos.",
  "Cremes, recheios e coberturas.",
  "Montagem passo a passo.",
  "Técnicas de finalização.",
  "Orientações de forneamento.",
  "Rendimento por produção.",
  "Conservação e armazenamento.",
  "Modelo básico de cardápio comercial.",
  "Acesso digital.",
];

const proPlanBaseItems = [
  "Todo o conteúdo do PizzaBox Essencial.",
  "+100 sabores de pizzas doces gourmet.",
  "Todas as fichas visuais de produção.",
  "Modelo básico de cardápio comercial.",
];

const proPlanBonusItems = [
  "Plano de Produção dos Primeiros 30 Dias.",
  "Guia de Precificação e Lucro das Pizzas Doces.",
  "50 Cremes, Recheios e Coberturas Premium.",
  "Embalagens e Apresentação que Despertam Desejo.",
  "Cardápios Comerciais Prontos para Personalizar.",
  "Clientes para Suas Pizzas Doces.",
];

const proPlanExtraItems = [
  "Lista de Compras Inteligente.",
  "Ficha de Custos por Sabor.",
  "Checklist de Higiene e Organização.",
  "Controle de Produção e Estoque.",
];

const faqs: Array<[string, string]> = [
  [
    "1. Preciso ter experiência como pizzaiolo?",
    "Não. O material foi desenvolvido para facilitar o aprendizado tanto de iniciantes quanto de pessoas que já trabalham com produção de pizzas.",
  ],
  [
    "2. O material é apenas um livro de receitas?",
    "Não. O PizzaBox Gourmet foi pensado como um catálogo visual de produção e organização comercial, com ingredientes, quantidades, montagem, finalização e possibilidades de cardápio.",
  ],
  [
    "3. Posso produzir as pizzas na minha própria cozinha?",
    "Sim, desde que você possua os utensílios necessários e siga as boas práticas de manipulação e as normas aplicáveis à comercialização de alimentos.",
  ],
  [
    "4. Preciso comprar equipamentos profissionais?",
    "Não necessariamente. Você pode começar com utensílios básicos e um forno doméstico compatível com as receitas, adaptando sua produção conforme a necessidade.",
  ],
  [
    "5. Vou aprender receitas com chocolates famosos?",
    "Sim. O catálogo inclui combinações com Kinder Bueno, Ferrero Rocher, Oreo, Nutella, KitKat, M&M’s, Snickers, Twix, Sonho de Valsa, Ouro Branco e outras possibilidades gourmet.",
  ],
  [
    "6. Posso utilizar as receitas na minha pizzaria ou no iFood?",
    "Sim. O material é destinado ao aprendizado e à produção artesanal, podendo ser utilizado para desenvolver seu próprio cardápio comercial, observadas as normas aplicáveis.",
  ],
  [
    "7. Vou aprender a calcular os preços das pizzas?",
    "O Plano PizzaBox Gourmet PRO inclui um guia de precificação e fichas de custos para auxiliar na definição dos preços.",
  ],
  [
    "8. Qual é a diferença entre os planos?",
    "O PizzaBox Essencial inclui o catálogo principal com mais de 100 sabores. O PizzaBox Gourmet PRO inclui todo o conteúdo do Essencial, mais 6 bônus especiais e 4 ferramentas extras.",
  ],
  [
    "9. Posso acessar pelo celular?",
    "Sim. O material é digital e pode ser consultado pelo celular, tablet ou computador.",
  ],
  ["10. Preciso pagar mensalidade?", "Não. O pagamento é único, sem cobranças recorrentes."],
  [
    "11. Existe garantia de vendas ou lucro?",
    "Não. Os resultados dependem de fatores como custos, qualidade dos produtos, divulgação, demanda, localização e dedicação.",
  ],
  [
    "12. Qual é a validade das pizzas doces?",
    "A conservação depende da massa, dos ingredientes, das coberturas, das condições de armazenamento e da manipulação. Pizzas com frutas frescas e cremes perecíveis exigem cuidados específicos de refrigeração e consumo.",
  ],
  [
    "13. Já tenho uma pizzaria. Esse material serve para mim?",
    "Sim. Você poderá utilizar as combinações para ampliar seu cardápio de sobremesas, desenvolver novos sabores e criar combos com suas pizzas tradicionais.",
  ],
  [
    "14. As pizzas e os chocolates das fotografias estão incluídos na compra?",
    "Não. Você está adquirindo um material educacional digital com receitas e orientações de produção. Nenhum alimento, ingrediente ou produto físico será enviado.",
  ],
];

type LegalTopic = "termos" | "privacidade" | "reembolso" | "suporte";

const legalCopy: Record<LegalTopic, { title: string; body: string }> = {
  termos: {
    title: "Termos de Uso",
    body: "O PizzaBox Gourmet — Seu Novo Campeão de Pedidos é um material digital de uso individual destinado à consulta e apoio à produção artesanal. A aquisição concede acesso pessoal ao conteúdo contratado conforme o plano escolhido, não sendo autorizada a redistribuição ou revenda dos arquivos digitais.",
  },
  privacidade: {
    title: "Política de Privacidade",
    body: "Os dados informados durante o pedido são processados exclusivamente pela plataforma de checkout para confirmação da compra e entrega das instruções de acesso ao material digital, respeitando a legislação de proteção de dados vigente.",
  },
  reembolso: {
    title: "Política de Reembolso",
    body: "Eventuais solicitações de cancelamento ou reembolso seguem integralmente os prazos e regras exibidos na página oficial de pagamento da plataforma processadora antes da conclusão do pedido.",
  },
  suporte: {
    title: "Contato e Suporte",
    body: "Após a confirmação do pagamento, as instruções de acesso e os canais oficiais de atendimento ao cliente são enviados diretamente pela plataforma de entrega para auxiliar em qualquer dúvida sobre o acesso ao material digital.",
  },
};

function Brand() {
  return (
    <div className="brand">
      <span className="brand-icon">
        <Pizza size={20} />
      </span>
      <span>
        PIZZABOX GOURMET
        <br />
        Seu Novo Campeão de Pedidos
      </span>
    </div>
  );
}

function Pv3() {
  const plansRef = useRef<HTMLElement>(null);
  const [sticky, setSticky] = useState(false);
  const [legalModal, setLegalModal] = useState<LegalTopic | null>(null);

  useEffect(() => {
    const win = window as Window & { pixelId?: string };
    win.pixelId = "6b02139bafa6b37c60269816";

    const head = document.head || document.documentElement;
    const created: HTMLScriptElement[] = [];

    if (!document.querySelector('script[src="https://cdn.utmify.com.br/scripts/pixel/pixel.js"]')) {
      const pixelScript = document.createElement("script");
      pixelScript.src = "https://cdn.utmify.com.br/scripts/pixel/pixel.js";
      pixelScript.async = true;
      pixelScript.defer = true;
      head.appendChild(pixelScript);
      created.push(pixelScript);
    }

    if (!document.querySelector('script[src="https://cdn.utmify.com.br/scripts/utms/latest.js"]')) {
      const utmScript = document.createElement("script");
      utmScript.src = "https://cdn.utmify.com.br/scripts/utms/latest.js";
      utmScript.async = true;
      utmScript.defer = true;
      utmScript.setAttribute("data-utmify-prevent-xcod-sck", "");
      utmScript.setAttribute("data-utmify-prevent-subids", "");
      head.appendChild(utmScript);
      created.push(utmScript);
    }

    return () => {
      created.forEach((script) => script.remove());
    };
  }, []);

  useEffect(() => {
    const update = () =>
      setSticky(
        window.scrollY > 750 &&
          (plansRef.current?.getBoundingClientRect().top ?? 0) > window.innerHeight,
      );
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const showPlans = () =>
    plansRef.current?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });

  return (
    <div className="theme-chocolatier pizzabox-route">
      <main>
        {/* 01 — HERO SECTION */}
        <section className="hero container">
          <p className="eyebrow">
            <Sparkles size={14} /> O DIFERENCIAL QUE FALTAVA NA SUA PIZZARIA
          </p>
          <h1>
            <span className="hl-berry">PIZZABOX GOURMET</span> —{" "}
            <span className="hl-gold">Seu Novo Campeão de Pedidos</span>
          </h1>
          <p className="hero-subheadline">
            +{conesOffer.recipeCount} SABORES DE PIZZAS DOCES GOURMET PARA TRANSFORMAR SEU DELIVERY
            EM UMA VITRINE DE DESEJOS!
          </p>
          <p className="hero-lead-highlight">
            Enquanto outras pizzarias disputam clientes pelo menor preço, destaque a sua com um
            cardápio de pizzas doces que desperta desejo à primeira vista!
          </p>
          <div className="hero-image">
            <img
              src={heroMockupImg}
              alt="Mockup do PizzaBox Gourmet com catálogo impresso, tablet e smartphone ao lado de pizzas doces gourmet em caixas de presente com visor transparente"
              fetchPriority="high"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="hero-copy-stack">
            <p>
              Descubra mais de {conesOffer.recipeCount} sabores de pizzas doces gourmet com
              combinações irresistíveis, chocolates famosos, cremes supercremosos e finalizações que
              valorizam cada pedido.
            </p>
            <p>
              Com o <strong>Método PizzaBox Magnético 4D</strong>, você não precisa inventar sabores
              do zero nem oferecer sempre as mesmas pizzas doces que seus concorrentes.
            </p>
            <p>
              Tenha em mãos um catálogo completo de produção e comercialização para construir um
              cardápio mais atrativo, diferenciar sua pizzaria e buscar melhores margens de lucro.
            </p>
          </div>
          <div className="hero-bullets">
            {heroBenefits.map((t) => (
              <span key={t}>
                <Check />
                {t}
              </span>
            ))}
          </div>
          <Button variant="purchase" size="purchase" onClick={showPlans}>
            QUERO TURBINAR O CARDÁPIO DA MINHA PIZZARIA
            <ArrowRight />
          </Button>
          <p className="micro">
            <Smartphone size={13} /> Acesso imediato a partir de{" "}
            {formatPrice(conesOffer.basic.price)}. · Pagamento único • Material digital • Acesse
            pelo celular.
          </p>
        </section>

        {/* 02 — IDENTIFICAÇÃO COM A DOR */}
        <section className="section pain-section">
          <div className="container pain-box">
            <p className="eyebrow">POR ONDE COMEÇAR SEM COMPLICAÇÃO</p>
            <div className="section-heading">
              <h2>Quer vender pizzas doces, mas não sabe quais sabores colocar no seu cardápio?</h2>
            </div>
            <div className="pain-copy">
              <p>
                Talvez você já tenha uma pizzaria e esteja procurando novos produtos para aumentar o
                valor dos pedidos.
              </p>
              <p>
                Ou talvez esteja pensando em começar um delivery de pizzas doces na sua própria
                casa, mas não saiba quais sabores preparar, quais ingredientes utilizar ou como
                organizar sua produção.
              </p>
              <p>
                Pesquisar dezenas de receitas diferentes, testar combinações de chocolates,
                descobrir as quantidades certas e desenvolver apresentações pode tornar esse
                processo muito mais complicado.
              </p>
              <p>
                <strong>
                  Foi pensando nisso que criamos o PizzaBox Gourmet — Seu Novo Campeão de Pedidos.
                </strong>
              </p>
              <p>
                Em vez de começar do zero, você terá mais de {conesOffer.recipeCount} possibilidades
                de sabores organizadas em fichas visuais de produção, para escolher os produtos que
                deseja preparar e montar seu próprio cardápio comercial.
              </p>
              <p>
                Você escolhe os sabores, segue as orientações e começa a construir sua própria
                produção de pizzas doces gourmet.
              </p>
            </div>
          </div>
        </section>

        {/* 03 — VITRINE COMERCIAL DO SEU CARDÁPIO */}
        <section className="section carousel-section">
          <div className="section-heading container">
            <p className="eyebrow">VITRINE COMERCIAL DO SEU CARDÁPIO</p>
            <h2>
              Mais de {conesOffer.recipeCount} sabores para transformar suas pizzas doces em
              verdadeiras tentações!
            </h2>
            <p>
              Descubra algumas das combinações gourmet que você poderá preparar com o PizzaBox
              Gourmet.
            </p>
          </div>

          <div className="pizzabox-vitrine-grid">
            {featuredPhotoFlavors.map((item) => (
              <figure className="pizzabox-photo-card" key={item.title}>
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <figcaption>{item.title}</figcaption>
                <p>{item.detail}</p>
              </figure>
            ))}
          </div>

          <div className="pizzabox-tasting-grid">
            {showcaseFlavors.map((item) => (
              <article className="tasting-card" key={item.title}>
                <div className="tasting-card-head">
                  <span className="tasting-num">SABOR {item.num}</span>
                  <span className={`tasting-tone ${item.toneClass}`} aria-hidden="true">
                    <Pizza size={14} />
                  </span>
                </div>
                <h3>
                  {item.num} {item.title}
                </h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>

          <div className="carousel-summary">
            <strong>
              E esses são apenas 10 dos mais de {conesOffer.recipeCount} sabores que você encontrará
              no PizzaBox Gourmet!
            </strong>
            <p>
              Você ainda poderá explorar combinações clássicas, frutas, brigadeiros, chocolates
              premium, pistache, cremes especiais e sabores exclusivos para renovar seu cardápio.
            </p>
            <p>
              Crie pizzas individuais, pizzas tradicionais, minipizzas, combos de sobremesas e
              opções especiais para datas comemorativas.
            </p>
          </div>
          <div className="fichas-cta">
            <Button variant="purchase" size="purchase" onClick={showPlans}>
              QUERO ACESSAR OS +{conesOffer.recipeCount} SABORES
              <ArrowRight />
            </Button>
          </div>
        </section>

        {/* 04 — MÉTODO PIZZABOX MAGNÉTICO 4D */}
        <section className="section mechanism-section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">MÉTODO PIZZABOX MAGNÉTICO 4D</p>
              <h2>
                Esqueça os livros de receitas tradicionais. Conheça o Método PizzaBox Magnético 4D!
              </h2>
              <p>
                Um sistema que conecta escolha de sabores, produção, apresentação e comercialização.
              </p>
            </div>
            <div className="mechanism-grid">
              {mechanismSteps.map((m) => (
                <article className="mechanism-card" key={m.title}>
                  <span className="mechanism-step-label">{m.step}</span>
                  <h3>{m.title}</h3>
                  {m.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </article>
              ))}
            </div>
            <p className="mechanism-signature">ESCOLHA → PRODUZA → ENCANTE → VENDA</p>
            <div className="fichas-cta">
              <Button variant="purchase" size="purchase" onClick={showPlans}>
                QUERO COMEÇAR MEU PIZZABOX HOJE
                <ArrowRight />
              </Button>
            </div>
          </div>
        </section>

        {/* 05 — ORGANIZAÇÃO PASSO A PASSO */}
        <section className="section fichas-section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">ORGANIZAÇÃO PASSO A PASSO</p>
              <h2>Cada sabor acompanha sua própria ficha visual de produção!</h2>
              <p>Tudo organizado para você consultar durante a produção, sem complicações.</p>
            </div>
            <div className="fichas-grid-eight">
              {sheetElements.map(({ icon: Icon, title, text }) => (
                <article className="ficha-card" key={title}>
                  <span className="ficha-icon">
                    <Icon size={20} />
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 06 — OPORTUNIDADE COMERCIAL EM CASA */}
        <section className="section opportunity-section">
          <div className="container opportunity-grid">
            <div className="opportunity-media">
              <img
                src={ovenOrdersImg}
                alt="Pizzaiola caseira sorrindo ao lado do forno doméstico segurando pizza doce gourmet em caixa de presente com visor transparente e visualizando novo pedido pelo aplicativo de delivery"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="target-content">
              <p className="eyebrow">OPORTUNIDADE COMERCIAL EM CASA</p>
              <h2>Seu forno pode ser o ponto de partida para uma nova fonte de renda!</h2>
              <p className="deliverable-lead">
                Imagine ter um cardápio repleto de pizzas doces gourmet, com chocolates famosos,
                coberturas generosas e apresentações que despertam desejo antes mesmo da primeira
                mordida.
              </p>
              <p className="deliverable-lead">
                Você poderá oferecer seus produtos para amigos, familiares, vizinhos, clientes da
                sua região ou complementar o cardápio da sua pizzaria. Explore diferentes
                possibilidades de comercialização:
              </p>
              <ul className="opportunity-formats">
                {salesFormats.map((format) => (
                  <li key={format}>
                    <Check />
                    <span>{format}</span>
                  </li>
                ))}
              </ul>
              <p className="deliverable-lead">
                O PizzaBox Gourmet foi desenvolvido para ajudar você a organizar sua produção,
                ampliar suas possibilidades comerciais e destacar seu cardápio.
              </p>
              <div className="opportunity-cta">
                <Button variant="purchase" size="purchase" onClick={showPlans}>
                  QUERO TURBINAR O CARDÁPIO DA MINHA PIZZARIA
                  <ArrowRight />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* 07 — PERFIL IDEAL */}
        <section className="section fichas-section">
          <div className="container pain-box">
            <p className="eyebrow">PERFIL IDEAL</p>
            <div className="section-heading">
              <h2>O PizzaBox Gourmet é para você que...</h2>
            </div>
            <ul className="social-proof-bullets target-audience-list">
              {targetAudience.map((item) => (
                <li key={item}>
                  <Check />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="deliverable-lead target-audience-note">
              Você não precisa ser um pizzaiolo profissional para começar a aprender. O material foi
              organizado para facilitar a consulta e a produção, inclusive para iniciantes.
            </p>
          </div>
        </section>

        {/* 08 — PRÉVIA DO SISTEMA */}
        <section className="section carousel-section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">PRÉVIA DO SISTEMA</p>
              <h2>Veja como é o seu PizzaBox Gourmet por dentro!</h2>
              <p>
                Um catálogo visual, organizado e desenvolvido para facilitar sua rotina de produção.
              </p>
            </div>
            <div className="material-gallery-grid" tabIndex={0}>
              {materialPreviews.map((m) => (
                <article className="ficha-sheet-card" key={m.title}>
                  <div className="ficha-sheet-header">
                    <span className="ficha-sheet-code">{m.code} · PIZZABOX GOURMET</span>
                    <strong>{m.title}</strong>
                  </div>
                  <div className="ficha-sheet-body">
                    <p>{m.detail}</p>
                  </div>
                  <div className="ficha-sheet-tags">
                    {m.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <p className="example-note">
              Prévia ilustrativa da organização visual das fichas e dos materiais.
            </p>
          </div>
        </section>

        {/* 09 — CONTEÚDO COMPLETO DO ACESSO, 6 BÔNUS PRO E 4 FERRAMENTAS EXTRAS */}
        <section className="section deliverables-section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">CONTEÚDO COMPLETO DO ACESSO</p>
              <h2>Tudo o que você vai receber ao acessar o PizzaBox Gourmet</h2>
            </div>

            <div className="deliverable-main-card">
              <div className="deliverable-main-media">
                <img
                  src={heroMockupImg}
                  alt="Mockup premium do produto principal PizzaBox Gourmet — Seu Novo Campeão de Pedidos"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="deliverable-main-info">
                <span className="deliverable-tag">INCLUÍDO NOS DOIS PLANOS</span>
                <h3>PIZZABOX GOURMET — Seu Novo Campeão de Pedidos</h3>
                <p className="deliverable-lead">
                  Um catálogo digital completo com mais de {conesOffer.recipeCount} combinações de
                  pizzas doces gourmet e fichas visuais de produção para ajudar você a montar seu
                  próprio cardápio comercial.
                </p>
                <ul className="deliverable-checklist">
                  {mainDeliverables.map((item) => (
                    <li key={item}>
                      <Check />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="deliverables-bonus-head">
              <span className="deliverable-tag bonus-tag">
                <Gift size={13} /> EXCLUSIVOS DO PIZZABOX GOURMET PRO (
                {conesOffer.complete.bonusCount} BÔNUS ESPECIAIS)
              </span>
              <h3>
                E para ajudar você a ir além da produção, preparei 6 bônus especiais para organizar,
                valorizar e divulgar seus produtos!
              </h3>
            </div>

            <div className="deliverables-grid">
              {bonusCards.map(({ icon: Icon, badge, title, text, benefits }) => (
                <article className="deliverable-card" key={badge}>
                  <div className="deliverable-card-top">
                    <span className="ficha-icon">
                      <Icon size={20} />
                    </span>
                    <span className="deliverable-badge">{badge}</span>
                  </div>
                  <h4>
                    {badge} — {title}
                  </h4>
                  <p>{text}</p>
                  <ul className="bonus-benefits">
                    {benefits.map((b) => (
                      <li key={b}>
                        <Check />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="deliverables-cta">
              <Button variant="purchase" size="purchase" onClick={showPlans}>
                QUERO O PIZZABOX GOURMET PRO
                <ArrowRight />
              </Button>
            </div>

            <div className="deliverables-extras-block deliverables-extras-spaced">
              <span className="deliverable-tag bonus-tag">
                <ListChecks size={13} /> 4 FERRAMENTAS EXTRAS DO PLANO PRO
              </span>
              <h3>Você ainda recebe 4 ferramentas para organizar sua produção!</h3>
              <div className="pizzabox-extras-grid">
                {extraTools.map((extra) => (
                  <div className="pizzabox-extra-item" key={extra.code}>
                    <Check size={18} />
                    <div>
                      <strong>
                        {extra.code} — {extra.title}
                      </strong>
                      <span>{extra.detail}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 10 — SEM BARREIRAS PARA COMEÇAR */}
        <section className="objection-band">
          <div className="container">
            <div className="objection-card">
              <p className="eyebrow">
                <Compass size={14} /> SEM BARREIRAS PARA COMEÇAR
              </p>
              <h2>Você não precisa ter uma grande pizzaria. Precisa começar com direção.</h2>
              <p>
                Muitas pessoas acreditam que precisam de uma pizzaria profissional, equipamentos
                caros ou dezenas de cursos para começar a produzir pizzas gourmet.
              </p>
              <p>
                Com o PizzaBox Gourmet, você poderá consultar os sabores disponíveis, escolher suas
                primeiras opções e organizar uma produção compatível com sua realidade.
              </p>
              <p>
                Comece testando pequenas quantidades, conheça seus custos, aperfeiçoe suas
                apresentações e aumente sua variedade conforme ganhar experiência.
              </p>
              <p>
                Se você já possui uma pizzaria, poderá utilizar o material para explorar novas
                opções de sobremesas, criar combos e renovar seu cardápio.
              </p>
            </div>
          </div>
        </section>

        {/* 11 — INSPIRAÇÕES DE APRESENTAÇÃO */}
        <section className="section social-proof-section">
          <div className="container">
            <div className="section-heading social-proof-heading">
              <p className="eyebrow">INSPIRAÇÕES DE APRESENTAÇÃO</p>
              <h2>Imagine suas próprias pizzas doces gourmet prontas para encantar clientes!</h2>
            </div>
            <div className="pizzabox-gallery-trio">
              {galleryPhotos.map((photo) => (
                <figure className="pizzabox-photo-card" key={photo.title}>
                  <img
                    src={photo.image}
                    alt={photo.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <figcaption>{photo.title}</figcaption>
                  <p>{photo.detail}</p>
                </figure>
              ))}
            </div>
            <ul className="social-proof-bullets">
              {inspirationHighlights.map((item) => (
                <li key={item}>
                  <Check />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="example-note">
              Fotografias utilizadas como inspiração de apresentação e organização visual dos
              produtos.
            </p>
            <p className="mechanism-signature">ESCOLHA. PRODUZA. ENCANTE. VENDA.</p>
          </div>
        </section>

        {/* 12 — ESCOLHA SEU ACESSO / PLANOS */}
        <section className="section offer-section" ref={plansRef} id="planos">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">ESCOLHA SEU ACESSO</p>
              <h2>
                Quanto custaria desenvolver mais de {conesOffer.recipeCount} sabores de pizzas doces
                por conta própria?
              </h2>
              <p>
                Pesquisar combinações, comprar chocolates para testes, desenvolver massas, organizar
                quantidades e montar um cardápio comercial pode exigir tempo e dedicação. Com o
                PizzaBox Gourmet, você terá um material organizado para consultar diferentes sabores
                e suas respectivas orientações de produção sempre que precisar — tudo através de um
                pagamento único, sem mensalidades.
              </p>
            </div>

            <div className="plans">
              <article className="plan">
                <span className="plan-badge">PLANO 01 — PIZZABOX ESSENCIAL</span>
                <h3>PIZZABOX ESSENCIAL</h3>
                <p className="plan-description">
                  Ideal para quem deseja começar a produzir pizzas doces gourmet e montar suas
                  primeiras opções de sabores.
                </p>
                <img
                  className="plan-image plan-image-wide"
                  src={heroMockupImg}
                  alt="Mockup do Plano 01 PizzaBox Essencial com +100 sabores de pizzas doces gourmet e fichas visuais de produção"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <p className="plan-sublist-title">Você recebe:</p>
                <ul className="includes">
                  {essentialPlanItems.map((t) => (
                    <li key={t}>
                      <Check />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
                <p className="plan-description">
                  Este plano não inclui os {conesOffer.complete.bonusCount} bônus especiais e as 4
                  ferramentas extras do PizzaBox Gourmet PRO.
                </p>
                <div className="price-area">
                  <p className="anchor">Pagamento único</p>
                  <p className="price">{formatPrice(conesOffer.basic.price)}</p>
                  <p className="price-sub">Acesso imediato • Material digital</p>
                  <Button variant="purchase" size="purchase" asChild>
                    <a href={conesOffer.checkout.basic}>
                      QUERO O PIZZABOX ESSENCIAL
                      <ArrowRight />
                    </a>
                  </Button>
                </div>
              </article>

              <article className="plan complete">
                <div className="plan-badges-row">
                  <span className="plan-badge">PLANO 02 — PIZZABOX GOURMET PRO</span>
                  <span className="plan-highlight-tag">MAIS COMPLETO • MELHOR CUSTO-BENEFÍCIO</span>
                </div>
                <h3>PIZZABOX GOURMET PRO</h3>
                <p className="plan-description">
                  Para quem deseja não apenas produzir pizzas doces gourmet, mas também organizar
                  seus custos, apresentação, cardápio, divulgação e delivery.
                </p>
                <img
                  className="plan-image plan-image-portrait"
                  src={proKitMockupImg}
                  alt="Mockup completo do Plano 02 PizzaBox Gourmet PRO com produto principal, seis bônus e quatro ferramentas extras"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <p className="plan-sublist-title">Você recebe:</p>
                <ul className="includes">
                  {proPlanBaseItems.map((item, idx) => (
                    <li key={item}>
                      <Check />
                      <span>{idx === 0 ? <strong>{item}</strong> : item}</span>
                    </li>
                  ))}
                </ul>
                <p className="plan-sublist-title">+ 6 BÔNUS ESPECIAIS</p>
                <ul className="includes">
                  {proPlanBonusItems.map((item) => (
                    <li key={item}>
                      <Check />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="plan-sublist-title">+ 4 FERRAMENTAS EXTRAS</p>
                <ul className="includes">
                  {proPlanExtraItems.map((item) => (
                    <li key={item}>
                      <Check />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="price-area">
                  <p className="plan-upgrade-note">
                    Por apenas R$10,00 a mais, você recebe todos os {conesOffer.complete.bonusCount}{" "}
                    bônus especiais e as 4 ferramentas extras!
                  </p>
                  <p className="anchor">Pagamento único</p>
                  <p className="price">{formatPrice(conesOffer.complete.price)}</p>
                  <p className="price-sub">Acesso imediato • Pagamento único • Material digital</p>
                  <Button variant="purchase" size="purchase" asChild>
                    <a href={conesOffer.checkout.complete}>
                      QUERO O PIZZABOX GOURMET PRO
                      <ArrowRight />
                    </a>
                  </Button>
                </div>
              </article>
            </div>
            <p className="micro">
              <BookOpen size={13} /> Material 100% digital. Valores em reais brasileiros (BRL).
            </p>
          </div>
        </section>

        {/* 13 — ACESSO IMEDIATO */}
        <section className="section container">
          <div className="assurance">
            <div className="assurance-icon">
              <ShieldCheck aria-label="Entrega digital após confirmação" />
            </div>
            <p className="eyebrow">ACESSO IMEDIATO</p>
            <h2>Comece a acessar seu PizzaBox Gourmet após a confirmação do pagamento!</h2>
            <p>
              Todo o material é 100% digital e poderá ser acessado pelo celular, tablet ou
              computador. Após a confirmação da compra, você receberá as instruções de acesso
              conforme o sistema de entrega da plataforma. Não haverá envio de produtos físicos. O
              pagamento é único, sem cobranças recorrentes.
            </p>
          </div>
        </section>

        {/* 14 — PERGUNTAS FREQUENTES */}
        <section className="section faq-section container">
          <div className="section-heading">
            <p className="eyebrow">PERGUNTAS FREQUENTES</p>
            <h2>Tiramos as suas dúvidas</h2>
          </div>
          <Accordion type="single" collapsible className="faq-list">
            {faqs.map(([q, a], i) => (
              <AccordionItem value={`faq-${i}`} key={q}>
                <AccordionTrigger>{q}</AccordionTrigger>
                <AccordionContent>
                  <p>{a}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* 15 — CTA FINAL */}
        <section className="pause-band">
          <Heart />
          <h2>Seu próximo campeão de pedidos pode sair do seu próprio forno!</h2>
          <p>
            Você não precisa continuar oferecendo apenas os mesmos sabores de sempre. Com o{" "}
            <strong>PizzaBox Gourmet — Seu Novo Campeão de Pedidos</strong>, você terá mais de{" "}
            {conesOffer.recipeCount} possibilidades de pizzas doces gourmet para escolher, produzir
            e apresentar aos seus clientes. Transforme chocolates famosos em combinações
            irresistíveis, crie novas opções de sobremesas, monte combos diferenciados e dê o
            próximo passo para destacar seu delivery.
          </p>
          <div className="closing-badges">
            <span>+{conesOffer.recipeCount} SABORES GOURMET</span>
            <span>CHOCOLATES FAMOSOS</span>
            <span>FICHAS VISUAIS DE PRODUÇÃO</span>
          </div>
          <p className="closing-highlight">ESCOLHA. PRODUZA. ENCANTE. VENDA.</p>
          <Button variant="purchase" size="purchase" onClick={showPlans}>
            QUERO TURBINAR O CARDÁPIO DA MINHA PIZZARIA
            <ArrowRight />
          </Button>
          <p className="micro">
            Acesso imediato a partir de {formatPrice(conesOffer.basic.price)}. • Pagamento único •
            Material 100% digital.
          </p>
        </section>
      </main>

      {/* 16 — RODAPÉ */}
      <footer>
        <div className="container footer-inner">
          <Brand />
          <div>
            <div className="footer-legal-links">
              <button type="button" onClick={() => setLegalModal("termos")}>
                Termos de uso
              </button>
              <button type="button" onClick={() => setLegalModal("privacidade")}>
                Política de privacidade
              </button>
              <button type="button" onClick={() => setLegalModal("reembolso")}>
                Política de reembolso
              </button>
              <button type="button" onClick={() => setLegalModal("suporte")}>
                Contato e suporte
              </button>
            </div>
            <p>
              © 2026 — PizzaBox Gourmet — Seu Novo Campeão de Pedidos.
              <br />
              Este é um material educacional de produção artesanal e organização comercial. Os
              resultados de vendas e renda variam conforme dedicação, custos, qualidade dos
              produtos, divulgação e condições do mercado. Não existe garantia de faturamento ou
              lucro.
              <br />
              As marcas comerciais mencionadas pertencem aos seus respectivos titulares. Este
              material é independente e não possui afiliação, patrocínio ou parceria oficial com
              essas marcas.
            </p>
          </div>
        </div>
      </footer>

      {legalModal && (
        <div
          className="legal-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={() => setLegalModal(null)}
        >
          <div className="legal-modal" onClick={(e) => e.stopPropagation()}>
            <h3 id="legal-modal-title">{legalCopy[legalModal].title}</h3>
            <p>{legalCopy[legalModal].body}</p>
            <button type="button" className="legal-modal-close" onClick={() => setLegalModal(null)}>
              Fechar
            </button>
          </div>
        </div>
      )}

      {/* BOTÃO FIXO / STICKY */}
      <div className={`sticky-offer ${sticky ? "visible" : ""}`} inert={!sticky}>
        <div className="sticky-inner">
          <div className="sticky-price">
            PizzaBox Essencial<strong>{formatPrice(conesOffer.basic.price)}</strong>
          </div>
          <Button variant="purchase" size="purchase" onClick={showPlans}>
            QUERO O PIZZABOX — A PARTIR DE {formatPrice(conesOffer.basic.price)}
            <ArrowRight />
          </Button>
        </div>
      </div>
    </div>
  );
}
