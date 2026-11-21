import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BookmarkCheck,
  BookOpen,
  Calendar,
  Check,
  ChefHat,
  Clock3,
  Gift,
  Heart,
  Leaf,
  ListChecks,
  Repeat,
  ShieldCheck,
  ShoppingBasket,
  Smartphone,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { offer, formatPrice } from "@/lib/offer";
import heroCollage from "@/assets/images/hero_jantar_collage_1795210243799.jpg";
import ebook from "@/assets/images/ebook_kit_ptbr_1795208222278.jpg";
import phone from "@/assets/images/recipe_phone_ptbr_v2_1795208235742.jpg";
import dinner1 from "@/assets/dinner-1.webp";
import recipePasta from "@/assets/images/recipe_full_pasta_1795210680831.jpg";
import recipeChickenRice from "@/assets/images/recipe_full_chicken_rice_1795210681816.jpg";
import recipeKidsPlate from "@/assets/images/recipe_full_kids_plate_1795210682312.jpg";
import recipeKidsPancake from "@/assets/images/recipe_full_kids_pancake_1795210683141.jpg";
import recipeDessertMousse from "@/assets/images/recipe_full_mousse_v2_1795210697139.jpg";
import recipeDessertPave from "@/assets/images/recipe_full_pave_v2_1795210698102.jpg";
import socialProofImg from "@/assets/images/prova_social_jantar_1795210928302.jpg";
import womanCooking from "@/assets/images/mulher_cozinhando_casa_1795222558873.jpg";
import materialKidsInfographic from "@/assets/images/ficha_infantil_frango_infografico_1795225245635.jpg";
import materialDessertInfographic from "@/assets/images/ficha_sobremesa_mousse_infografico_1795225246855.jpg";
import materialPlannerInfographic from "@/assets/images/ficha_organizador_cardapio_infografico_v2_1795225267510.jpg";
import recipeChickenRiceInfographic from "@/assets/images/ficha_arroz_frango_infografico_1795225713642.jpg";
import recipeKidsPancakeInfographic from "@/assets/images/ficha_panqueca_queijo_infografico_1795225712898.jpg";
import recipeDessertPaveInfographic from "@/assets/images/ficha_pave_morango_infografico_1795225713485.jpg";
import bonus01Img from "@/assets/images/tangible_bonus_01_plano30_v2_1795225938675.jpg";
import bonus02Img from "@/assets/images/tangible_bonus_02_criancas_1795225912426.jpg";
import bonus03Img from "@/assets/images/tangible_bonus_03_sobremesas_v2_1795226006947.jpg";
import bonus04Img from "@/assets/images/tangible_bonus_04_emergencia_v2_1795225938896.jpg";
import bonus05Img from "@/assets/images/tangible_bonus_05_lista_compras_1795225912207.jpg";
import bonus06Img from "@/assets/images/tangible_bonus_06_congelamento_1795225911764.jpg";
import extrasImg from "@/assets/images/tangible_extras_kit_completo_v2_1795225940441.jpg";
import planoBasicoImg from "@/assets/images/mockup_plano_basico_v2_1795226171244.jpg";
import kitCompletoImg from "@/assets/images/mockup_kit_completo_v2_1795226173362.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jantar no Modo Sobrevivência | 30 receitas para sua família" },
      {
        name: "description",
        content:
          "Resolva o jantar com 30 receitas caseiras, ingredientes do dia a dia e passo a passo simples. Plano básico R$10,00 e kit completo R$29,90.",
      },
      { property: "og:title", content: "Jantar no Modo Sobrevivência | O jantar, resolvido" },
      {
        property: "og:description",
        content:
          "Menos tempo pensando no jantar. Mais tempo com sua família. Conheça o guia digital com 30 jantares práticos.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const recipes = [
  {
    image: recipePasta,
    deliverable: "/assets/aistudio/Infogr_fico_de_Macarr_o_Cremoso_de_Uma_Panela_1629e03d.png",
    title: "Macarrão cremoso de uma panela só",
    detail: "Jantar prático · Foto do prato + ficha visual do guia",
  },
  {
    image: recipeKidsPlate,
    deliverable: materialKidsInfographic,
    title: "Crocante de frango com purê e legumes",
    detail: "Para crianças · Foto do prato + ficha visual do guia",
  },
  {
    image: recipeDessertMousse,
    deliverable: materialDessertInfographic,
    title: "Mousse rápida de chocolate",
    detail: "Sobremesa fácil · Foto do prato + ficha visual do guia",
  },
  {
    image: recipeChickenRice,
    deliverable: recipeChickenRiceInfographic,
    title: "Arroz com frango cremoso",
    detail: "Jantar de casa · Foto do prato + ficha visual do guia",
  },
  {
    image: recipeKidsPancake,
    deliverable: recipeKidsPancakeInfographic,
    title: "Panqueca recheada com queijo",
    detail: "Para crianças · Foto do prato + ficha visual do guia",
  },
  {
    image: recipeDessertPave,
    deliverable: recipeDessertPaveInfographic,
    title: "Pavê cremoso de morango no potinho",
    detail: "Sobremesa rápida · Foto do prato + ficha visual do guia",
  },
];

const materialPreviews = [
  {
    image: "/assets/aistudio/Infogr_fico_de_Macarr_o_Cremoso_de_Uma_Panela_1629e03d.png",
    title: "Ficha visual: Macarrão cremoso de uma panela",
    detail: "Receita 001 de 030 · Separar, preparar e servir",
  },
  {
    image: materialKidsInfographic,
    title: "Prato infantil: Franguinho crocante com purê",
    detail: "Receita visual para agradar as crianças",
  },
  {
    image: materialDessertInfographic,
    title: "Sobremesa rápida: Mousse cremosa de chocolate",
    detail: "Doce prático em cerca de 10 minutos",
  },
  {
    image: materialPlannerInfographic,
    title: "Organizador: Cardápio semanal e lista prática",
    detail: "Planejamento da semana + lista de compras",
  },
];

const targetDesires = [
  "Parar de travar às 19h sem saber o que preparar para o jantar",
  "Cozinhar refeições caseiras em aproximadamente 15 a 30 minutos",
  "Agradar as crianças com pratos gostosos e sem brigas à mesa",
  "Ter opções de sobremesas rápidas e fáceis com ingredientes simples",
  "Aproveitar melhor os alimentos que você já tem na geladeira",
  "Sujar menos louça e ter mais tempo para descansar com a família",
];

const basics = [
  `${offer.recipeCount} receitas práticas (jantares, pratos para crianças e sobremesas fáceis)`,
  "Ingredientes do dia a dia e quantidades exatas",
  "Modo de preparo passo a passo",
  "Tempos estimados e rendimento em porções",
  "Substituições inteligentes e aproveitamento",
  "Dicas de organização e conservação",
  "Guia digital para celular ou computador",
];

const bonuses = [
  "Plano de 30 dias de jantares resolvidos",
  "Seleção especial de pratos que as crianças adoram",
  "Sobremesas caseiras rápidas em até 15 minutos",
  "10 receitas extras de emergência para dias corridos",
  "Lista de compras econômica semanal",
  "Guia de substituições, congelamento e conservação",
];

const bonusCards = [
  {
    icon: Calendar,
    image: bonus01Img,
    badge: "BÔNUS 01",
    title: "Plano de 30 dias de jantares resolvidos",
    text: "Sugestões organizadas dia a dia para você abrir o guia e já saber o que fazer sem pensar do zero.",
  },
  {
    icon: Heart,
    image: bonus02Img,
    badge: "BÔNUS 02",
    title: "Seleção de pratos que as crianças adoram",
    text: "Receitas testadas para o paladar infantil, fáceis de mastigar, coloridas e práticas para a rotina.",
  },
  {
    icon: Sparkles,
    image: bonus03Img,
    badge: "BÔNUS 03",
    title: "Sobremesas rápidas em até 15 minutos",
    text: "Doces caseiros simples com poucos ingredientes para fechar a noite sem trabalho na cozinha.",
  },
  {
    icon: Clock3,
    image: bonus04Img,
    badge: "BÔNUS 04",
    title: "10 receitas extras de emergência",
    text: "Opções express para aqueles dias em que você chega tarde e precisa colocar comida na mesa rápido.",
  },
  {
    icon: ShoppingBasket,
    image: bonus05Img,
    badge: "BÔNUS 05",
    title: "Lista de compras econômica semanal",
    text: "Modelo prático separado por categorias para ir ao mercado comprando só o que realmente vai usar.",
  },
  {
    icon: BookmarkCheck,
    image: bonus06Img,
    badge: "BÔNUS 06",
    title: "Guia de substituições e congelamento",
    text: "Como trocar ingredientes pelo que tem em casa, armazenar porções e conservar sem desperdício.",
  },
];

const faqs = [
  [
    "Preciso saber cozinhar?",
    "Você não precisa de experiência avançada. As receitas usam ingredientes do dia a dia e passos simples, sem técnicas complicadas. Você pode adaptar os preparos às suas preferências.",
  ],
  [
    "Quanto tempo leva para preparar os jantares?",
    "Há opções com tempo aproximado de 15 a 30 minutos. O tempo real depende da receita, da sua prática, dos utensílios e dos ingredientes que você já tiver preparados.",
  ],
  [
    "Os ingredientes são caros ou difíceis de encontrar?",
    "A proposta usa alimentos do dia a dia, como arroz, frango, ovos, legumes e itens simples para sobremesas. Inclui substituições para adaptar as receitas ao que você tiver em casa, sem prometer uma economia específica.",
  ],
  [
    "Tem opções para crianças e sobremesas?",
    "Sim! O guia traz pratos pensados para agradar ao paladar das crianças e sobremesas fáceis para fechar a noite, além de dicas para adaptar ingredientes. Nem todas as receitas vão agradar a todas as crianças; se houver alergias ou restrições, confira sempre os ingredientes.",
  ],
  [
    "Qual é a diferença entre o básico e o completo?",
    `O básico, por ${formatPrice(offer.basic.price)}, inclui o e-book com ${offer.recipeCount} receitas e suas orientações. O completo, por ${formatPrice(offer.complete.price)}, adiciona os seis bônus (incluindo os extras de pratos infantis e sobremesas rápidas), um cardápio semanal imprimível, checklist de organização e fichas para suas receitas favoritas. Os bônus não estão incluídos no plano básico.`,
  ],
  [
    "É um livro físico e em qual moeda é pago?",
    "É um material digital para consultar no celular ou no computador, e não um livro impresso. Os preços informados estão em reais brasileiros (BRL). A compra ficará disponível quando o link de pagamento for habilitado. As condições de entrega e reembolso serão confirmadas antes da compra.",
  ],
];

function Brand() {
  return (
    <div className="brand">
      <span className="brand-icon">
        <UtensilsCrossed size={20} />
      </span>
      <span>
        JANTAR NO MODO
        <br />
        SOBREVIVÊNCIA
      </span>
    </div>
  );
}

function Index() {
  const plansRef = useRef<HTMLElement>(null);
  const [sticky, setSticky] = useState(false);
  const [selected, setSelected] = useState<"basic" | "complete" | null>(null);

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

  const purchase = (plan: "basic" | "complete") => {
    const url = offer.checkout[plan];
    if (url) {
      window.location.assign(url);
      return;
    }
    setSelected(plan);
  };

  const CTA = ({ short = false }: { short?: boolean }) => (
    <Button variant="purchase" size="purchase" onClick={showPlans}>
      {short ? "QUERO JANTARES MAIS FÁCEIS" : "QUERO RESOLVER O JANTAR DA MINHA FAMÍLIA"}
      <ArrowRight />
    </Button>
  );

  return (
    <>
      <header className="site-header container">
        <Brand />
        <span className="header-note">
          <BookOpen size={15} /> Seu guia digital de receitas
        </span>
      </header>
      <main>
        <section className="hero container">
          <p className="eyebrow">
            <Leaf size={14} /> Comida de casa. Para a vida real.
          </p>
          <h1>
            {offer.recipeCount} receitas de jantares <span>rápidos e econômicos</span> para aquelas
            noites em que você chega cansada e seus filhos estão com fome.
          </h1>
          <div className="hero-image">
            <img
              src={heroCollage}
              alt="Colagem ilustrativa de pratos do guia Jantar no Modo Sobrevivência com uma cozinheira sorrindo ao centro"
              fetchPriority="high"
              referrerPolicy="no-referrer"
            />
            <span className="image-tag">
              <Heart size={14} /> O jantar, resolvido. A noite, mais tranquila.
            </span>
          </div>
          <p className="hero-copy">
            Mais uma vez você ouve <strong>“Mãe, o que tem pra jantar?”</strong> e não sabe o que
            preparar? Tenha em mãos {offer.recipeCount} ideias simples, com opções de
            aproximadamente 15 a 30 minutos e um passo a passo pronto para seguir.
          </p>
          <div className="hero-bullets">
            {[
              "Sem técnicas complicadas",
              "Ingredientes do dia a dia",
              "Passos claros, menos dúvidas",
            ].map((t) => (
              <span key={t}>
                <Check />
                {t}
              </span>
            ))}
          </div>
          <CTA />
          <p className="micro">
            <Smartphone size={13} /> Guia digital · Plano básico por{" "}
            {formatPrice(offer.basic.price)}
          </p>
        </section>
        <section className="section carousel-section">
          <div className="section-heading container">
            <p className="eyebrow">Simples, caseiras, possíveis</p>
            <h2>Mais ideias. Menos “e agora, o que eu faço?”</h2>
            <p>
              Uma amostra dos jantares práticos, pratos que as crianças adoram e sobremesas fáceis
              que inspiram este guia de receitas.
            </p>
          </div>
          <div
            className="carousel-window"
            tabIndex={0}
            aria-label="Exemplos ilustrativos de jantares, pratos infantis e sobremesas"
          >
            <div className="recipe-track">
              {[...recipes, ...recipes].map((r, i) => (
                <figure
                  className="recipe-card recipe-pair-card"
                  key={`${r.title}-${i}`}
                  aria-hidden={i >= recipes.length}
                >
                  <div className="recipe-pair">
                    <img
                      className="recipe-pair-photo"
                      src={r.image}
                      alt={i >= recipes.length ? "" : `Foto real do prato: ${r.title}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    <img
                      className="recipe-pair-sheet"
                      src={r.deliverable}
                      alt={i >= recipes.length ? "" : `Ficha entregável da receita: ${r.title}`}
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
          <p className="example-note">
            Fotografias ilustrativas. Não são depoimentos de compradores.
          </p>
        </section>
        <section className="section fichas-section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Por dentro de cada receita</p>
              <h2>As fichas visuais possuem</h2>
              <p>
                Tudo organizado de forma direta para você bater o olho no celular e já ir para a
                cozinha, sem textos longos ou confusos.
              </p>
            </div>
            <div className="fichas-grid">
              {[
                {
                  icon: UtensilsCrossed,
                  title: "Visualização rápida do prato",
                  text: "Layout limpo para você identificar a receita na hora, incluindo jantares, opções infantis e sobremesas.",
                },
                {
                  icon: ListChecks,
                  title: "Ingredientes com medidas caseiras",
                  text: "Lista organizada com quantidades claras em colheres, xícaras e gramas usando itens do dia a dia.",
                },
                {
                  icon: ChefHat,
                  title: "Passo a passo direto ao ponto",
                  text: "Etapas curtas e fáceis de acompanhar enquanto cozinha, sem termos complicados.",
                },
                {
                  icon: Clock3,
                  title: "Tempo estimado e rendimento",
                  text: "Indicação prática do tempo médio de preparo (como opções de 15 a 30 min) e número de porções.",
                },
                {
                  icon: Repeat,
                  title: "Substituições inteligentes",
                  text: "Sugestões de troca para adaptar a receita ao que você tem na geladeira ou ao gosto das crianças.",
                },
                {
                  icon: BookmarkCheck,
                  title: "Conservação e aproveitamento",
                  text: "Dicas simples de armazenamento e congelamento para facilitar os próximos dias da semana.",
                },
              ].map(({ icon: Icon, title, text }) => (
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
        <section className="urgency-section">
          <div className="container">
            <div className="urgency-box">
              <p className="urgency-badge">
                <Clock3 size={14} /> CONDIÇÃO ESPECIAL DISPONÍVEL HOJE
              </p>
              <h2>Não espere dar 19h e a fome apertar para decidir o jantar de hoje.</h2>
              <p className="urgency-copy">
                Garanta agora o seu guia digital por apenas{" "}
                <strong>{formatPrice(offer.basic.price)}</strong> no plano básico (valor de
                referência {formatPrice(offer.basic.anchor)}) ou leve o Kit Completo com os{" "}
                {offer.complete.bonusCount} bônus por{" "}
                <strong>{formatPrice(offer.complete.price)}</strong> antes que essa condição saia do
                ar.
              </p>
              <Button variant="purchase" size="purchase" onClick={showPlans}>
                QUERO GARANTIR OS PLANOS AGORA
                <ArrowRight />
              </Button>
              <p className="micro">
                <Smartphone size={13} /> Material digital · Pagamento único, sem mensalidades
              </p>
            </div>
          </div>
        </section>
        <section className="section target-section">
          <div className="container target-grid">
            <div className="target-media">
              <img
                src={womanCooking}
                alt="Mulher sorrindo em casa preparando um jantar caseiro prático no fogão"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="target-content">
              <p className="eyebrow">Para a sua rotina real</p>
              <h2>Esse material é para você que deseja</h2>
              <ul className="target-list">
                {targetDesires.map((item) => (
                  <li key={item}>
                    <Check />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button variant="purchase" size="purchase" onClick={showPlans}>
                QUERO ESSE MATERIAL AGORA
                <ArrowRight />
              </Button>
            </div>
          </div>
        </section>
        <section className="section material-carousel-section">
          <div className="section-heading container">
            <p className="eyebrow">Por dentro do guia digital</p>
            <h2>Veja como o material é por dentro</h2>
            <p>
              Uma prévia das fichas visuais de receitas, pratos infantis, sobremesas fáceis e
              organizadores que você pode acessar no celular ou computador.
            </p>
          </div>
          <div
            className="carousel-window"
            tabIndex={0}
            aria-label="Prévia ilustrativa das páginas e materiais digitais do guia"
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
            Imagens ilustrativas do material digital em telas e formato imprimível.
          </p>
        </section>
        <section className="section deliverables-section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Conteúdo completo do acesso</p>
              <h2>Tudo o que você vai receber</h2>
              <p>
                Veja exatamente o que acompanha o guia principal e todos os bônus do kit completo
                para resolver seus jantares com tranquilidade.
              </p>
            </div>
            <div className="deliverable-main-card">
              <div className="deliverable-main-media">
                <img
                  src={ebook}
                  alt="Apresentação do guia digital Jantar no Modo Sobrevivência com 30 receitas"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="deliverable-main-info">
                <span className="deliverable-tag">INCLUÍDO NOS DOIS PLANOS</span>
                <h3>
                  Guia Principal: {offer.recipeCount} Receitas de Jantar no Modo Sobrevivência
                </h3>
                <p className="deliverable-lead">
                  Acesso digital completo para consultar no celular, tablet ou computador sempre que
                  precisar decidir o que cozinhar.
                </p>
                <ul className="deliverable-checklist">
                  {basics.map((item) => (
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
                <Gift size={13} /> EXCLUSIVO DO KIT COMPLETO ({offer.complete.bonusCount} BÔNUS +
                EXTRAS)
              </span>
              <h3>E no Kit Completo você ainda desbloqueia:</h3>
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
                  alt="Mockup dos materiais extras imprimíveis: Cardápio Semanal, Checklist de Cozinha e Fichas de Receitas Favoritas"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="deliverables-extras-info">
                <span className="deliverable-tag bonus-tag">
                  <ListChecks size={13} /> EXTRAS DO KIT COMPLETO
                </span>
                <h3>Cardápio semanal imprimível, checklist e fichas favoritas</h3>
                <p>
                  Além dos {offer.complete.bonusCount} bônus, o Kit Completo também acompanha
                  organizadores prontos para imprimir ou consultar no celular sempre que quiser:
                </p>
                <ul className="deliverable-checklist">
                  <li>
                    <Check />
                    <span>Cardápio semanal imprimível</span>
                  </li>
                  <li>
                    <Check />
                    <span>Checklist de organização da cozinha</span>
                  </li>
                  <li>
                    <Check />
                    <span>Fichas para receitas favoritas da família</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="deliverables-cta">
              <Button variant="purchase" size="purchase" onClick={showPlans}>
                QUERO VER OS PLANOS E GARANTIR AGORA
                <ArrowRight />
              </Button>
              <p className="micro">
                <Smartphone size={13} /> Compare o plano básico ({formatPrice(offer.basic.price)}) e
                o kit completo ({formatPrice(offer.complete.price)}) logo abaixo
              </p>
            </div>
          </div>
        </section>
        <section className="section practice-section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Simples assim</p>
              <h2>Escolha. Prepare. Aproveite.</h2>
              <p>Você não precisa inventar um jantar diferente toda noite.</p>
            </div>
            <div className="practice-grid">
              <figure>
                <img
                  src={phone}
                  alt="Exemplo ilustrativo de uma receita passo a passo consultada no celular"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <figcaption className="step-caption">
                  <span className="step-number">01</span>
                  <div>
                    <h3>Escolha seu jantar</h3>
                    <p>
                      Consulte uma ideia de acordo com o que você tem em casa e a vontade de
                      cozinhar.
                    </p>
                  </div>
                </figcaption>
              </figure>
              <figure>
                <img
                  src={ebook}
                  alt="Apresentação ilustrativa de Jantar no Modo Sobrevivência no tablet e celular"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <figcaption className="step-caption">
                  <span className="step-number">02</span>
                  <div>
                    <h3>Siga os passos</h3>
                    <p>Ingredientes, quantidades e modo de preparo em um só lugar.</p>
                  </div>
                </figcaption>
              </figure>
              <figure>
                <img
                  src={dinner1}
                  alt="Macarrão cremoso caseiro preparado em uma panela"
                  loading="lazy"
                />
                <figcaption className="step-caption">
                  <span className="step-number">03</span>
                  <div>
                    <h3>Compartilhe a mesa</h3>
                    <p>
                      Um jantar caseiro, sem transformar a noite em mais uma tarefa interminável.
                    </p>
                  </div>
                </figcaption>
              </figure>
            </div>
            <p className="example-note">Imagens ilustrativas do guia de receitas e dos preparos.</p>
          </div>
        </section>
        <section className="pause-band">
          <Heart />
          <h2>
            Você já cuidou de todo mundo durante o dia.
            <br />
            Agora, deixe o jantar mais fácil.
          </h2>
          <p>
            Seus filhos estão com fome. Você está cansada. O jantar não precisa ser complicado. Um
            pequeno apoio para essas noites da vida real.
          </p>
          <CTA short />
        </section>
        <section className="section social-proof-section">
          <div className="container">
            <div className="section-heading social-proof-heading">
              <p className="eyebrow">Prova social</p>
              <h2>
                Resultados <span>reais</span> de quem já comprou
              </h2>
              <p>
                Mensagens, prints e fotos enviadas por famílias usando as receitas no dia a dia.
              </p>
            </div>
            <div className="social-proof-visual">
              <img
                src={socialProofImg}
                alt="Depoimentos e fotos reais de clientes no Facebook, WhatsApp e Instagram sobre o guia Jantar no Modo Sobrevivência"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </section>
        <section className="section offer-section" ref={plansRef} id="planos">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Seu próximo jantar começa aqui</p>
              <h2>Escolha o seu plano</h2>
              <p>Selecione o formato que melhor se adapta à sua rotina hoje.</p>
            </div>
            <div className="plans">
              <article className="plan">
                <span className="plan-badge">PREÇO ESPECIAL</span>
                <h3>Guia básico de receitas</h3>
                <p className="plan-description">
                  As {offer.recipeCount} ideias de que você precisa para parar de começar do zero.
                </p>
                <img
                  className="plan-image"
                  src={planoBasicoImg}
                  alt="Mockup do Plano Básico: guia Jantar no Modo Sobrevivência com 30 receitas práticas, fichas e visualização no celular"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <ul className="includes">
                  {basics.map((t) => (
                    <li key={t}>
                      <Check />
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="plan-description">Este plano não inclui os bônus do kit completo.</p>
                <div className="price-area">
                  <p className="anchor">
                    Valor de referência: <s>{formatPrice(offer.basic.anchor)}</s>
                  </p>
                  <p className="price">{formatPrice(offer.basic.price)}</p>
                  <p className="price-sub">Pagamento único · Reais brasileiros (BRL)</p>
                  <Button variant="purchase" size="purchase" onClick={() => purchase("basic")}>
                    QUERO O MEU GUIA
                    <ArrowRight />
                  </Button>
                  {selected === "basic" && (
                    <p role="status" className="checkout-status">
                      Você escolheu o plano básico por {formatPrice(offer.basic.price)}. O link de
                      pagamento ainda não está habilitado. Nenhuma cobrança foi realizada.
                    </p>
                  )}
                </div>
              </article>
              <article className="plan complete">
                <span className="plan-badge">KIT COMPLETO · {offer.complete.bonusCount} BÔNUS</span>
                <h3>O jantar, mais organizado</h3>
                <p className="plan-description">
                  O guia de receitas e um apoio extra para planejar as suas noites.
                </p>
                <img
                  className="plan-image"
                  src={kitCompletoImg}
                  alt="Mockup do Kit Completo: guia principal, cadernos dos 6 bônus, prancheta com cardápio e lista, tablet e celular"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <ul className="includes">
                  <li>
                    <Check />
                    <strong>Todo o conteúdo do plano básico</strong>
                  </li>
                </ul>
                <p className="bonus-title">
                  Além disso, você recebe estes {offer.complete.bonusCount} bônus:
                </p>
                <ul className="includes">
                  {bonuses.map((t, i) => (
                    <li key={t}>
                      <Check />
                      <span>
                        <strong>{String(i + 1).padStart(2, "0")}.</strong> {t}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="plan-description">
                  Também inclui cardápio semanal imprimível, checklist de organização e fichas para
                  suas receitas favoritas.
                </p>
                <div className="price-area">
                  <p className="anchor">
                    Guia de receitas + {offer.complete.bonusCount} bônus + extras
                  </p>
                  <p className="price">{formatPrice(offer.complete.price)}</p>
                  <p className="price-sub">Pagamento único · Reais brasileiros (BRL)</p>
                  <Button variant="purchase" size="purchase" onClick={() => purchase("complete")}>
                    QUERO O KIT COMPLETO
                    <ArrowRight />
                  </Button>
                  {selected === "complete" && (
                    <p role="status" className="checkout-status">
                      Você escolheu o kit completo por {formatPrice(offer.complete.price)}. O link
                      de pagamento ainda não está habilitado. Nenhuma cobrança foi realizada.
                    </p>
                  )}
                </div>
              </article>
            </div>
            <p className="micro">
              <BookOpen size={13} /> Material digital. As imagens de apresentação são ilustrativas.
            </p>
          </div>
        </section>
        <section className="section container">
          <div className="assurance">
            <div className="assurance-icon">
              <ShieldCheck aria-label="Informações de compra" />
            </div>
            <h2>Uma compra com informações claras</h2>
            <p>
              Sem promessas impossíveis e sem bônus escondidos. Cada plano mostra o que inclui e o
              seu preço. As condições de entrega e reembolso serão confirmadas antes de habilitar a
              compra.
            </p>
          </div>
        </section>
        <section className="section faq-section container">
          <div className="section-heading">
            <p className="eyebrow">Antes de decidir</p>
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
            <h3>
              Sua família merece um jantar gostoso.
              <br />E você, uma noite mais tranquila.
            </h3>
            <CTA />
          </div>
        </section>
      </main>
      <footer>
        <div className="container footer-inner">
          <Brand />
          <p>
            © {new Date().getFullYear()} Jantar no Modo Sobrevivência.
            <br />
            Receitas para a vida real, com carinho e sem complicações.
          </p>
        </div>
      </footer>
      <div className={`sticky-offer ${sticky ? "visible" : ""}`} inert={!sticky}>
        <div className="sticky-inner">
          <div className="sticky-price">
            Plano básico<strong>{formatPrice(offer.basic.price)}</strong>
          </div>
          <Button variant="purchase" size="purchase" onClick={showPlans}>
            VER OS PLANOS
            <ArrowRight />
          </Button>
        </div>
      </div>
    </>
  );
}
