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
  Gift,
  Heart,
  Layers,
  ListChecks,
  Megaphone,
  Package,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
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
import heroBannerImg from "@/assets/images/cardapio_hero_mockup_1795809845566.jpg";
import mainGuideMockup from "@/assets/images/cardapio_produto_principal_1795809846212.jpg";
import basicPlanImg from "@/assets/images/cardapio_essencial_mockup_1795809847208.jpg";
import completePlanImg from "@/assets/images/cardapio_pro_mockup_1795809847217.jpg";
import commercialMenuImg from "@/assets/images/cardapio_modelo_comercial_1795809847903.jpg";
import inspirationsCollageImg from "@/assets/images/cardapio_inspiracoes_ptbr_1795809848749.jpg";
import flavor01Photo from "@/assets/images/cone_ninho_avela_1795649908812.jpg";
import flavor02Photo from "@/assets/images/cone_morango_trufado_1795649910146.jpg";
import flavor03Photo from "@/assets/images/cone_kinder_bueno_1795649909646.jpg";
import flavor04Photo from "@/assets/images/cone_oreo_branco_1795649910450.jpg";
import flavor05Photo from "@/assets/images/cone_pistache_gourmet_1795649910497.jpg";
import flavor06Photo from "@/assets/images/cone_leite_pacoca_1795649911290.jpg";
import sheet01Ninho from "@/assets/images/cone_ficha_ninho_1795649912875.jpg";
import sheet02Morango from "@/assets/images/cone_ficha_morango_1795649913004.jpg";
import sheet03Kinder from "@/assets/images/cone_ficha_kinder_1795649913690.jpg";
import sheet04Oreo from "@/assets/images/cone_ficha_oreo_1795649914399.jpg";
import sheet05Pistache from "@/assets/images/cone_ficha_pistache_1795649914512.jpg";
import sheet06Pacoca from "@/assets/images/cone_ficha_pacoca_1795649914250.jpg";
import sheetOrganizacao from "@/assets/images/cone_ficha_organizacao_1795650025177.jpg";
import womanOrdersIfood from "@/assets/images/cone_pedidos_ifood_1795811569208.jpg";
import bonus01Img from "@/assets/images/cone_bonus_plano30_1795649916526.jpg";
import bonus02Img from "@/assets/images/cone_bonus_preco_1795650025359.jpg";
import bonus03Img from "@/assets/images/cone_bonus_recheios_1795650027062.jpg";
import bonus04Img from "@/assets/images/cone_bonus_embalagens_1795650025360.jpg";
import bonus05Img from "@/assets/images/cone_bonus_cardapio_1795650027545.jpg";
import bonus06Img from "@/assets/images/cone_bonus_clientes_1795650026899.jpg";
import extrasImg from "@/assets/images/cone_extras_kit_1795650028373.jpg";

export const Route = createFileRoute("/pv2")({
  head: () => ({
    meta: [
      {
        title: "Cardápio Campeão de Pedidos — +100 Sabores de Cones Trufados",
      },
      {
        name: "description",
        content:
          "Descubra mais de 100 sabores gourmet de cones trufados com o Método Cardápio Magnético 4D para diferenciar sua loja de delivery, criar combos atrativos e montar seu cardápio.",
      },
      {
        property: "og:title",
        content: "Cardápio Campeão de Pedidos — +100 Sabores de Cones Trufados",
      },
      {
        property: "og:description",
        content:
          "Descubra mais de 100 sabores gourmet de cones trufados com o Método Cardápio Magnético 4D para diferenciar sua loja de delivery, criar combos atrativos e montar seu cardápio.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Cardápio Campeão de Pedidos — +100 Sabores de Cones Trufados",
      },
      {
        name: "twitter:description",
        content:
          "Descubra mais de 100 sabores gourmet de cones trufados com o Método Cardápio Magnético 4D para diferenciar sua loja de delivery, criar combos atrativos e montar seu cardápio.",
      },
    ],
  }),
  component: Pv2,
});

const heroBenefits = [
  "+100 sabores gourmet para diferenciar sua loja.",
  "Fichas visuais de produção passo a passo.",
  "Recheios supercremosos que despertam desejo.",
  "Combinações premium para valorizar seus produtos.",
  "Estratégias de combos para aumentar o valor dos pedidos.",
  "Cardápio pensado para vendas no delivery.",
  "Produza na sua própria cozinha, mesmo começando do zero.",
];

const featuredFlavors = [
  {
    image: flavor01Photo,
    deliverable: sheet01Ninho,
    title: "01. Ninho com Creme de Avelã",
    detail:
      "Casquinha crocante banhada em chocolate, recheada com creme de leite em pó e uma generosa camada de creme de avelã.",
  },
  {
    image: flavor02Photo,
    deliverable: sheet02Morango,
    title: "02. Morango Trufado",
    detail: "Creme de morango combinado com brigadeiro branco e cobertura de chocolate.",
  },
  {
    image: flavor03Photo,
    deliverable: sheet03Kinder,
    title: "03. Kinder Bueno Gourmet",
    detail: "Creme de avelã, chocolate ao leite e pedaços crocantes de wafer.",
  },
  {
    image: flavor04Photo,
    deliverable: sheet04Oreo,
    title: "04. Oreo com Chocolate Branco",
    detail: "Recheio cremoso de chocolate branco com pedaços de biscoito e finalização crocante.",
  },
  {
    image: flavor05Photo,
    deliverable: sheet05Pistache,
    title: "05. Pistache Gourmet",
    detail: "Recheio cremoso de pistache com chocolate branco e pistaches triturados.",
  },
  {
    image: flavor06Photo,
    deliverable: sheet06Pacoca,
    title: "06. Doce de Leite com Paçoca",
    detail: "Doce de leite cremoso, paçoca e uma deliciosa cobertura de chocolate.",
  },
];

const additionalFlavors = [
  {
    num: "07.",
    title: "Brigadeiro Supremo",
    detail: "Recheio de brigadeiro cremoso com cobertura de chocolate e granulado gourmet.",
    toneClass: "tasting-tone-chocolate",
  },
  {
    num: "08.",
    title: "Prestígio Recheado",
    detail: "Creme de coco combinado com uma generosa cobertura de chocolate.",
    toneClass: "tasting-tone-cocoa",
  },
  {
    num: "09.",
    title: "Maracujá Trufado",
    detail: "Recheio cremoso de maracujá com uma combinação equilibrada de chocolate.",
    toneClass: "tasting-tone-caramel",
  },
  {
    num: "10.",
    title: "Caramelo com Chocolate",
    detail: "Recheio de caramelo cremoso, chocolate e finalização gourmet.",
    toneClass: "tasting-tone-berry",
  },
];

const mechanismSteps = [
  {
    step: "ETAPA 01 — ESCOLHA SEUS PRODUTOS",
    title: "01 — ESCOLHA SEUS PRODUTOS",
    text: "Explore mais de 100 sabores gourmet e selecione quais cones deseja incluir no seu cardápio.",
  },
  {
    step: "ETAPA 02 — PRODUZA",
    title: "02 — SIGA AS FICHAS DE PRODUÇÃO",
    text: "Consulte os ingredientes, quantidades, recheios, montagem e finalização de cada produto de maneira organizada e visual.",
  },
  {
    step: "ETAPA 03 — VENDA",
    title: "03 — MONTE SEU CARDÁPIO E COMECE A VENDER",
    text: "Apresente suas opções aos clientes, divulgue seus produtos e organize suas encomendas.",
  },
];

const sheetElements = [
  {
    icon: Camera,
    title: "Fotografia do produto final",
    text: "Visualize a aparência, as camadas e a apresentação de cada cone.",
  },
  {
    icon: ClipboardList,
    title: "Ingredientes e quantidades",
    text: "Saiba quais ingredientes separar antes de começar a produção.",
  },
  {
    icon: Cookie,
    title: "Preparo das casquinhas",
    text: "Aprenda técnicas de banho e blindagem para ajudar a preservar a crocância.",
  },
  {
    icon: Sparkles,
    title: "Preparo dos recheios",
    text: "Consulte as orientações para preparar cremes, trufas e combinações gourmet.",
  },
  {
    icon: ChefHat,
    title: "Montagem ilustrada",
    text: "Entenda como preencher as casquinhas, organizar as camadas e finalizar cada produto.",
  },
  {
    icon: Layers,
    title: "Coberturas e finalizações",
    text: "Descubra diferentes combinações de chocolates, confeitos e ingredientes especiais.",
  },
  {
    icon: ListChecks,
    title: "Rendimento por produção",
    text: "Organize seus lotes e planeje as quantidades que deseja preparar.",
  },
  {
    icon: ThermometerSnowflake,
    title: "Conservação e armazenamento",
    text: "Consulte orientações de higiene, embalagem e conservação adequadas aos ingredientes utilizados.",
  },
];

const salesFormats = [
  "Cones vendidos individualmente.",
  "Kits de sabores variados.",
  "Encomendas para festas.",
  "Caixas presenteáveis.",
  "Lembrancinhas personalizadas.",
  "Pedidos pelo WhatsApp.",
  "Divulgação pelo Instagram.",
  "Combos para datas comemorativas.",
];

const targetAudience = [
  "Deseja começar a vender doces em casa.",
  "Nunca produziu cones trufados antes.",
  "Precisa complementar sua renda.",
  "Quer montar um cardápio sem desenvolver sabores do zero.",
  "Já vende doces e deseja ampliar suas opções.",
  "Procura produtos gourmet para trabalhar por encomenda.",
  "Quer aprender técnicas de recheio e montagem.",
  "Deseja organizar melhor sua produção.",
  "Quer oferecer produtos com aparência profissional.",
  "Busca uma atividade que possa realizar na própria cozinha.",
  "Deseja ter mais flexibilidade na sua rotina.",
];

const materialPreviews = [
  {
    image: sheet01Ninho,
    title: "Ficha de Produção 001 — Ninho com Creme de Avelã",
    detail: "Casquinha blindada no chocolate, creme de Ninho e camada de avelã",
  },
  {
    image: sheet02Morango,
    title: "Ficha de Produção 002 — Morango Trufado",
    detail: "Creme suave de morango com brigadeiro branco e cobertura",
  },
  {
    image: sheet03Kinder,
    title: "Ficha de Produção 003 — Kinder Bueno Gourmet",
    detail: "Creme de avelã, chocolate ao leite e pedaços crocantes de wafer",
  },
  {
    image: sheet04Oreo,
    title: "Ficha de Produção 004 — Oreo com Chocolate Branco",
    detail: "Recheio cremoso de chocolate branco com pedaços de biscoito",
  },
  {
    image: sheet05Pistache,
    title: "Ficha de Produção 005 — Pistache Gourmet",
    detail: "Creme de pistache com chocolate branco e pistaches triturados",
  },
  {
    image: sheet06Pacoca,
    title: "Ficha de Produção 006 — Doce de Leite com Paçoca",
    detail: "Doce de leite cremoso com paçoca e cobertura de chocolate",
  },
  {
    image: commercialMenuImg,
    title: "Modelo de cardápio comercial",
    detail: "Estrutura organizada por categorias para apresentar sabores e preços",
  },
  {
    image: sheetOrganizacao,
    title: "Guia de organização da produção",
    detail: "Planejamento de lotes, estoque e separação de ingredientes",
  },
];

const mainDeliverables = [
  "+100 sabores gourmet.",
  "Fichas ilustradas de produção.",
  "Combinações clássicas.",
  "Combinações trufadas.",
  "Combinações frutadas.",
  "Combinações premium.",
  "Recheios supercremosos.",
  "Técnicas de blindagem das casquinhas.",
  "Coberturas e finalizações.",
  "Ingredientes e quantidades.",
  "Montagem passo a passo.",
  "Rendimento por produção.",
  "Orientações de conservação.",
  "Modelo básico de cardápio comercial.",
  "Material digital para celular, tablet e computador.",
];

const bonusCards = [
  {
    icon: Calendar,
    image: bonus01Img,
    badge: "BÔNUS 01",
    title: "PLANO DE PRODUÇÃO DOS PRIMEIROS 30 DIAS",
    text: "Um planejamento prático para organizar seus primeiros sabores, ingredientes, testes e lotes de produção.",
    benefits: [
      "Organização dos primeiros dias.",
      "Planejamento de compras.",
      "Seleção dos sabores iniciais.",
      "Organização dos testes.",
      "Preparação dos primeiros lotes.",
    ],
  },
  {
    icon: Calculator,
    image: bonus02Img,
    badge: "BÔNUS 02",
    title: "GUIA DE PRECIFICAÇÃO E LUCRO DOS CONES TRUFADOS",
    text: "Aprenda a calcular seus custos de produção e definir preços de venda considerando seus ingredientes, embalagens, despesas e margem desejada.",
    benefits: [
      "Custo por unidade.",
      "Formação de preço.",
      "Margem de contribuição.",
      "Controle de despesas.",
      "Organização financeira.",
    ],
  },
  {
    icon: Sparkles,
    image: bonus03Img,
    badge: "BÔNUS 03",
    title: "50 RECHEIOS E COBERTURAS PREMIUM",
    text: "Amplie suas possibilidades com recheios especiais, cremes irresistíveis e coberturas gourmet para personalizar seus produtos.",
    benefits: [
      "Recheios cremosos.",
      "Combinações especiais.",
      "Coberturas de chocolate.",
      "Finalizações diferenciadas.",
      "Novas possibilidades de sabores.",
    ],
  },
  {
    icon: Package,
    image: bonus04Img,
    badge: "BÔNUS 04",
    title: "EMBALAGENS E APRESENTAÇÃO QUE DESPERTAM DESEJO",
    text: "Aprenda a valorizar seus cones trufados utilizando embalagens, etiquetas e apresentações que transmitam cuidado e profissionalismo.",
    benefits: [
      "Embalagens individuais.",
      "Kits presenteáveis.",
      "Apresentações para encomendas.",
      "Organização visual.",
      "Ideias para datas comemorativas.",
    ],
  },
  {
    icon: BookmarkCheck,
    image: bonus05Img,
    badge: "BÔNUS 05",
    title: "CARDÁPIOS COMERCIAIS PRONTOS PARA PERSONALIZAR",
    text: "Receba modelos completos e variados de cardápios comerciais para organizar seus sabores, inserir seus preços e apresentar seus produtos aos clientes.",
    benefits: [
      "Modelos variados de cardápio.",
      "Organização por categorias.",
      "Espaços para preços.",
      "Apresentação dos sabores.",
      "Divulgação comercial.",
    ],
  },
  {
    icon: Megaphone,
    image: bonus06Img,
    badge: "BÔNUS 06",
    title: "CLIENTES PARA SEUS CONES TRUFADOS",
    text: "Aprenda estratégias práticas para divulgar seus produtos e buscar seus primeiros clientes.",
    benefits: [
      "Divulgação pelo WhatsApp.",
      "Divulgação nas redes sociais.",
      "Apresentação dos produtos.",
      "Estratégias para encomendas.",
      "Ideias de combos e promoções.",
      "Incentivo à recompra.",
    ],
  },
];

const extraTools = [
  {
    code: "EXTRA 01",
    title: "Lista de Compras Inteligente",
    detail: "Organize os ingredientes, casquinhas, chocolates, recheios e embalagens necessários.",
  },
  {
    code: "EXTRA 02",
    title: "Ficha de Custos por Sabor",
    detail: "Registre os custos de cada produto para auxiliar na definição dos preços.",
  },
  {
    code: "EXTRA 03",
    title: "Checklist de Higiene e Organização",
    detail: "Consulte boas práticas de higiene, manipulação e organização da cozinha.",
  },
  {
    code: "EXTRA 04",
    title: "Controle de Produção e Estoque",
    detail: "Acompanhe os sabores produzidos, quantidades disponíveis e encomendas.",
  },
];

const inspirationHighlights = [
  "Cones gourmet embalados individualmente.",
  "Kits com quatro sabores diferentes.",
  "Caixas presenteáveis.",
  "Cones com etiquetas personalizadas.",
  "Encomendas organizadas sobre uma bancada.",
  "Catálogo de produtos exibido em um celular.",
  "Cones cortados mostrando seus recheios.",
  "Vitrine com diferentes opções de sabores.",
];

const essentialPlanItems = [
  "+100 sabores de cones trufados gourmet.",
  "Fichas visuais de produção.",
  "Ingredientes e quantidades.",
  "Recheios e coberturas.",
  "Técnicas de blindagem.",
  "Montagem passo a passo.",
  "Orientações de rendimento.",
  "Conservação e armazenamento.",
  "Modelo básico de cardápio comercial.",
  "Acesso digital.",
];

const proPlanItems = [
  "Todo o conteúdo do Cardápio Essencial.",
  "+100 sabores gourmet.",
  "Todas as fichas visuais de produção.",
  "Modelo básico de cardápio comercial.",
  "Plano de Produção dos Primeiros 30 Dias.",
  "Guia de Precificação e Lucro.",
  "50 Recheios e Coberturas Premium.",
  "Guia de Embalagens e Apresentação.",
  "Cardápios Comerciais Prontos para Personalizar.",
  "Clientes para Seus Cones Trufados.",
  "Lista de Compras Inteligente.",
  "Ficha de Custos por Sabor.",
  "Checklist de Higiene e Organização.",
  "Controle de Produção e Estoque.",
];

const faqs: Array<[string, string]> = [
  [
    "1. Preciso ter experiência em confeitaria?",
    "Não. As fichas foram organizadas para facilitar a consulta e orientar a produção, inclusive para iniciantes.",
  ],
  [
    "2. O material é apenas um compilado culinário?",
    "Não. O Cardápio Campeão de Pedidos reúne mais de 100 sabores gourmet organizados no Método Cardápio Magnético 4D com fichas visuais de produção, permitindo que você escolha os produtos que deseja preparar e monte seu próprio cardápio comercial.",
  ],
  [
    "3. Preciso comprar equipamentos caros?",
    "O material foi pensado para a produção artesanal. Os utensílios necessários variam conforme o sabor e a técnica utilizada.",
  ],
  [
    "4. Os ingredientes são fáceis de encontrar?",
    "Grande parte dos ingredientes pode ser encontrada em supermercados e lojas de confeitaria. Alguns sabores premium podem exigir ingredientes específicos.",
  ],
  [
    "5. Vou aprender a manter a casquinha crocante?",
    "Sim. O material apresenta técnicas de banho e blindagem que ajudam a preservar a crocância das casquinhas.",
  ],
  [
    "6. Posso utilizar o cardápio para vender meus próprios cones?",
    "Sim. O material foi desenvolvido para auxiliar na seleção de sabores, preparação dos produtos e organização de um cardápio comercial.",
  ],
  [
    "7. Vou aprender a calcular os preços?",
    "O Cardápio Campeão PRO inclui um guia de precificação e fichas de custos para auxiliar nesse processo.",
  ],
  [
    "8. Qual é a diferença entre os planos?",
    "O Cardápio Essencial inclui o produto principal e o modelo básico de cardápio. O Cardápio Campeão PRO inclui também os 6 bônus especiais e as 4 ferramentas extras.",
  ],
  [
    "9. Posso acessar pelo celular?",
    "Sim. O material é digital e pode ser consultado pelo celular, tablet ou computador.",
  ],
  ["10. Preciso pagar mensalidade?", "Não. O pagamento é único."],
  [
    "11. Existe garantia de vendas ou lucro?",
    "Não. Os resultados dependem da qualidade dos produtos, custos, preços, divulgação, demanda local e dedicação de cada pessoa.",
  ],
  [
    "12. Qual é a validade dos cones trufados?",
    "A conservação varia conforme os ingredientes, recheios, condições de higiene, embalagem e armazenamento. Não existe uma validade universal para todos os sabores.",
  ],
];

type LegalTopic = "termos" | "privacidade" | "reembolso" | "suporte";

const legalCopy: Record<LegalTopic, { title: string; body: string }> = {
  termos: {
    title: "Termos de Uso",
    body: "O Cardápio Campeão de Pedidos — +100 Sabores de Cones Trufados é um material digital de uso individual destinado à consulta e apoio à produção artesanal. A aquisição concede acesso pessoal ao conteúdo contratado conforme o plano escolhido, não sendo autorizada a redistribuição ou revenda dos arquivos digitais.",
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
        <Store size={20} />
      </span>
      <span>
        CARDÁPIO CAMPEÃO DE PEDIDOS
        <br />
        CONES TRUFADOS
      </span>
    </div>
  );
}

function Pv2() {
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
    <div className="theme-chocolatier">
      <main>
        {/* 07 — HERO SECTION */}
        <section className="hero container">
          <p className="eyebrow">
            <Sparkles size={14} /> O DIFERENCIAL QUE FALTAVA NA SUA LOJA DE DOCES
          </p>
          <h1>
            <span className="hl-berry">CARDÁPIO CAMPEÃO DE PEDIDOS</span> —{" "}
            <span className="hl-gold">+{conesOffer.recipeCount} SABORES DE CONES TRUFADOS</span>
          </h1>
          <p className="hero-subheadline">
            Enquanto outras lojas disputam clientes pelo menor preço, destaque a sua com um cardápio
            que desperta desejo!
          </p>
          <div className="hero-image">
            <img
              src={heroBannerImg}
              alt="Sistema completo do Cardápio Campeão de Pedidos — +100 Sabores de Cones Trufados exibido em catálogo impresso, tablet, smartphone com ficha técnica e cones gourmet variados"
              fetchPriority="high"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="hero-copy-stack">
            <p>
              Descubra mais de {conesOffer.recipeCount} sabores gourmet de cones trufados para
              transformar sua loja de delivery em uma verdadeira vitrine de produtos irresistíveis,
              aumentar seu diferencial competitivo e criar novas oportunidades de pedidos.
            </p>
            <p>
              Com o Método Cardápio Magnético 4D, você não precisa inventar sabores do zero nem
              oferecer sempre os mesmos produtos que seus concorrentes.
            </p>
            <p>
              Tenha em mãos um catálogo completo de produção e comercialização para construir uma
              loja mais atrativa e buscar melhores margens de lucro.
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
            QUERO TURBINAR O CARDÁPIO DA MINHA LOJA
            <ArrowRight />
          </Button>
          <p className="micro">
            <Smartphone size={13} /> Acesso imediato a partir de{" "}
            {formatPrice(conesOffer.basic.price)}. · Pagamento único • Material digital • Acesse
            pelo celular.
          </p>
        </section>

        {/* 08 — IDENTIFICAÇÃO COM A DOR */}
        <section className="section pain-section">
          <div className="container pain-box">
            <p className="eyebrow">Por onde começar sem complicação</p>
            <div className="section-heading">
              <h2>Quer começar a vender doces, mas não sabe o que colocar no seu cardápio?</h2>
            </div>
            <div className="pain-copy">
              <p>
                Talvez você já tenha pensado em começar a vender doces para complementar sua renda,
                mas acabou desistindo por não saber quais produtos preparar, quais sabores escolher
                ou como organizar sua produção.
              </p>
              <p>
                Pesquisar dezenas de preparos diferentes, testar combinações e descobrir as
                quantidades certas pode tornar o começo muito mais complicado.
              </p>
              <p>
                <strong>
                  Foi pensando nisso que criamos o Cardápio Campeão de Pedidos — +
                  {conesOffer.recipeCount} Sabores de Cones Trufados.
                </strong>
              </p>
              <p>
                Em vez de começar do zero, você terá mais de {conesOffer.recipeCount} possibilidades
                de sabores organizadas em fichas visuais de produção, para escolher os produtos que
                deseja preparar e montar seu próprio cardápio comercial.
              </p>
              <p>
                Você escolhe seus sabores, segue as orientações e começa a construir sua própria
                produção de cones gourmet.
              </p>
            </div>
          </div>
        </section>

        {/* 09 — VITRINE DE SABORES */}
        <section className="section carousel-section">
          <div className="section-heading container">
            <p className="eyebrow">Vitrine comercial do seu cardápio</p>
            <h2>
              Mais de {conesOffer.recipeCount} sabores para transformar seu cardápio em uma
              verdadeira vitrine de desejos!
            </h2>
            <p>
              Descubra algumas das combinações gourmet que você poderá preparar com o seu Cardápio
              Campeão de Pedidos.
            </p>
          </div>
          <div
            className="carousel-window"
            tabIndex={0}
            aria-label="Sabores de cones trufados gourmet e fichas visuais de produção do Cardápio Campeão de Pedidos"
          >
            <div className="recipe-track">
              {[...featuredFlavors, ...featuredFlavors].map((r, i) => (
                <figure
                  className="recipe-card recipe-pair-card"
                  key={`${r.title}-${i}`}
                  aria-hidden={i >= featuredFlavors.length}
                >
                  <div className="recipe-pair">
                    <img
                      className="recipe-pair-photo"
                      src={r.image}
                      alt={i >= featuredFlavors.length ? "" : `Fotografia do sabor ${r.title}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    <img
                      className="recipe-pair-sheet"
                      src={r.deliverable}
                      alt={
                        i >= featuredFlavors.length
                          ? ""
                          : `Ficha visual de produção do sabor ${r.title}`
                      }
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <figcaption>{r.title}</figcaption>
                  <p>{r.detail}</p>
                </figure>
              ))}
            </div>
          </div>

          <div className="tasting-subgrid">
            {additionalFlavors.map((item) => (
              <article className="tasting-card" key={item.title}>
                <div className="tasting-card-head">
                  <span className="tasting-num">SABOR {item.num}</span>
                  <span className={`tasting-tone ${item.toneClass}`} aria-hidden="true">
                    <Cookie size={14} />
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
              no seu Cardápio Campeão de Pedidos!
            </strong>
            <p>
              Você poderá escolher seus favoritos, criar combinações de produtos, montar kits e
              renovar seu cardápio sempre que desejar.
            </p>
          </div>
          <div className="fichas-cta">
            <Button variant="purchase" size="purchase" onClick={showPlans}>
              QUERO ACESSAR OS +{conesOffer.recipeCount} SABORES
              <ArrowRight />
            </Button>
          </div>
        </section>

        {/* 10 — APRESENTAÇÃO DO MECANISMO ÚNICO */}
        <section className="section mechanism-section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">MÉTODO CARDÁPIO MAGNÉTICO 4D</p>
              <h2>Esqueça os livros tradicionais. Conheça o Método Cardápio Magnético 4D!</h2>
              <p>Um sistema simples que conecta escolha de sabores, produção e comercialização.</p>
            </div>
            <div className="mechanism-grid">
              {mechanismSteps.map((m) => (
                <article className="mechanism-card" key={m.title}>
                  <span className="mechanism-step-label">{m.step}</span>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </article>
              ))}
            </div>
            <p className="mechanism-signature">ESCOLHA → PRODUZA → VENDA</p>
            <div className="fichas-cta">
              <Button variant="purchase" size="purchase" onClick={showPlans}>
                QUERO COMEÇAR MEU CARDÁPIO HOJE
                <ArrowRight />
              </Button>
            </div>
          </div>
        </section>

        {/* 11 — POR DENTRO DE CADA FICHA */}
        <section className="section fichas-section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Organização passo a passo</p>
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

        {/* 12 — SEÇÃO DE OPORTUNIDADE COMERCIAL */}
        <section className="section opportunity-section">
          <div className="container opportunity-grid">
            <div className="opportunity-media">
              <img
                src={womanOrdersIfood}
                alt="Confeiteira sorrindo em sua cozinha doméstica recebendo novo pedido de cones trufados gourmet pelo aplicativo iFood no celular ao lado de cones embalados e sacolas para entrega"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="target-content">
              <p className="eyebrow">Oportunidade comercial em casa</p>
              <h2>Sua cozinha pode ser o ponto de partida para uma nova fonte de renda!</h2>
              <p className="deliverable-lead">
                Imagine ter um cardápio repleto de cones trufados com sabores irresistíveis,
                recheios generosos e apresentações que despertam desejo antes mesmo da primeira
                mordida.
              </p>
              <p className="deliverable-lead">
                Você poderá oferecer seus produtos para amigos, familiares, vizinhos, colegas de
                trabalho e clientes da sua região, trabalhando com diferentes formatos de
                comercialização:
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
                O Cardápio Campeão de Pedidos foi desenvolvido para ajudar você a organizar suas
                possibilidades de produção e destacar sua loja.
              </p>
              <div className="opportunity-cta">
                <Button variant="purchase" size="purchase" onClick={showPlans}>
                  QUERO TURBINAR O CARDÁPIO DA MINHA LOJA
                  <ArrowRight />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* 13 — PARA QUEM É ESTE MATERIAL? */}
        <section className="section fichas-section">
          <div className="container pain-box">
            <p className="eyebrow">Perfil ideal</p>
            <div className="section-heading">
              <h2>O Cardápio Campeão de Pedidos é para você que...</h2>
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
              Você não precisa dominar a confeitaria para começar a aprender. O material foi
              organizado para facilitar a consulta e a produção, inclusive para iniciantes.
            </p>
          </div>
        </section>

        {/* 14 — PRÉVIA DO MATERIAL */}
        <section className="section carousel-section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Prévia do sistema</p>
              <h2>Veja como é o seu Cardápio Campeão de Pedidos por dentro!</h2>
              <p>
                Um catálogo visual, organizado e desenvolvido para facilitar sua rotina de produção.
              </p>
            </div>
            <div className="material-gallery-grid" tabIndex={0}>
              {materialPreviews.map((m) => (
                <figure className="material-gallery-card" key={m.title}>
                  <img src={m.image} alt={m.title} loading="lazy" referrerPolicy="no-referrer" />
                  <figcaption>{m.title}</figcaption>
                  <p>{m.detail}</p>
                </figure>
              ))}
            </div>
            <p className="example-note">
              Prévia ilustrativa da organização visual das fichas de produção, modelo de cardápio e
              guia de organização.
            </p>
          </div>
        </section>

        {/* 15, 16, 17 — PRODUTO PRINCIPAL, 6 BÔNUS PRO E 4 FERRAMENTAS EXTRAS */}
        <section className="section deliverables-section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Conteúdo completo do acesso</p>
              <h2>Tudo o que você vai receber ao acessar o Cardápio Campeão de Pedidos</h2>
            </div>

            <div className="deliverable-main-card">
              <div className="deliverable-main-media">
                <img
                  src={mainGuideMockup}
                  alt="Mockup do produto principal Cardápio Campeão de Pedidos — +100 Sabores de Cones Trufados com catálogo, tablet e fichas de produção"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="deliverable-main-info">
                <span className="deliverable-tag">INCLUÍDO NOS DOIS PLANOS</span>
                <h3>
                  CARDÁPIO CAMPEÃO DE PEDIDOS — +{conesOffer.recipeCount} SABORES DE CONES TRUFADOS
                </h3>
                <p className="deliverable-lead">
                  Um catálogo digital completo com mais de {conesOffer.recipeCount} combinações
                  gourmet e fichas visuais de produção para ajudar você a montar seu próprio
                  cardápio de cones trufados.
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
                <Gift size={13} /> EXCLUSIVOS DO CARDÁPIO CAMPEÃO PRO (
                {conesOffer.complete.bonusCount} BÔNUS ESPECIAIS)
              </span>
              <h3>E para ajudar você a ir além da produção, preparei 6 bônus especiais!</h3>
            </div>

            <div className="deliverables-grid">
              {bonusCards.map(({ icon: Icon, image, badge, title, text, benefits }) => (
                <article className="deliverable-card" key={badge}>
                  <img
                    className="deliverable-mockup"
                    src={image}
                    alt={`Mockup do ${badge}: ${title}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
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
                QUERO O CARDÁPIO CAMPEÃO PRO
                <ArrowRight />
              </Button>
            </div>

            <div className="deliverables-extras-card deliverables-extras-spaced">
              <div className="deliverables-extras-media">
                <img
                  src={extrasImg}
                  alt="Mockup conjunto das 4 ferramentas extras: Lista de Compras Inteligente, Ficha de Custos por Sabor, Checklist de Higiene e Organização e Controle de Produção e Estoque"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="deliverables-extras-info">
                <span className="deliverable-tag bonus-tag">
                  <ListChecks size={13} /> 4 FERRAMENTAS EXTRAS DO PLANO PRO
                </span>
                <h3>Você ainda recebe 4 ferramentas para organizar sua produção!</h3>
                <ul className="extras-numbered-list">
                  {extraTools.map((extra) => (
                    <li key={extra.code}>
                      <Check />
                      <div>
                        <strong>
                          {extra.code} — {extra.title}
                        </strong>
                        <span>{extra.detail}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 18 — SEÇÃO DE QUEBRA DE OBJEÇÕES */}
        <section className="objection-band">
          <div className="container">
            <div className="objection-card">
              <p className="eyebrow">
                <Compass size={14} /> Sem barreiras para começar
              </p>
              <h2>Você não precisa começar grande. Precisa começar com direção.</h2>
              <p>
                Muitas pessoas acreditam que precisam de uma confeitaria profissional, equipamentos
                caros ou dezenas de cursos para começar a produzir doces gourmet.
              </p>
              <p>
                Com o Cardápio Campeão de Pedidos, você poderá consultar os sabores disponíveis,
                escolher suas primeiras opções e organizar uma produção compatível com sua
                realidade.
              </p>
              <p>
                Comece testando pequenas quantidades, conheça seus custos, aperfeiçoe a apresentação
                dos produtos e aumente sua variedade conforme ganhar experiência. O material foi
                pensado para ajudar você a desenvolver essa jornada de forma organizada.
              </p>
            </div>
          </div>
        </section>

        {/* 19 — INSPIRAÇÕES DE PRODUÇÃO E VENDAS */}
        <section className="section social-proof-section">
          <div className="container">
            <div className="section-heading social-proof-heading">
              <p className="eyebrow">Inspirações de apresentação</p>
              <h2>Imagine seus próprios cones trufados prontos para encantar clientes!</h2>
            </div>
            <div className="social-proof-visual social-proof-visual-full">
              <img
                src={inspirationsCollageImg}
                alt="Galeria ilustrativa com cones gourmet embalados individualmente, kits de sabores, caixas presenteáveis, etiquetas personalizadas, encomendas em bancada, catálogo no celular e cones cortados"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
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
              Fotografias utilizadas apenas como inspiração de apresentação e organização visual de
              encomendas.
            </p>
          </div>
        </section>

        {/* 20, 21, 22 — OFERTA, ANCORAGEM E PLANOS */}
        <section className="section offer-section" ref={plansRef} id="planos">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">ESCOLHA. PRODUZA. VENDA.</p>
              <h2>
                Quanto custaria desenvolver mais de {conesOffer.recipeCount} sabores por conta
                própria?
              </h2>
              <p>
                Pesquisar combinações, comprar ingredientes para testes, organizar quantidades,
                desenvolver apresentações e montar um cardápio pode exigir tempo e dedicação. Com o
                Cardápio Campeão de Pedidos, você terá um material organizado para consultar
                diferentes sabores e suas respectivas orientações de produção sempre que precisar —
                através de um pagamento único, sem mensalidades.
              </p>
            </div>

            <div className="plans">
              <article className="plan">
                <span className="plan-badge">PLANO 01 · CARDÁPIO ESSENCIAL</span>
                <h3>CARDÁPIO ESSENCIAL</h3>
                <p className="plan-description">
                  Ideal para quem deseja começar a produzir cones trufados e montar suas primeiras
                  opções de sabores.
                </p>
                <img
                  className="plan-image plan-image-portrait"
                  src={basicPlanImg}
                  alt="Mockup do Plano 01 Cardápio Essencial com +100 sabores de cones trufados, fichas visuais e modelo básico de cardápio"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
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
                  ferramentas extras do Cardápio Campeão PRO.
                </p>
                <div className="price-area">
                  <p className="anchor">Pagamento único</p>
                  <p className="price">{formatPrice(conesOffer.basic.price)}</p>
                  <p className="price-sub">Acesso imediato · Material digital</p>
                  <Button variant="purchase" size="purchase" asChild>
                    <a href={conesOffer.checkout.basic}>
                      QUERO O CARDÁPIO ESSENCIAL
                      <ArrowRight />
                    </a>
                  </Button>
                </div>
              </article>

              <article className="plan complete">
                <div className="plan-badges-row">
                  <span className="plan-badge">PLANO 02 · CARDÁPIO CAMPEÃO PRO</span>
                  <span className="plan-highlight-tag">MAIS COMPLETO · MELHOR CUSTO-BENEFÍCIO</span>
                </div>
                <h3>CARDÁPIO CAMPEÃO PRO</h3>
                <p className="plan-description">
                  Para quem deseja não apenas produzir cones trufados gourmet, mas também organizar
                  seus custos, apresentação, cardápio e divulgação.
                </p>
                <img
                  className="plan-image plan-image-portrait"
                  src={completePlanImg}
                  alt="Mockup do Plano 02 Cardápio Campeão PRO com +100 sabores gourmet, 6 bônus especiais e 4 ferramentas extras"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <ul className="includes">
                  {proPlanItems.map((item, idx) => (
                    <li key={item}>
                      <Check />
                      <span>{idx === 0 ? <strong>{item}</strong> : item}</span>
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
                  <p className="price-sub">Acesso imediato • Pagamento único • Material digital.</p>
                  <Button variant="purchase" size="purchase" asChild>
                    <a href={conesOffer.checkout.complete}>
                      QUERO O CARDÁPIO CAMPEÃO PRO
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

        {/* 23 — COMO VOCÊ RECEBERÁ O MATERIAL */}
        <section className="section container">
          <div className="assurance">
            <div className="assurance-icon">
              <ShieldCheck aria-label="Entrega digital após confirmação" />
            </div>
            <h2>
              Comece a acessar seu Cardápio Campeão de Pedidos após a confirmação do pagamento
            </h2>
            <p>
              Todo o material é 100% digital e poderá ser acessado pelo celular, tablet ou
              computador. Após a confirmação da compra, você receberá as instruções de acesso
              conforme o sistema de entrega da plataforma. Não haverá envio de produtos físicos. O
              pagamento é único, sem cobranças recorrentes.
            </p>
          </div>
        </section>

        {/* 24 — PERGUNTAS FREQUENTES */}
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

        {/* 25 — CTA FINAL */}
        <section className="pause-band">
          <Heart />
          <h2>Seu próximo cardápio de sucesso pode começar na sua própria cozinha!</h2>
          <p>
            Você não precisa criar todos os sabores do zero. Com o Cardápio Campeão de Pedidos — +
            {conesOffer.recipeCount} Sabores de Cones Trufados, você terá mais de{" "}
            {conesOffer.recipeCount} possibilidades gourmet para escolher, produzir e apresentar aos
            seus clientes. Comece com os sabores que mais combinam com sua realidade, organize sua
            produção e dê o primeiro passo para destacar sua loja de doces artesanais.
          </p>
          <p className="closing-highlight">
            +{conesOffer.recipeCount} SABORES · ESCOLHA. PRODUZA. VENDA.
          </p>
          <Button variant="purchase" size="purchase" onClick={showPlans}>
            QUERO TURBINAR O CARDÁPIO DA MINHA LOJA
            <ArrowRight />
          </Button>
          <p className="micro">
            Acesso imediato a partir de {formatPrice(conesOffer.basic.price)}. • Pagamento único.
          </p>
        </section>
      </main>

      {/* 26 — RODAPÉ */}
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
              © 2026 — Cardápio Campeão de Pedidos — +{conesOffer.recipeCount} Sabores de Cones
              Trufados.
              <br />
              Este é um material educacional de produção artesanal e organização comercial. Os
              resultados de vendas e renda variam conforme dedicação, custos, qualidade dos
              produtos, divulgação e condições do mercado. Não existe garantia de faturamento ou
              lucro.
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

      {/* 28 — BOTÃO FIXO MOBILE / STICKY */}
      <div className={`sticky-offer ${sticky ? "visible" : ""}`} inert={!sticky}>
        <div className="sticky-inner">
          <div className="sticky-price">
            Cardápio Essencial<strong>{formatPrice(conesOffer.basic.price)}</strong>
          </div>
          <Button variant="purchase" size="purchase" onClick={showPlans}>
            QUERO MEU CARDÁPIO — A PARTIR DE {formatPrice(conesOffer.basic.price)}
            <ArrowRight />
          </Button>
        </div>
      </div>
    </div>
  );
}
