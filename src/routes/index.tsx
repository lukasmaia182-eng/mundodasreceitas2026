import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChefHat,
  Clock3,
  Heart,
  Leaf,
  ShieldCheck,
  Smartphone,
  UtensilsCrossed,
  Wallet,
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
import dinner2 from "@/assets/dinner-2.webp";
import dinner3 from "@/assets/dinner-3.webp";
import dinner4 from "@/assets/dinner-4.webp";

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
    image: dinner1,
    title: "Macarrão cremoso de uma panela só",
    detail: "Menos louça, mais praticidade",
  },
  {
    image: dinner2,
    title: "Omelete recheada",
    detail: "Ingredientes que você já conhece",
  },
  {
    image: dinner3,
    title: "Arroz com ovos e legumes",
    detail: "Dê uma nova cara ao que você já tem",
  },
  {
    image: dinner4,
    title: "Cuscuz de milho com frango",
    detail: "Uma ideia para compartilhar em família",
  },
];

const basics = [
  `${offer.recipeCount} receitas práticas e econômicas`,
  "Ingredientes e quantidades especificadas",
  "Modo de preparo passo a passo",
  "Tempos estimados e porções",
  "Substituições e aproveitamento de alimentos",
  "Dicas de organização e conservação",
  "Guia digital para celular ou computador",
];

const bonuses = [
  "Plano de 30 dias de jantares resolvidos",
  "10 receitas extras de emergência",
  "30 combinações para variar o cardápio",
  "Lista de compras econômica semanal",
  "Guia de substituições inteligentes",
  "Organização, congelamento e conservação",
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
    "A proposta usa alimentos do dia a dia, como arroz, frango, ovos e legumes. Inclui substituições para adaptar as receitas ao que você tiver em casa, sem prometer uma economia específica.",
  ],
  [
    "Posso adaptar as receitas para os meus filhos?",
    "Sim. Você pode ajustar ingredientes e combinações de acordo com as preferências e necessidades da sua família. Nem todas as receitas vão agradar a todas as crianças. Se houver alergias ou restrições, confira sempre os ingredientes.",
  ],
  [
    "Qual é a diferença entre o básico e o completo?",
    `O básico, por ${formatPrice(offer.basic.price)}, inclui o e-book com ${offer.recipeCount} receitas e suas orientações. O completo, por ${formatPrice(offer.complete.price)}, adiciona os seis bônus, um cardápio semanal imprimível, uma lista de organização e fichas para suas receitas favoritas. Os bônus não estão incluídos no plano básico.`,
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
        <section className="section container">
          <div className="section-heading">
            <p className="eyebrow">Pensado para a sua rotina</p>
            <h2>Para você, que quer...</h2>
          </div>
          <div className="desires">
            {[
              {
                icon: Clock3,
                title: "Parar de pensar tanto no jantar",
                text: "Ter ideias organizadas quando a sua energia já está no mínimo.",
              },
              {
                icon: Wallet,
                title: "Aproveitar o que tem em casa",
                text: "Usar ingredientes do dia a dia e dar novas opções ao seu cardápio.",
              },
              {
                icon: ChefHat,
                title: "Cozinhar sem complicação",
                text: "Seguir passos simples, com opções de poucas etapas e menos louça.",
              },
              {
                icon: Heart,
                title: "Aproveitar mais a sua família",
                text: "Gastar menos energia decidindo o que fazer e viver a noite com mais calma.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <div className="desire" key={title}>
                <Icon />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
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
        <section className="section carousel-section">
          <div className="section-heading container">
            <p className="eyebrow">Simples, caseiras, possíveis</p>
            <h2>Mais ideias. Menos “e agora, o que eu faço?”</h2>
            <p>Uma amostra do tipo de jantar que inspira este guia de receitas.</p>
          </div>
          <div
            className="carousel-window"
            tabIndex={0}
            aria-label="Exemplos ilustrativos de jantares"
          >
            <div className="recipe-track">
              {[...recipes, ...recipes].map((r, i) => (
                <figure
                  className="recipe-card"
                  key={`${r.title}-${i}`}
                  aria-hidden={i >= recipes.length}
                >
                  <img src={r.image} alt={i >= recipes.length ? "" : r.title} loading="lazy" />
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
        <section className="section offer-section" ref={plansRef} id="planos">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Seu próximo jantar começa aqui</p>
              <h2>Tudo o que você vai receber</h2>
              <p>Escolha o apoio que melhor se adapta à sua rotina.</p>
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
                  src={ebook}
                  alt="Guia digital com 30 jantares práticos"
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
                  src={ebook}
                  alt="Apresentação do guia de receitas incluído no kit completo"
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
