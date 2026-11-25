import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BookmarkCheck,
  BookOpen,
  Calculator,
  Calendar,
  Check,
  ChefHat,
  ClipboardList,
  Clock3,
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
import heroBannerImg from "@/assets/images/cone_hero_banner_1795649908305.jpg";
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
import womanPrep from "@/assets/images/cone_mulher_preparo_1795650007044.jpg";
import mainGuideMockup from "@/assets/images/cone_deliverable_main_1795650024992.jpg";
import bonus01Img from "@/assets/images/cone_bonus_plano30_1795649916526.jpg";
import bonus02Img from "@/assets/images/cone_bonus_preco_1795650025359.jpg";
import bonus03Img from "@/assets/images/cone_bonus_recheios_1795650027062.jpg";
import bonus04Img from "@/assets/images/cone_bonus_embalagens_1795650025360.jpg";
import bonus05Img from "@/assets/images/cone_bonus_cardapio_1795650027545.jpg";
import bonus06Img from "@/assets/images/cone_bonus_clientes_1795650026899.jpg";
import extrasImg from "@/assets/images/cone_extras_kit_1795650028373.jpg";
import step01Img from "@/assets/images/cone_passo_escolher_1795650099386.jpg";
import step02Img from "@/assets/images/cone_passo_rechear_1795650098871.jpg";
import step03Img from "@/assets/images/cone_passo_embalar_1795650100242.jpg";
import inspirationsCollageImg from "@/assets/images/cone_inspiracoes_collage_1795650066680.jpg";
import basicPlanImg from "@/assets/images/cone_plano_basico_1795650028238.jpg";
import completePlanImg from "@/assets/images/cone_plano_completo_1795650006711.jpg";

export const Route = createFileRoute("/pv2")({
  head: () => ({
    meta: [
      {
        title: "+100 Receitas Ilustradas de Cones Trufados Recheados | Para Fazer e Vender",
      },
      {
        name: "description",
        content:
          "Aprenda a preparar cones trufados recheados com casquinhas crocantes e recheios supercremosos. Guia Básico R$19,90 e Kit Completo R$29,90.",
      },
      {
        property: "og:title",
        content: "+100 Receitas Ilustradas de Cones Trufados Recheados | Para Fazer e Vender",
      },
      {
        property: "og:description",
        content:
          "Aprenda a preparar cones trufados recheados com casquinhas crocantes e recheios supercremosos. Guia Básico R$19,90 e Kit Completo R$29,90.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "+100 Receitas Ilustradas de Cones Trufados Recheados | Para Fazer e Vender",
      },
      {
        name: "twitter:description",
        content:
          "Aprenda a preparar cones trufados recheados com casquinhas crocantes e recheios supercremosos. Guia Básico R$19,90 e Kit Completo R$29,90.",
      },
    ],
  }),
  component: Pv2,
});

const flavors = [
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
    detail:
      "Uma combinação irresistível de creme de morango, brigadeiro branco e cobertura de chocolate.",
  },
  {
    image: flavor03Photo,
    deliverable: sheet03Kinder,
    title: "03. Kinder Bueno Gourmet",
    detail: "Cone recheado com creme de avelã, chocolate ao leite e pedaços crocantes de wafer.",
  },
  {
    image: flavor04Photo,
    deliverable: sheet04Oreo,
    title: "04. Oreo com Chocolate Branco",
    detail:
      "Recheio supercremoso de chocolate branco com pedaços de biscoito Oreo e finalização crocante.",
  },
  {
    image: flavor05Photo,
    deliverable: sheet05Pistache,
    title: "05. Pistache Gourmet",
    detail:
      "Creme de pistache, casquinha banhada em chocolate branco e finalização com pistaches triturados.",
  },
  {
    image: flavor06Photo,
    deliverable: sheet06Pacoca,
    title: "06. Doce de Leite com Paçoca",
    detail:
      "Recheio generoso de doce de leite cremoso combinado com paçoca e cobertura de chocolate.",
  },
];

const materialPreviews = [
  {
    image: sheet01Ninho,
    title: "Receita 001 — Cone Trufado de Ninho com Creme de Avelã",
    detail: "Casquinha blindada no chocolate, creme de Ninho e camada generosa de avelã",
  },
  {
    image: sheet02Morango,
    title: "Receita 002 — Cone Trufado de Morango",
    detail: "Creme suave de morango com brigadeiro branco e cobertura de chocolate",
  },
  {
    image: sheet03Kinder,
    title: "Receita 003 — Cone Trufado de Kinder Bueno",
    detail: "Creme de avelã com chocolate ao leite e pedaços crocantes de wafer",
  },
  {
    image: sheetOrganizacao,
    title: "Guia de Organização — Produção e Ingredientes",
    detail: "Lista de compras, higiene e controle simples por lote",
  },
];

const recipeFeatures = [
  {
    icon: ClipboardList,
    title: "Ingredientes e quantidades",
    text: "Orientações organizadas para facilitar a separação dos ingredientes e o preparo de cada receita.",
  },
  {
    icon: Cookie,
    title: "Preparo das casquinhas",
    text: "Aprenda a banhar e proteger a casquinha por dentro e por fora para manter a crocância por mais tempo.",
  },
  {
    icon: Sparkles,
    title: "Recheios supercremosos",
    text: "Receitas e combinações equilibradas de trufas, mousses e cremes para deixar cada cone irresistível.",
  },
  {
    icon: ChefHat,
    title: "Montagem passo a passo",
    text: "Veja como preencher em camadas, equilibrar o recheio e selar a base com acabamento limpo.",
  },
  {
    icon: Layers,
    title: "Coberturas e decoração",
    text: "Sugestões de banhos de chocolate, confeitos, castanhas e toques gourmet que valorizam o visual.",
  },
  {
    icon: ListChecks,
    title: "Rendimento e organização",
    text: "Informações de apoio para você planejar seus lotes com mais clareza e aproveitar melhor os ingredientes.",
  },
  {
    icon: ThermometerSnowflake,
    title: "Conservação e armazenamento",
    text: "Dicas práticas para embalar, guardar e preservar a textura crocante e a cremosidade dos seus cones.",
  },
];

const targetDesires = [
  "Aprender a fazer cones trufados recheados mesmo começando do zero",
  "Descobrir como banhar e blindar as casquinhas para mantê-las crocantes por mais tempo",
  "Ter receitas ilustradas, organizadas e fáceis de consultar sempre que precisar",
  "Preparar sobremesas gourmet especiais para surpreender a família e os amigos",
  "Explorar recheios supercremosos, coberturas de chocolate e combinações irresistíveis",
  "Montar um cardápio variado com sabores clássicos, trufados e especiais",
  "Produzir em casa o ano inteiro sem depender apenas de épocas específicas",
  "Caprichar nas embalagens e na apresentação visual de cada cone trufado",
  "Aprender a calcular custos de ingredientes e definir preços com mais clareza",
  "Conhecer formas práticas de divulgar seus cones para vizinhos, amigos e redes sociais",
  "Transformar casquinhas crocantes em uma oportunidade real de renda extra em casa",
];

const mainProductItems = [
  "+100 Receitas Ilustradas de Cones Trufados Recheados",
  "Combinações clássicas, trufadas, frutadas e gourmet",
  "Recheios supercremosos e equilibrados passo a passo",
  "Orientações para banhar e manter casquinhas crocantes",
  "Ideias de coberturas, confeitos e finalizações especiais",
  "Passo a passo ilustrado e simples para iniciantes",
  "Lista organizada de ingredientes e quantidades por receita",
  "Sugestões de montagem e rendimento por produção",
  "Dicas de conservação e armazenamento seguro",
  "Material 100% digital para celular, tablet ou computador",
];

const bonusCards = [
  {
    icon: Calendar,
    image: bonus01Img,
    badge: "BÔNUS 01",
    title: "Plano de Produção dos Primeiros 30 Dias de Cones Trufados",
    text: "Um cronograma prático para organizar os sabores e dar os primeiros passos na produção.",
  },
  {
    icon: Calculator,
    image: bonus02Img,
    badge: "BÔNUS 02",
    title: "Guia de Preço do Cone Trufado",
    text: "Aprenda de forma simples como calcular seus ingredientes e definir preços com mais confiança.",
  },
  {
    icon: Sparkles,
    image: bonus03Img,
    badge: "BÔNUS 03",
    title: "50 Recheios e Coberturas Premium",
    text: "Receitas extras de recheios cremosos e banhos de chocolate para valorizar seus cones.",
  },
  {
    icon: Package,
    image: bonus04Img,
    badge: "BÔNUS 04",
    title: "Embalagens e Apresentação dos Cones Trufados",
    text: "Ideias simples de embalagens e cuidados visuais para deixar seus cones com aparência irresistível.",
  },
  {
    icon: BookmarkCheck,
    image: bonus05Img,
    badge: "BÔNUS 05",
    title: "Cardápio de Cones Trufados Pronto para Personalizar",
    text: "Modelos de cardápio para organizar seus sabores e apresentar suas opções aos clientes.",
  },
  {
    icon: Megaphone,
    image: bonus06Img,
    badge: "BÔNUS 06",
    title: "Como Conseguir Clientes para Seus Cones Trufados",
    text: "Estratégias simples para divulgar seus cones para vizinhos, amigos, redes sociais e clientes próximos.",
  },
];

const extrasItems = [
  {
    code: "EXTRA 01",
    title: "Lista de Compras para Produção",
    detail: "Organize ingredientes, casquinhas e embalagens antes de ir às compras.",
  },
  {
    code: "EXTRA 02",
    title: "Ficha de Custos por Sabor",
    detail: "Registre o gasto exato por receita e acompanhe o custo de cada cone.",
  },
  {
    code: "EXTRA 03",
    title: "Checklist de Higiene e Organização",
    detail: "Boas práticas diárias de bancada, utensílios e preparo seguro em casa.",
  },
  {
    code: "EXTRA 04",
    title: "Controle de Produção e Estoque",
    detail: "Acompanhe quantidades produzidas, sabores disponíveis e pedidos em aberto.",
  },
];

const inspirationBullets = [
  "Cones embalados individualmente com saquinhos transparentes, fitas e etiquetas artesanais",
  "Caixas presenteáveis para kits com sabores variados e datas comemorativas",
  "Combinações visuais com confeitos, castanhas e fios de chocolate que despertam desejo",
  "Ideias de apresentação para vitrines, encomendas, festas e lembranças",
  "Sugestões de fotos simples com celular para divulgar seu cardápio nas redes sociais",
  "Padronização de tamanho, peso e acabamento para encantar já na primeira mordida",
];

const basicPlanItems = [
  "+100 Receitas Ilustradas de Cones Trufados Recheados",
  "Orientações para casquinhas crocantes e blindagem",
  "Recheios supercremosos e combinações gourmet",
  "Sugestões de coberturas e finalizações",
  "Passo a passo ilustrado para iniciantes",
  "Material digital para celular, tablet ou computador",
];

const completeBonusNames = [
  "Plano de Produção dos Primeiros 30 Dias de Cones Trufados",
  "Guia de Preço do Cone Trufado",
  "50 Recheios e Coberturas Premium",
  "Embalagens e Apresentação dos Cones Trufados",
  "Cardápio de Cones Trufados Pronto para Personalizar",
  "Como Conseguir Clientes para Seus Cones Trufados",
];

const faqs: Array<[string, string]> = [
  [
    "1. Preciso ter experiência para fazer os cones trufados?",
    "Não. O material foi organizado com explicações claras e passo a passo simples para ajudar desde quem nunca preparou um cone trufado em casa até quem já trabalha com doces e quer ampliar o cardápio.",
  ],
  [
    "2. Preciso de equipamentos caros para começar?",
    "Não. Você pode iniciar com itens comuns que já tem na cozinha, como tigelas para derreter chocolate, espátula ou pincel culinário, colheres e sacos de confeitar simples.",
  ],
  [
    "3. Como evitar que a casquinha murche ou fique mole?",
    "No guia você aprende orientações práticas de preparo e blindagem da casquinha com chocolate, ajudando a proteger a textura crocante por mais tempo após o recheio.",
  ],
  [
    "4. Os ingredientes são fáceis de encontrar?",
    "Sim. As receitas usam ingredientes populares de supermercado e lojas de confeitaria, como chocolate, creme de leite, leite condensado, leite em pó, biscoitos, frutas e pastas saborizadas.",
  ],
  [
    "5. Os cones trufados podem ser produzidos o ano inteiro?",
    "Sim. Por não dependerem exclusivamente de uma estação quente, os cones trufados são uma excelente opção de doce para preparar, presentear e vender em qualquer época do ano.",
  ],
  [
    "6. Vou conseguir vender os cones trufados?",
    "O material reúne ideias de receitas, apresentação e divulgação para quem deseja produzir para vender. Os resultados de vendas dependem da sua dedicação, da execução das receitas, da divulgação e da demanda da sua região — não existe garantia de faturamento ou lucro.",
  ],
  [
    "7. O material ensina a calcular custos e preços?",
    "Sim, no Kit Completo você recebe o Bônus 02 (Guia de Preço do Cone Trufado) e a Ficha de Custos por Sabor para calcular seus ingredientes e definir preços com mais clareza.",
  ],
  [
    "8. Como vou receber o guia? É livro impresso?",
    "É um material 100% digital (não há envio físico pelos Correios). Assim que o pagamento for confirmado, você recebe as instruções para acessar seu conteúdo diretamente no celular, tablet ou computador.",
  ],
  [
    "9. Qual é a diferença entre o Guia Básico e o Kit Completo?",
    `O Guia Básico (${formatPrice(conesOffer.basic.price)}) entrega o material principal com +${conesOffer.recipeCount} receitas ilustradas de cones trufados recheados. Já o Kit Completo (${formatPrice(conesOffer.complete.price)}) inclui todo o Guia Básico e adiciona os ${conesOffer.complete.bonusCount} bônus especiais e os 4 materiais extras de planejamento, custos e higiene.`,
  ],
  [
    "10. Serve para quem quer fazer apenas para a família?",
    "Com certeza. Muitas pessoas usam as receitas para preparar sobremesas especiais em casa para filhos, familiares, festas e reuniões de fim de semana.",
  ],
  [
    "11. Qual é a validade e conservação sugerida?",
    "O guia traz orientações práticas de armazenamento e embalagem para preservar o frescor e a crocância conforme o tipo de recheio escolhido (como frutas frescas ou cremes trufados).",
  ],
  [
    "12. Posso acessar pelo celular e o pagamento é único?",
    "Sim, o acesso funciona no celular, tablet ou computador. Todos os valores são em reais brasileiros (BRL) com pagamento único, sem mensalidades ou cobranças recorrentes.",
  ],
];

function Brand() {
  return (
    <div className="brand">
      <span className="brand-icon">
        <Cookie size={20} />
      </span>
      <span>
        RECEITAS ILUSTRADAS DE
        <br />
        CONES TRUFADOS RECHEADOS
      </span>
    </div>
  );
}

function Pv2() {
  const plansRef = useRef<HTMLElement>(null);
  const [sticky, setSticky] = useState(false);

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
    <div className="theme-gelateria">
      <main>
        <section className="hero container">
          <p className="eyebrow">
            <Sparkles size={14} /> +{conesOffer.recipeCount} RECEITAS ILUSTRADAS DE CONES TRUFADOS
            RECHEADOS
          </p>
          <h1>
            Acesse as +{conesOffer.recipeCount} Receitas Ilustradas de{" "}
            <span className="hl-berry">Cones Trufados Recheados</span> e descubra como transformar
            casquinhas crocantes em uma deliciosa oportunidade de{" "}
            <span className="hl-pistache">renda extra</span>!
          </h1>
          <div className="hero-image">
            <img
              src={heroBannerImg}
              alt="Mockup do guia digital +100 Receitas Ilustradas de Cones Trufados Recheados em tablet, celular e ficha impressa rodeado por cones recheados gourmet"
              fetchPriority="high"
              referrerPolicy="no-referrer"
            />
            <span className="image-tag">
              <Heart size={14} /> Torne o seu começo na venda de cones trufados mais fácil e rápido,
              mesmo sem experiência, com receitas ilustradas passo a passo, recheios supercremosos e
              combinações irresistíveis.
            </span>
          </div>
          <p className="hero-copy">
            Descubra mais de {conesOffer.recipeCount} receitas ilustradas de cones trufados
            recheados, com casquinhas crocantes, recheios generosos, coberturas de chocolate e
            combinações gourmet para preparar em casa, mesmo que você nunca tenha feito um cone
            trufado antes. Transforme ingredientes simples em sobremesas especiais para sua família
            ou comece a vender e conquistar seus primeiros clientes.
          </p>
          <div className="hero-bullets">
            {[
              `Mais de ${conesOffer.recipeCount} receitas e combinações gourmet.`,
              "Recheios supercremosos e coberturas irresistíveis.",
              "Casquinhas crocantes banhadas em chocolate.",
              "Possibilidade de produção em casa durante o ano inteiro.",
              "Passo a passo simples para iniciantes.",
            ].map((t) => (
              <span key={t}>
                <Check />
                {t}
              </span>
            ))}
          </div>
          <Button variant="purchase" size="purchase" onClick={showPlans}>
            QUERO AS 100 RECEITAS DE CONES TRUFADOS
            <ArrowRight />
          </Button>
          <p className="micro">
            <Smartphone size={13} /> Guia digital · Acesso a partir de{" "}
            {formatPrice(conesOffer.basic.price)}
          </p>
        </section>

        <section className="section carousel-section">
          <div className="section-heading container">
            <p className="eyebrow">Sabores que dão vontade de experimentar todos!</p>
            <h2>Muito mais variedade para o seu cardápio!</h2>
            <p>
              Imagine preparar cones trufados com recheios generosos, casquinhas crocantes,
              chocolate delicioso e sabores que chamam atenção antes mesmo da primeira mordida.
              Conheça algumas das combinações que inspiram este guia:
            </p>
          </div>
          <div
            className="carousel-window"
            tabIndex={0}
            aria-label="Sugestões de sabores de cones trufados recheados e fichas ilustradas do guia"
          >
            <div className="recipe-track">
              {[...flavors, ...flavors].map((r, i) => (
                <figure
                  className="recipe-card recipe-pair-card"
                  key={`${r.title}-${i}`}
                  aria-hidden={i >= flavors.length}
                >
                  <div className="recipe-pair">
                    <img
                      className="recipe-pair-photo"
                      src={r.image}
                      alt={i >= flavors.length ? "" : `Foto ilustrativa do sabor: ${r.title}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    <img
                      className="recipe-pair-sheet"
                      src={r.deliverable}
                      alt={i >= flavors.length ? "" : `Ficha ilustrada da receita: ${r.title}`}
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
          <div className="carousel-summary">
            <strong>E essas são apenas algumas das possibilidades!</strong>
            <p>
              Com mais de {conesOffer.recipeCount} receitas, você terá diferentes opções para
              experimentar, criar seu cardápio e surpreender seus clientes.
            </p>
          </div>
          <p className="example-note">Fotografias ilustrativas das sugestões de sabores.</p>
        </section>

        <section className="section fichas-section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Por dentro de cada receita</p>
              <h2>
                Tudo explicado, passo a passo e com fichas ilustradas, para você preparar seus cones
                trufados com mais segurança.
              </h2>
              <p>
                Chega de tentar adivinhar quantidades, procurar vídeos diferentes ou ficar na dúvida
                sobre como preparar um recheio ou manter a casquinha crocante. Com o material, você
                poderá consultar:
              </p>
            </div>
            <div className="fichas-grid fichas-grid-seven">
              {recipeFeatures.map(({ icon: Icon, title, text }) => (
                <article className="ficha-card" key={title}>
                  <span className="ficha-icon">
                    <Icon size={20} />
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
            <div className="fichas-cta">
              <Button variant="purchase" size="purchase" onClick={showPlans}>
                QUERO AS 100 RECEITAS DE CONES TRUFADOS
                <ArrowRight />
              </Button>
            </div>
          </div>
        </section>

        <section className="urgency-section">
          <div className="container">
            <div className="urgency-box">
              <p className="urgency-badge">
                <Clock3 size={14} /> ACESSO IMEDIATO · PAGAMENTO ÚNICO
              </p>
              <h2>Comece a transformar casquinhas simples em cones trufados irresistíveis!</h2>
              <p className="urgency-copy">
                Acesse o guia digital por <strong>{formatPrice(conesOffer.basic.price)}</strong> no
                Plano Básico ou garanta o Kit Completo com os{" "}
                <strong>{conesOffer.complete.bonusCount} bônus especiais</strong> por apenas{" "}
                <strong>{formatPrice(conesOffer.complete.price)}</strong>. Aprenda a preparar doces
                gourmet com recheios generosos e apresentações que despertam desejo.
              </p>
              <Button variant="purchase" size="purchase" onClick={showPlans}>
                QUERO AS 100 RECEITAS DE CONES TRUFADOS
                <ArrowRight />
              </Button>
              <p className="micro">
                <Smartphone size={13} /> Material digital · Acesso no celular, tablet ou computador.
              </p>
            </div>
          </div>
        </section>

        <section className="section target-section">
          <div className="container target-grid">
            <div className="target-media">
              <img
                src={womanPrep}
                alt="Confeiteira artesanal sorrindo em sua cozinha enquanto recheia casquinhas crocantes com creme de chocolate gourmet"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="target-content">
              <p className="eyebrow">Para você começar com segurança</p>
              <h2>Esse material é para você que deseja:</h2>
              <ul className="target-list">
                {targetDesires.map((item) => (
                  <li key={item}>
                    <Check />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button variant="purchase" size="purchase" onClick={showPlans}>
                QUERO AS 100 RECEITAS DE CONES TRUFADOS
                <ArrowRight />
              </Button>
            </div>
          </div>
        </section>

        <section className="section material-carousel-section">
          <div className="section-heading container">
            <p className="eyebrow">Por dentro do material</p>
            <h2>Veja como o material é por dentro</h2>
            <p>Receitas organizadas para consultar sempre que precisar.</p>
          </div>
          <div
            className="carousel-window"
            tabIndex={0}
            aria-label="Prévia ilustrativa das fichas de cones trufados e guia de organização"
          >
            <div className="recipe-track">
              {[
                ...materialPreviews,
                ...materialPreviews,
                ...materialPreviews,
                ...materialPreviews,
              ].map((m, i) => (
                <figure
                  className="recipe-card material-card"
                  key={`${m.title}-${i}`}
                  aria-hidden={i >= materialPreviews.length}
                >
                  <img
                    src={m.image}
                    alt={i >= materialPreviews.length ? "" : m.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <figcaption>{m.title}</figcaption>
                  <p>{m.detail}</p>
                </figure>
              ))}
            </div>
          </div>
          <p className="example-note">
            Prévia ilustrativa. As fichas finais apresentam os ingredientes e procedimentos
            correspondentes ao conteúdo entregue.
          </p>
        </section>

        <section className="section deliverables-section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Conteúdo completo do seu acesso</p>
              <h2>Tudo o que você vai receber</h2>
              <p>
                Confira em detalhes o guia principal de receitas e todos os bônus e organizadores
                inclusos no Kit Completo.
              </p>
            </div>
            <div className="deliverable-main-card">
              <div className="deliverable-main-media">
                <img
                  src={mainGuideMockup}
                  alt="Mockup do Produto Principal +100 Receitas Ilustradas de Cones Trufados Recheados com livro digital, tablet e fichas ilustradas"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="deliverable-main-info">
                <span className="deliverable-tag">INCLUÍDO NOS DOIS PLANOS</span>
                <h3>
                  Produto Principal — +{conesOffer.recipeCount} Receitas Ilustradas de Cones
                  Trufados Recheados
                </h3>
                <p className="deliverable-lead">
                  Seu catálogo completo de receitas ilustradas para consultar no celular, tablet ou
                  computador a qualquer momento.
                </p>
                <ul className="deliverable-checklist">
                  {mainProductItems.map((item) => (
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
                <Gift size={13} /> EXCLUSIVO DO KIT COMPLETO ({conesOffer.complete.bonusCount} BÔNUS
                ESPECIAIS)
              </span>
              <h3>No Kit Completo você também recebe os 6 bônus:</h3>
            </div>
            <div className="deliverables-grid">
              {bonusCards.map(({ icon: Icon, image, badge, title, text }) => (
                <article className="deliverable-card" key={badge}>
                  <img
                    className="deliverable-mockup"
                    src={image}
                    alt={`Mockup ilustrativo do ${badge}: ${title}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="deliverable-card-top">
                    <span className="ficha-icon">
                      <Icon size={20} />
                    </span>
                    <span className="deliverable-badge">{badge}</span>
                  </div>
                  <h4>{title}</h4>
                  <p>{text}</p>
                </article>
              ))}
            </div>

            <div className="deliverables-extras-card">
              <div className="deliverables-extras-media">
                <img
                  src={extrasImg}
                  alt="Mockup dos 4 materiais extras do Kit Completo: Lista de Compras, Ficha de Custos por Sabor, Checklist de Higiene e Controle de Produção e Estoque"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="deliverables-extras-info">
                <span className="deliverable-tag bonus-tag">
                  <ListChecks size={13} /> EXTRAS DO KIT COMPLETO
                </span>
                <h3>Materiais extras de produção, custos e higiene</h3>
                <p>
                  Além dos {conesOffer.complete.bonusCount} bônus especiais, o Kit Completo
                  acompanha 4 ferramentas práticas prontas para apoiar sua rotina:
                </p>
                <ul className="extras-numbered-list">
                  {extrasItems.map((extra) => (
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

            <div className="deliverables-cta">
              <Button variant="purchase" size="purchase" onClick={showPlans}>
                QUERO AS 100 RECEITAS DE CONES TRUFADOS
                <ArrowRight />
              </Button>
              <p className="micro">
                <Smartphone size={13} /> Veja a comparação entre Plano Básico (
                {formatPrice(conesOffer.basic.price)}) e Kit Completo (
                {formatPrice(conesOffer.complete.price)}) abaixo
              </p>
            </div>
          </div>
        </section>

        <section className="section practice-section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Como funciona?</p>
              <h2>Escolha. Prepare. Recheie. Encante!</h2>
              <p>Começar a fazer cones trufados gourmet em casa é mais simples do que parece.</p>
            </div>
            <div className="practice-grid practice-grid-landscape">
              <figure>
                <img
                  src={step01Img}
                  alt="Celular exibindo catálogo Escolha seu sabor com opções ilustradas de cones trufados gourmet"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <figcaption className="step-caption">
                  <span className="step-number">01</span>
                  <div>
                    <h3>01. Escolha o sabor</h3>
                    <p>
                      Abra o guia no seu celular ou computador e selecione a receita de cone trufado
                      que deseja preparar.
                    </p>
                  </div>
                </figcaption>
              </figure>
              <figure>
                <img
                  src={step02Img}
                  alt="Tablet exibindo passo a passo ao lado de casquinhas banhadas em chocolate, saco de confeitar com recheio cremoso e tigelas com ingredientes"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <figcaption className="step-caption">
                  <span className="step-number">02</span>
                  <div>
                    <h3>02. Siga o passo a passo</h3>
                    <p>
                      Separe os ingredientes, banhe a casquinha, adicione o recheio cremoso e faça a
                      montagem com facilidade.
                    </p>
                  </div>
                </figcaption>
              </figure>
              <figure>
                <img
                  src={step03Img}
                  alt="Cones trufados gourmet embalados em saquinhos transparentes com laços de cetim e selos artesanais prontos para presentear ou vender"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <figcaption className="step-caption">
                  <span className="step-number">03</span>
                  <div>
                    <h3>03. Finalize e embale</h3>
                    <p>
                      Capriche na cobertura, embale com cuidado e tenha cones trufados deliciosos
                      prontos para encantar ou vender.
                    </p>
                  </div>
                </figcaption>
              </figure>
            </div>
            <div className="practice-cta">
              <Button variant="purchase" size="purchase" onClick={showPlans}>
                QUERO AS 100 RECEITAS DE CONES TRUFADOS
                <ArrowRight />
              </Button>
            </div>
          </div>
        </section>

        <section className="pause-band">
          <Heart />
          <h2>Imagine sua cozinha cheia de cones trufados gourmet feitos por você!</h2>
          <p>
            Casquinhas crocantes, recheios supercremosos e combinações que despertam desejo à
            primeira vista. Seja para surpreender sua família ou dar os primeiros passos vendendo
            cones trufados em casa, sua cozinha pode ser o ponto de partida para uma nova
            oportunidade de renda extra!
          </p>
          <Button variant="purchase" size="purchase" onClick={showPlans}>
            QUERO APRENDER A FAZER CONES TRUFADOS GOURMET
            <ArrowRight />
          </Button>
        </section>

        <section className="section social-proof-section">
          <div className="container">
            <div className="section-heading social-proof-heading">
              <p className="eyebrow">Inspirações para suas próximas criações</p>
              <h2>Compartilhe suas criações</h2>
              <p>
                Veja exemplos de como a variedade de sabores, a apresentação caprichada e a
                organização encantam no dia a dia.
              </p>
            </div>
            <div className="social-proof-visual social-proof-visual-full">
              <img
                src={inspirationsCollageImg}
                alt="Colagem ilustrativa com cones trufados gourmet embalados com fitas, caixas presenteáveis e fotos de apresentação para redes sociais"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
            <ul className="social-proof-bullets">
              {inspirationBullets.map((item) => (
                <li key={item}>
                  <Check />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="example-note">
              Imagens ilustrativas de apresentação. Resultados de vendas dependem de dedicação,
              divulgação, custos e condições de cada região.
            </p>
          </div>
        </section>

        <section className="section offer-section" ref={plansRef} id="planos">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Acesso imediato · Pagamento único</p>
              <h2>Escolha seu plano</h2>
              <p>Selecione a opção ideal para começar a preparar seus cones trufados hoje mesmo.</p>
            </div>
            <div className="plans">
              <article className="plan">
                <span className="plan-badge">PLANO 01 · GUIA BÁSICO</span>
                <h3>Guia Básico</h3>
                <p className="plan-description">
                  O catálogo completo com mais de {conesOffer.recipeCount} receitas ilustradas de
                  cones trufados recheados para começar agora.
                </p>
                <img
                  className="plan-image plan-image-portrait"
                  src={basicPlanImg}
                  alt="Mockup do Plano 01 Guia Básico com o livro digital +100 Receitas Ilustradas de Cones Trufados Recheados e 4 fichas visuais"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <ul className="includes">
                  {basicPlanItems.map((t) => (
                    <li key={t}>
                      <Check />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
                <p className="plan-description">
                  Este plano não inclui os {conesOffer.complete.bonusCount} bônus especiais nem os 4
                  materiais extras do Kit Completo.
                </p>
                <div className="price-area">
                  <p className="anchor">Acesso ao guia digital principal</p>
                  <p className="price">{formatPrice(conesOffer.basic.price)}</p>
                  <p className="price-sub">Pagamento único · Reais brasileiros (BRL)</p>
                  <Button variant="purchase" size="purchase" asChild>
                    <a href={conesOffer.checkout.basic}>
                      QUERO O PLANO BÁSICO
                      <ArrowRight />
                    </a>
                  </Button>
                </div>
              </article>

              <article className="plan complete">
                <div className="plan-badges-row">
                  <span className="plan-badge">
                    PLANO 02 · KIT COMPLETO · {conesOffer.complete.bonusCount} BÔNUS
                  </span>
                  <span className="plan-highlight-tag">MELHOR CUSTO-BENEFÍCIO</span>
                </div>
                <h3>Kit Completo</h3>
                <p className="plan-description">
                  Todo o guia principal com mais de {conesOffer.recipeCount} receitas, além dos{" "}
                  {conesOffer.complete.bonusCount} bônus especiais e os 4 materiais extras de
                  produção, custos e clientes.
                </p>
                <img
                  className="plan-image plan-image-portrait"
                  src={completePlanImg}
                  alt="Mockup do Plano 02 Kit Completo com o guia de +100 receitas de cones trufados, os 6 bônus especiais e materiais de apoio"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <ul className="includes">
                  <li>
                    <Check />
                    <strong>
                      Todo o conteúdo do Guia Básico (+{conesOffer.recipeCount} receitas ilustradas)
                    </strong>
                  </li>
                </ul>
                <p className="bonus-title">
                  Além disso, inclui os {conesOffer.complete.bonusCount} bônus especiais:
                </p>
                <ul className="includes">
                  {completeBonusNames.map((t, i) => (
                    <li key={t}>
                      <Check />
                      <span>
                        <strong>{String(i + 1).padStart(2, "0")}.</strong> {t}
                      </span>
                    </li>
                  ))}
                  <li>
                    <Check />
                    <span>
                      <strong>4 Materiais Extras:</strong> Lista de compras, ficha de custos por
                      sabor, checklist de higiene e controle de produção e estoque
                    </span>
                  </li>
                </ul>
                <div className="price-area">
                  <p className="plan-upgrade-note">
                    Por apenas R$10,00 a mais, garanta todos os materiais complementares!
                  </p>
                  <p className="anchor">
                    Guia principal + {conesOffer.complete.bonusCount} bônus + 4 extras
                  </p>
                  <p className="price">{formatPrice(conesOffer.complete.price)}</p>
                  <p className="price-sub">Pagamento único · Reais brasileiros (BRL)</p>
                  <Button variant="purchase" size="purchase" asChild>
                    <a href={conesOffer.checkout.complete}>
                      QUERO O KIT COMPLETO
                      <ArrowRight />
                    </a>
                  </Button>
                </div>
              </article>
            </div>
            <p className="micro">
              <BookOpen size={13} /> Material 100% digital. Imagens ilustrativas de apresentação.
            </p>
          </div>
        </section>

        <section className="section container">
          <div className="assurance">
            <div className="assurance-icon">
              <ShieldCheck aria-label="Compra com informações claras" />
            </div>
            <h2>Uma compra com informações claras</h2>
            <p>
              Você recebe um guia 100% digital para acessar quando quiser no celular, tablet ou
              computador, sem envios físicos nem cobranças recorrentes. Antes de concluir seu
              pedido, o conteúdo exato do plano escolhido, o valor em reais brasileiros (BRL) e as
              condições de entrega ficam totalmente claros para sua decisão.
            </p>
          </div>
        </section>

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
          <div className="closing">
            <h3>SEU PRIMEIRO CONE TRUFADO GOURMET PODE COMEÇAR HOJE!</h3>
            <Button variant="purchase" size="purchase" onClick={showPlans}>
              QUERO AS 100 RECEITAS DE CONES TRUFADOS
              <ArrowRight />
            </Button>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <Brand />
          <p>
            © 2026 — +100 Receitas Ilustradas de Cones Trufados Recheados.
            <br />
            Conteúdo educativo de culinária e produção artesanal. Resultados de vendas variam
            conforme dedicação, execução, custos e mercado local. Não existe garantia de faturamento
            ou lucro.
          </p>
        </div>
      </footer>

      <div className={`sticky-offer ${sticky ? "visible" : ""}`} inert={!sticky}>
        <div className="sticky-inner">
          <div className="sticky-price">
            Plano básico<strong>{formatPrice(conesOffer.basic.price)}</strong>
          </div>
          <Button variant="purchase" size="purchase" onClick={showPlans}>
            VER OS PLANOS
            <ArrowRight />
          </Button>
        </div>
      </div>
    </div>
  );
}
