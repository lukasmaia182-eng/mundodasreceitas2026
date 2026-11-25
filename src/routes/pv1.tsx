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
  Gift,
  Heart,
  Layers,
  ListChecks,
  Megaphone,
  Package,
  ShieldCheck,
  Smartphone,
  Snowflake,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { picolesOffer, formatPrice } from "@/lib/offer";
import flavor01Photo from "@/assets/images/picole_01_ninho_avela_1795271421645.jpg";
import flavor02Photo from "@/assets/images/picole_02_morango_trufado_1795271421501.jpg";
import flavor03Photo from "@/assets/images/picole_03_chocolate_crocante_1795271421660.jpg";
import flavor04Photo from "@/assets/images/picole_04_maracuja_gourmet_1795271420552.jpg";
import flavor05Photo from "@/assets/images/picole_05_coco_brigadeiro_1795271421416.jpg";
import flavor06Photo from "@/assets/images/picole_06_doce_leite_amendoim_1795271421133.jpg";
import sheet01Ninho from "@/assets/images/picole_ficha_01_ninho_1795271616247.jpg";
import sheet02Morango from "@/assets/images/picole_ficha_02_morango_v2_1795271724446.jpg";
import sheet03Crocante from "@/assets/images/picole_ficha_03_crocante_1795271615209.jpg";
import sheet04Maracuja from "@/assets/images/picole_ficha_04_maracuja_1795271809538.jpg";
import sheet05Coco from "@/assets/images/picole_ficha_05_coco_1795271810059.jpg";
import sheet06DoceLeite from "@/assets/images/picole_ficha_06_doce_leite_1795271808923.jpg";
import sheetOrganizacao from "@/assets/images/picole_ficha_04_producao_v2_1795271615618.jpg";
import womanPrep from "@/assets/images/picole_mulher_preparo_1795271422337.jpg";
import mainGuideMockup from "@/assets/images/picole_plano_deliverable_main_1795278251528.jpg";
import step01Img from "@/assets/images/picole_plano_passo_01_1795278251437.jpg";
import step02Img from "@/assets/images/picole_plano_passo_02_1795278249309.jpg";
import step03Img from "@/assets/images/picole_plano_passo_03_1795278258288.jpg";
import bonus02Img from "@/assets/images/picole_diff_bonus_02_pistache_1795273551837.jpg";
import bonus03Img from "@/assets/images/picole_diff_bonus_03_cacau_1795273551655.jpg";
import bonus04Img from "@/assets/images/picole_diff_bonus_04_coral_1795273551706.jpg";
import bonus05Img from "@/assets/images/picole_diff_bonus_05_maracuja_1795273551423.jpg";
import bonus06Img from "@/assets/images/picole_diff_bonus_06_azul_1795273551796.jpg";
import extrasImg from "@/assets/images/picole_diff_extras_v2_1795273571158.jpg";

export const Route = createFileRoute("/pv1")({
  head: () => ({
    meta: [
      { title: "+100 Receitas Ilustradas de Picolés Recheados Cremosos | Para Fazer e Vender" },
      {
        name: "description",
        content:
          "Aprenda a fazer picolés recheados cremosos com receitas ilustradas passo a passo. Plano básico R$19,90 e kit completo R$29,90.",
      },
      {
        property: "og:title",
        content: "+100 Receitas Ilustradas de Picolés Recheados Cremosos | Para Fazer e Vender",
      },
      {
        property: "og:description",
        content:
          "Aprenda a fazer picolés recheados cremosos com receitas ilustradas passo a passo. Plano básico R$19,90 e kit completo R$29,90.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "+100 Receitas Ilustradas de Picolés Recheados Cremosos | Para Fazer e Vender",
      },
      {
        name: "twitter:description",
        content:
          "Aprenda a fazer picolés recheados cremosos com receitas ilustradas passo a passo. Plano básico R$19,90 e kit completo R$29,90.",
      },
    ],
  }),
  component: Pv1,
});

const flavors = [
  {
    image: flavor01Photo,
    deliverable: sheet01Ninho,
    title: "01. Ninho com Creme de Avelã",
    detail: "Picolé cremoso de leite em pó com um recheio generoso de creme de avelã.",
  },
  {
    image: flavor02Photo,
    deliverable: sheet02Morango,
    title: "02. Morango Trufado",
    detail:
      "A combinação do morango com um recheio de chocolate cremoso e uma cobertura deliciosa.",
  },
  {
    image: flavor03Photo,
    deliverable: sheet03Crocante,
    title: "03. Chocolate Crocante",
    detail: "Base cremosa de chocolate com recheio intenso e uma casquinha crocante.",
  },
  {
    image: flavor04Photo,
    deliverable: sheet04Maracuja,
    title: "04. Maracujá Gourmet",
    detail: "O sabor tropical do maracujá combinado com recheios suaves e cremosos.",
  },
  {
    image: flavor05Photo,
    deliverable: sheet05Coco,
    title: "05. Coco com Brigadeiro",
    detail: "Um encontro entre a cremosidade do coco e o sabor irresistível do brigadeiro.",
  },
  {
    image: flavor06Photo,
    deliverable: sheet06DoceLeite,
    title: "06. Doce de Leite com Amendoim",
    detail: "Doce de leite cremoso com o toque especial do amendoim e uma cobertura gourmet.",
  },
];

const materialPreviews = [
  {
    image: sheet01Ninho,
    title: "Receita 001 — Picolé de Ninho com Creme de Avelã",
    detail: "Base supercremosa, recheio generoso e banho de chocolate",
  },
  {
    image: sheet02Morango,
    title: "Receita 002 — Picolé de Morango Trufado",
    detail: "Creme natural de morango com coração de ganache trufada",
  },
  {
    image: sheet03Crocante,
    title: "Receita 003 — Picolé de Chocolate Crocante",
    detail: "Brigadeiro de recheio com casquinha crocante de castanhas",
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
    icon: Sparkles,
    title: "Preparo das bases cremosas",
    text: "Aprenda a preparar misturas com sabor, cremosidade e textura adequados para seus picolés.",
  },
  {
    icon: Layers,
    title: "Recheios e combinações",
    text: "Sugestões de recheios cremosos e coberturas para deixar cada picolé ainda mais atrativo.",
  },
  {
    icon: ChefHat,
    title: "Montagem passo a passo",
    text: "Veja como montar camadas, adicionar recheios e finalizar com coberturas deliciosas.",
  },
  {
    icon: ListChecks,
    title: "Rendimento e organização",
    text: "Informações de apoio para você planejar suas produções com mais clareza.",
  },
  {
    icon: Snowflake,
    title: "Conservação e armazenamento",
    text: "Dicas práticas para guardar e manter seus picolés organizados no freezer.",
  },
];

const targetDesires = [
  "Aprender a fazer picolés recheados cremosos mesmo começando do zero",
  "Ter receitas ilustradas, organizadas e fáceis de consultar sempre que precisar",
  "Preparar sobremesas irresistíveis para surpreender a família e os amigos",
  "Descobrir novas combinações de picolés recheados, recheios cremosos e coberturas crocantes",
  "Ter mais variedade de picolés recheados para montar um cardápio completo",
  "Aprender como calcular custos, definir preços e organizar sua produção",
  "Começar a vender seus picolés recheados em casa",
];

const mainProductItems = [
  "+100 Receitas Ilustradas de Picolés Recheados Cremosos",
  "Opções clássicas, frutadas, trufadas e gourmet",
  "Sugestões de recheios cremosos e irresistíveis",
  "Ideias de coberturas e combinações especiais",
  "Passo a passo ilustrado, explicado de forma simples",
  "Orientações sobre ingredientes e preparo",
  "Sugestões de rendimento e organização",
  "Material digital para acessar no celular, tablet ou computador",
];

const bonusCards = [
  {
    icon: Calendar,
    image: "/assets/aistudio/Plano_de_Produ__o_Gourmet__Primeiros_30_Dias__1__8b00321a.png",
    badge: "BÔNUS 01",
    title: "Plano de Produção dos Primeiros 30 Dias de Picolés Recheados",
    text: "Um cronograma prático para organizar os sabores e dar os primeiros passos na produção.",
  },
  {
    icon: Calculator,
    image: bonus02Img,
    badge: "BÔNUS 02",
    title: "Guia de Preço do Picolé Recheado",
    text: "Aprenda de forma simples como calcular seus ingredientes e definir preços com mais confiança.",
  },
  {
    icon: Sparkles,
    image: bonus03Img,
    badge: "BÔNUS 03",
    title: "Recheios e Coberturas Premium",
    text: "Receitas extras de recheios cremosos e banhos de chocolate para valorizar seus picolés.",
  },
  {
    icon: Package,
    image: bonus04Img,
    badge: "BÔNUS 04",
    title: "Embalagens e Apresentação dos Picolés Recheados",
    text: "Ideias simples de embalagens e cuidados visuais para deixar seus picolés com aparência irresistível.",
  },
  {
    icon: BookmarkCheck,
    image: bonus05Img,
    badge: "BÔNUS 05",
    title: "Cardápio de Picolés Recheados Pronto para Personalizar",
    text: "Modelos de cardápio para organizar seus sabores e apresentar suas opções aos clientes.",
  },
  {
    icon: Megaphone,
    image: bonus06Img,
    badge: "BÔNUS 06",
    title: "Como Conseguir Clientes para Seus Picolés Recheados",
    text: "Estratégias simples para divulgar seus picolés para vizinhos, amigos, redes sociais e clientes próximos.",
  },
];

const basicPlanItems = [
  "+100 Receitas Ilustradas de Picolés Recheados Cremosos",
  "Bases cremosas e combinações de sabores",
  "Sugestões de recheios e coberturas",
  "Passo a passo ilustrado para iniciantes",
  "Material digital para celular, tablet ou computador",
];

const completeBonusNames = [
  "Plano de Produção dos Primeiros 30 Dias de Picolés Recheados",
  "Guia de Preço do Picolé Recheado",
  "Recheios e Coberturas Premium",
  "Embalagens e Apresentação dos Picolés Recheados",
  "Cardápio de Picolés Recheados Pronto para Personalizar",
  "Como Conseguir Clientes para Seus Picolés Recheados",
];

const extrasList = [
  "Lista de compras para produção",
  "Ficha de custos por sabor",
  "Checklist de higiene e organização",
  "Controle simples de produção e estoque",
];

const faqs: Array<[string, string]> = [
  [
    "1. Preciso ter experiência para fazer os picolés?",
    "Não. O material foi organizado com explicações claras e passo a passo simples para ajudar desde quem nunca preparou um picolé recheado em casa até quem já faz doces e quer ampliar o cardápio.",
  ],
  [
    "2. Preciso de máquinas caras ou produtora industrial para começar?",
    "Não é necessário investir em maquinário industrial. Você pode iniciar com itens comuns de cozinha, como liquidificador ou mixer, formas para picolé, palitos e um freezer doméstico comum.",
  ],
  [
    "3. Os ingredientes são fáceis de encontrar?",
    "Sim. As receitas utilizam ingredientes populares encontrados facilmente em supermercados e lojas de confeitaria, como leite condensado, creme de leite, leite em pó, frutas frescas e chocolate.",
  ],
  [
    "4. Vou conseguir vender os picolés?",
    "O guia reúne ideias de receitas, apresentação e organização de divulgação para quem deseja produzir para vender. Os resultados de vendas dependem da sua dedicação, da execução das receitas, da divulgação e da demanda da sua região — não há garantia de faturamento ou lucro.",
  ],
  [
    "5. O material ensina como colocar preço nos picolés?",
    "Sim, no Kit Completo você recebe o Bônus 02 (Guia de Precificação dos Picolés Gourmet) e a Ficha de custos por sabor para calcular seus gastos com ingredientes e definir seus preços de venda com mais clareza.",
  ],
  [
    "6. Como vou receber o material? É um livro impresso?",
    "Trata-se de um guia 100% digital (não é livro físico enviado pelos Correios). Após a confirmação do pagamento, o acesso ao material digital é liberado diretamente para você consultar quando quiser.",
  ],
  [
    "7. Qual é a diferença entre o Plano Básico e o Kit Completo?",
    `O Plano Básico (${formatPrice(picolesOffer.basic.price)}) entrega o guia principal com mais de ${picolesOffer.recipeCount} receitas de picolés gourmet recheados. Já o Kit Completo (${formatPrice(picolesOffer.complete.price)}) inclui o guia principal e adiciona os ${picolesOffer.complete.bonusCount} bônus especiais e os 4 materiais extras de planejamento e custos.`,
  ],
  [
    "8. Funciona para quem quer fazer apenas para a família?",
    "Com certeza. Muitas pessoas usam o guia apenas para preparar sobremesas especiais em casa para filhos, familiares e reuniões de fim de semana, variando os sabores sempre que quiserem.",
  ],
  [
    "9. Posso acessar pelo celular e em qual moeda é pago?",
    "Sim, o guia funciona perfeitamente no celular, tablet ou computador. Todos os valores informados estão em reais brasileiros (BRL) com pagamento único, sem mensalidades.",
  ],
];

function Brand() {
  return (
    <div className="brand">
      <span className="brand-icon">
        <Snowflake size={20} />
      </span>
      <span>
        RECEITAS ILUSTRADAS DE
        <br />
        PICOLÉS RECHEADOS
      </span>
    </div>
  );
}

function Pv1() {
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
            <Sparkles size={14} /> +{picolesOffer.recipeCount} RECEITAS ILUSTRADAS DE PICOLÉS
            RECHEADOS CREMOSOS
          </p>
          <h1>
            Acesse as +{picolesOffer.recipeCount} Receitas Ilustradas de{" "}
            <span className="hl-berry">Picolés Recheados Cremosos</span> que já ajudaram mais de 3
            mil pessoas a <span className="hl-pistache">vender</span> todos os dias
          </h1>
          <div className="hero-image">
            <img
              src="/assets/aistudio/Mockup_de_Ebook_de_Picol_s_Gourmet_73939540.png"
              alt="Mockup do guia digital + de 100 Receitas de Picolés Gourmet Recheados exibido em tablet, celular e fichas visuais de sabores"
              fetchPriority="high"
            />
            <span className="image-tag">
              <Heart size={14} /> Torne o seu começo na venda de picolés mais fácil e rápido, mesmo
              sem experiência, com receitas ilustradas passo a passo, testadas e aprovadas por mais
              de 3 mil pessoas.
            </span>
          </div>
          <p className="hero-copy">
            Descubra mais de {picolesOffer.recipeCount} receitas ilustradas de picolés recheados com
            recheios supercremosos, casquinhas de chocolate e combinações deliciosas para preparar
            em casa, mesmo que você nunca tenha feito um picolé antes. Transforme ingredientes
            simples em sobremesas especiais para sua família ou para começar a vender e conquistar
            seus primeiros clientes.
          </p>
          <div className="hero-bullets">
            {[
              `Mais de ${picolesOffer.recipeCount} receitas e combinações gourmet`,
              "Recheios cremosos e coberturas irresistíveis",
              "Passo a passo simples para iniciantes",
            ].map((t) => (
              <span key={t}>
                <Check />
                {t}
              </span>
            ))}
          </div>
          <Button variant="purchase" size="purchase" onClick={showPlans}>
            QUERO AS 100 RECEITAS DE PICOLÉS RECHEADOS
            <ArrowRight />
          </Button>
          <p className="micro">
            <Smartphone size={13} /> Guia digital · Acesso a partir de{" "}
            {formatPrice(picolesOffer.basic.price)}
          </p>
        </section>

        <section className="section carousel-section">
          <div className="section-heading container">
            <p className="eyebrow">Sabores que dão vontade de experimentar todos!</p>
            <h2>Muito mais variedade para seu freezer!</h2>
            <p>
              Imagine preparar picolés com recheios generosos, chocolate crocante e sabores que
              chamam atenção antes mesmo da primeira mordida. Conheça algumas das combinações que
              inspiram este guia:
            </p>
          </div>
          <div
            className="carousel-window"
            tabIndex={0}
            aria-label="Sugestões de sabores de picolés gourmet recheados e fichas visuais do guia"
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
                      alt={i >= flavors.length ? "" : `Ficha visual da receita: ${r.title}`}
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
              Com mais de {picolesOffer.recipeCount} receitas, você terá diferentes opções para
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
                Tudo explicado, passo a passo e com fichas ilustradas, para você preparar seus
                picolés recheados com mais segurança.
              </h2>
              <p>
                Chega de tentar adivinhar quantidades, procurar vídeos diferentes ou ficar na dúvida
                sobre como preparar um recheio. Com o material, você poderá consultar:
              </p>
            </div>
            <div className="fichas-grid">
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
                QUERO AS 100 RECEITAS DE PICOLÉS RECHEADOS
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
              <h2>Comece a transformar ingredientes em picolés gourmet!</h2>
              <p className="urgency-copy">
                Acesse o guia digital por <strong>{formatPrice(picolesOffer.basic.price)}</strong>{" "}
                no plano básico ou garanta o Kit Completo com os{" "}
                <strong>{picolesOffer.complete.bonusCount} bônus especiais</strong> por apenas{" "}
                <strong>{formatPrice(picolesOffer.complete.price)}</strong>.
              </p>
              <Button variant="purchase" size="purchase" onClick={showPlans}>
                QUERO AS 100 RECEITAS DE PICOLÉS RECHEADOS
                <ArrowRight />
              </Button>
              <p className="micro">
                <Smartphone size={13} /> Material digital · Acesso no celular, tablet ou computador
              </p>
            </div>
          </div>
        </section>

        <section className="section target-section">
          <div className="container target-grid">
            <div className="target-media">
              <img
                src={womanPrep}
                alt="Artesã confeiteira sorrindo enquanto finaliza picolés gourmet com cobertura de chocolate e castanhas"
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
                QUERO AS 100 RECEITAS DE PICOLÉS RECHEADOS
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
            aria-label="Prévia ilustrativa das fichas de picolés gourmet e guia de organização"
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
                  alt="Mockup em bordô e dourado do guia principal + de 100 Receitas de Picolés Gourmet Recheados com tablet, celular, fichas e picolés"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="deliverable-main-info">
                <span className="deliverable-tag">INCLUÍDO NOS DOIS PLANOS</span>
                <h3>
                  Produto Principal — + DE {picolesOffer.recipeCount} RECEITAS DE PICOLÉS GOURMET
                  RECHEADOS
                </h3>
                <p className="deliverable-lead">
                  Seu catálogo completo de receitas para consultar no celular, tablet ou computador
                  a qualquer momento.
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
                <Gift size={13} /> EXCLUSIVO DO KIT COMPLETO ({picolesOffer.complete.bonusCount}{" "}
                BÔNUS ESPECIAIS)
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
                  alt="Mockup das planilhas e fichas extras do Kit Completo: Lista de compras, Ficha de custos por sabor, Checklist de higiene e Controle de produção e estoque"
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
                  Além dos {picolesOffer.complete.bonusCount} bônus especiais, o Kit Completo
                  acompanha 4 ferramentas práticas prontas para apoiar sua rotina:
                </p>
                <ul className="deliverable-checklist">
                  {extrasList.map((item) => (
                    <li key={item}>
                      <Check />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="deliverables-cta">
              <Button variant="purchase" size="purchase" onClick={showPlans}>
                QUERO AS 100 RECEITAS DE PICOLÉS RECHEADOS
                <ArrowRight />
              </Button>
              <p className="micro">
                <Smartphone size={13} /> Veja a comparação entre Plano Básico (
                {formatPrice(picolesOffer.basic.price)}) e Kit Completo (
                {formatPrice(picolesOffer.complete.price)}) abaixo
              </p>
            </div>
          </div>
        </section>

        <section className="section practice-section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Como funciona?</p>
              <h2>Escolha. Prepare. Encante!</h2>
              <p>Começar a fazer picolés gourmet recheados em casa é mais simples do que parece.</p>
            </div>
            <div className="practice-grid">
              <figure>
                <img
                  src={step01Img}
                  alt="Celular e fichas visuais em bordô e dourado exibindo a tela Escolha seu sabor com opções de picolés gourmet recheados"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <figcaption className="step-caption">
                  <span className="step-number">01</span>
                  <div>
                    <h3>01. Escolha o sabor</h3>
                    <p>
                      Abra o guia no seu celular ou computador e selecione a receita que deseja
                      preparar.
                    </p>
                  </div>
                </figcaption>
              </figure>
              <figure>
                <img
                  className="practice-step-02-crop"
                  src={step02Img}
                  alt="Tablet exibindo modo de preparo passo a passo ao lado de fôrma de silicone, saco de confeitar com recheio, chocolate derretido e picolés crocantes"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <figcaption className="step-caption">
                  <span className="step-number">02</span>
                  <div>
                    <h3>02. Siga o passo a passo</h3>
                    <p>
                      Separe os ingredientes, prepare a base, adicione o recheio e faça a montagem
                      com facilidade.
                    </p>
                  </div>
                </figcaption>
              </figure>
              <figure>
                <img
                  src={step03Img}
                  alt="Picolés gourmet recheados embalados em saquinhos transparentes com selo bordô e dourado ao lado de picolés finalizados sobre gelo"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <figcaption className="step-caption">
                  <span className="step-number">03</span>
                  <div>
                    <h3>03. Congele e finalize</h3>
                    <p>
                      Embale, capriche na apresentação e tenha picolés deliciosos prontos para
                      saborear ou vender.
                    </p>
                  </div>
                </figcaption>
              </figure>
            </div>
            <div className="practice-cta">
              <Button variant="purchase" size="purchase" onClick={showPlans}>
                QUERO AS 100 RECEITAS DE PICOLÉS RECHEADOS
                <ArrowRight />
              </Button>
            </div>
          </div>
        </section>

        <section className="pause-band">
          <Heart />
          <h2>Imagine abrir seu freezer e ver seus próprios picolés gourmet!</h2>
          <p>
            Sabores cremosos, recheios irresistíveis e combinações que despertam desejo à primeira
            vista. Seja para surpreender sua família ou para dar os primeiros passos vendendo
            picolés em casa, esse guia vai te mostrar um universo de possibilidades.
          </p>
          <Button variant="purchase" size="purchase" onClick={showPlans}>
            QUERO APRENDER A FAZER PICOLÉS GOURMET
            <ArrowRight />
          </Button>
        </section>

        <section className="section social-proof-section">
          <div className="container">
            <div className="section-heading social-proof-heading">
              <p className="eyebrow">Inspirações e resultados reais</p>
              <h2>Compartilhe suas criações</h2>
              <p>
                Veja exemplos de como a variedade de sabores, a apresentação caprichada e a
                organização encantam no dia a dia.
              </p>
            </div>
            <div className="social-proof-visual social-proof-visual-phones">
              <img
                src="/assets/aistudio/Resultados_Reais_com_Picol_s_Recheados_4cf7df73_4cf7df73.png"
                alt="Prints ilustrativos com relatos e fotos de picolés gourmet recheados artesanais em redes sociais e WhatsApp"
                loading="lazy"
              />
            </div>
            <p className="example-note">
              Imagens ilustrativas de apresentação. Resultados de vendas dependem de dedicação,
              divulgação e condições de cada região.
            </p>
          </div>
        </section>

        <section className="section offer-section" ref={plansRef} id="planos">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Acesso imediato · Pagamento único</p>
              <h2>Escolha seu plano</h2>
              <p>Selecione a opção ideal para começar a preparar seus picolés hoje mesmo.</p>
            </div>
            <div className="plans">
              <article className="plan">
                <span className="plan-badge">PLANO 01 · GUIA BÁSICO</span>
                <h3>Guia Básico</h3>
                <p className="plan-description">
                  O catálogo completo com mais de {picolesOffer.recipeCount} receitas de picolés
                  gourmet recheados para começar agora.
                </p>
                <img
                  className="plan-image plan-image-portrait"
                  src="/assets/aistudio/Guia_B_sico_de_Picol_s_Gourmet__1__edceabd2.png"
                  alt="Mockup do Plano 01 Guia Básico com + de 100 Receitas de Picolés Gourmet Recheados e 4 fichas de receitas"
                  loading="lazy"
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
                  Este plano não inclui os {picolesOffer.complete.bonusCount} bônus nem os materiais
                  extras do kit completo.
                </p>
                <div className="price-area">
                  <p className="anchor">Acesso ao guia digital principal</p>
                  <p className="price">{formatPrice(picolesOffer.basic.price)}</p>
                  <p className="price-sub">Pagamento único · Reais brasileiros (BRL)</p>
                  <Button variant="purchase" size="purchase" asChild>
                    <a href={picolesOffer.checkout.basic}>
                      QUERO O PLANO BÁSICO
                      <ArrowRight />
                    </a>
                  </Button>
                </div>
              </article>

              <article className="plan complete">
                <span className="plan-badge">
                  PLANO 02 · KIT COMPLETO · {picolesOffer.complete.bonusCount} BÔNUS
                </span>
                <h3>Kit Completo</h3>
                <p className="plan-description">
                  O guia com mais de {picolesOffer.recipeCount} receitas mais planos de produção,
                  precificação, embalagens e clientes.
                </p>
                <img
                  className="plan-image plan-image-portrait"
                  src="/assets/aistudio/Kit_Completo_de_Picol_s_Gourmet_Recheados__1__28566ab3.png"
                  alt="Mockup do Plano 02 Kit Completo com o guia de 100 receitas, os 6 bônus especiais, ficha de custos, checklists e 6 sabores de picolés"
                  loading="lazy"
                />
                <ul className="includes">
                  <li>
                    <Check />
                    <strong>
                      Todo o conteúdo do Guia Básico (+ de {picolesOffer.recipeCount} receitas)
                    </strong>
                  </li>
                </ul>
                <p className="bonus-title">
                  Além disso, inclui os {picolesOffer.complete.bonusCount} bônus especiais:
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
                      <strong>Extras:</strong> Lista de compras, ficha de custos por sabor,
                      checklist de higiene e controle simples de produção e estoque
                    </span>
                  </li>
                </ul>
                <div className="price-area">
                  <p className="anchor">
                    Guia principal + {picolesOffer.complete.bonusCount} bônus + 4 extras
                  </p>
                  <p className="price">{formatPrice(picolesOffer.complete.price)}</p>
                  <p className="price-sub">Pagamento único · Reais brasileiros (BRL)</p>
                  <Button variant="purchase" size="purchase" asChild>
                    <a href={picolesOffer.checkout.complete}>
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
              condições de garantia e entrega ficam totalmente claros para sua decisão.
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
            <h3>SEU PRIMEIRO PICOLÉ GOURMET PODE COMEÇAR HOJE!</h3>
            <Button variant="purchase" size="purchase" onClick={showPlans}>
              QUERO AS 100 RECEITAS DE PICOLÉS RECHEADOS
              <ArrowRight />
            </Button>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <Brand />
          <p>
            © {new Date().getFullYear()} + de 100 Receitas de Picolés Gourmet Recheados.
            <br />
            Conteúdo educativo de culinária e produção artesanal. Resultados de vendas variam
            conforme dedicação, execução e mercado local. Não existe garantia de faturamento ou
            lucro.
          </p>
        </div>
      </footer>

      <div className={`sticky-offer ${sticky ? "visible" : ""}`} inert={!sticky}>
        <div className="sticky-inner">
          <div className="sticky-price">
            Plano básico<strong>{formatPrice(picolesOffer.basic.price)}</strong>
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
