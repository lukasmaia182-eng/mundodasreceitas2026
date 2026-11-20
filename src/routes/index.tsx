import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, BookOpen, Check, ChefHat, Clock3, Heart, Leaf, ShieldCheck, Smartphone, UtensilsCrossed, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { offer, formatPrice } from "@/lib/offer";
import familyDinner from "@/assets/family-dinner.webp";
import ebook from "@/assets/ebook-kit.webp";
import phone from "@/assets/recipe-phone.webp";
import dinner1 from "@/assets/dinner-1.webp";
import dinner2 from "@/assets/dinner-2.webp";
import dinner3 from "@/assets/dinner-3.webp";
import dinner4 from "@/assets/dinner-4.webp";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Cena en Modo Supervivencia | 30 recetas para tu familia" },
    { name: "description", content: "Resuelve la cena con 30 recetas caseras, ingredientes cotidianos y pasos sencillos. Plan básico R$10,00 y kit completo R$29,90." },
    { property: "og:title", content: "Cena en Modo Supervivencia | La cena, resuelta" },
    { property: "og:description", content: "Menos tiempo pensando en la cena. Más tiempo con tu familia. Descubre el recetario digital de 30 cenas prácticas." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const recipes = [
  { image: dinner1, title: "Pasta cremosa en una olla", detail: "Menos utensilios, más practicidad" },
  { image: dinner2, title: "Omelette con relleno", detail: "Ingredientes que ya conoces" },
  { image: dinner3, title: "Arroz con huevos y verduras", detail: "Dale otra vida a lo que tienes" },
  { image: dinner4, title: "Cuscús de maíz con pollo", detail: "Una idea para compartir en familia" },
];
const basics = ["30 recetas prácticas y económicas", "Ingredientes y cantidades especificadas", "Preparación paso a paso", "Tiempos estimados y porciones", "Sustituciones y aprovechamiento de alimentos", "Consejos de organización y conservación", "Guía digital para celular o computadora"];
const bonuses = ["Plan de 30 días de cenas resueltas", "10 recetas extra de emergencia", "30 combinaciones para variar el menú", "Lista de compras económica semanal", "Guía de sustituciones inteligentes", "Organización, congelación y conservación"];
const faqs = [
  ["¿Necesito saber cocinar?", "No necesitas experiencia avanzada. Las recetas usan ingredientes cotidianos y pasos sencillos, sin técnicas complicadas. Puedes adaptar las preparaciones a tus preferencias."],
  ["¿Cuánto tiempo lleva preparar las cenas?", "Hay opciones con tiempos aproximados de 15 a 30 minutos. El tiempo real depende de la receta, tu experiencia, los utensilios y los ingredientes que tengas preparados."],
  ["¿Los ingredientes son caros o difíciles de encontrar?", "La propuesta utiliza alimentos cotidianos, como arroz, pollo, huevos y verduras. Incluye sustituciones para adaptar las recetas a lo que tengas disponible, sin garantizar un ahorro específico."],
  ["¿Puedo adaptar las recetas para mis hijos?", "Sí. Puedes ajustar ingredientes y combinaciones según las preferencias y necesidades de tu familia. No todas las recetas gustarán a todos los niños. Si hay alergias o restricciones, revisa siempre los ingredientes."],
  ["¿Qué diferencia hay entre el básico y el completo?", "El básico, por R$10,00, incluye el e-book con 30 recetas y sus orientaciones. El completo, por R$29,90, añade los seis bonos, un menú semanal imprimible, una lista de organización y fichas para tus recetas favoritas. Los bonos no están incluidos en el básico."],
  ["¿Es un libro físico y en qué moneda se paga?", "Es un material digital para consultar en el celular o la computadora, no un libro impreso. Los precios indicados están en reales brasileños (BRL). La compra estará disponible cuando se habilite el enlace de pago. Las condiciones de entrega y reembolso se confirmarán antes de comprar."],
];
function Brand() { return <div className="brand"><span className="brand-icon"><UtensilsCrossed size={20} /></span><span>CENA EN MODO<br />SUPERVIVENCIA</span></div>; }
function Index() {
  const plansRef = useRef<HTMLElement>(null);
  const [sticky, setSticky] = useState(false);
  const [selected, setSelected] = useState<"basic" | "complete" | null>(null);
  useEffect(() => {
    const update = () => setSticky(window.scrollY > 750 && (plansRef.current?.getBoundingClientRect().top ?? 0) > window.innerHeight);
    update(); window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const showPlans = () => plansRef.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  const purchase = (plan: "basic" | "complete") => {
    const url = offer.checkout[plan];
    if (url) { window.location.assign(url); return; }
    setSelected(plan);
  };
  const CTA = ({ short = false }: { short?: boolean }) => <Button variant="purchase" size="purchase" onClick={showPlans}>{short ? "QUIERO CENAS MÁS FÁCILES" : "QUIERO RESOLVER LA CENA DE MI FAMILIA"}<ArrowRight /></Button>;
  return <>
    <header className="site-header container"><Brand /><span className="header-note"><BookOpen size={15} /> Tu recetario digital</span></header>
    <main>
      <section className="hero container">
        <p className="eyebrow"><Leaf size={14} /> Comida de casa. Para la vida real.</p>
        <h1>30 recetas de cenas <span>rápidas y económicas</span> para esas noches en las que llegas cansada y tus hijos tienen hambre.</h1>
        <div className="hero-image"><img src={familyDinner} alt="Cena casera de arroz con pollo cremoso, verduras y ensalada" fetchPriority="high" /><span className="image-tag"><Heart size={14} /> La cena, resuelta. La noche, más tranquila.</span></div>
        <p className="hero-copy">¿Otra vez escuchas <strong>“Mamá, ¿qué hay para cenar?”</strong> y no sabes qué preparar? Ten a mano 30 ideas sencillas, con opciones de aproximadamente 15 a 30 minutos y un paso a paso listo para seguir.</p>
        <div className="hero-bullets">{["Sin técnicas complicadas", "Ingredientes del día a día", "Pasos claros, menos dudas"].map(t => <span key={t}><Check />{t}</span>)}</div>
        <CTA /><p className="micro"><Smartphone size={13} /> Recetario digital · Plan básico por {formatPrice(offer.basic.price)}</p>
      </section>
      <section className="section practice-section">
        <div className="container"><div className="section-heading"><p className="eyebrow">Así de sencillo</p><h2>Elige. Prepara. Disfruta.</h2><p>No necesitas inventar una cena diferente cada noche.</p></div>
          <div className="practice-grid">
            <figure><img src={phone} alt="Ejemplo ilustrativo de una receta paso a paso consultada en el celular" loading="lazy" /><figcaption className="step-caption"><span className="step-number">01</span><div><h3>Elige tu cena</h3><p>Consulta una idea según lo que tengas y las ganas de cocinar.</p></div></figcaption></figure>
            <figure><img src={ebook} alt="Presentación ilustrativa de Cena en Modo Supervivencia en tablet y celular" loading="lazy" /><figcaption className="step-caption"><span className="step-number">02</span><div><h3>Sigue los pasos</h3><p>Ingredientes, cantidades y preparación en un solo lugar.</p></div></figcaption></figure>
            <figure><img src={dinner1} alt="Pasta cremosa casera preparada en una olla" loading="lazy" /><figcaption className="step-caption"><span className="step-number">03</span><div><h3>Comparte la mesa</h3><p>Una cena casera, sin convertir la noche en otra tarea interminable.</p></div></figcaption></figure>
          </div><p className="example-note">Imágenes ilustrativas del recetario y de las preparaciones.</p>
        </div>
      </section>
      <section className="section container"><div className="section-heading"><p className="eyebrow">Pensado para tu rutina</p><h2>Para ti, que quieres...</h2></div><div className="desires">
        {[{ icon: Clock3, title: "Dejar de pensar tanto en la cena", text: "Tener ideas organizadas cuando tu energía ya está al mínimo." }, { icon: Wallet, title: "Aprovechar lo que tienes en casa", text: "Usar ingredientes cotidianos y dar nuevas opciones a tu menú." }, { icon: ChefHat, title: "Cocinar sin complicarte", text: "Seguir pasos sencillos, con opciones de pocas etapas y menos utensilios." }, { icon: Heart, title: "Disfrutar más de tu familia", text: "Dedicar menos energía a decidir qué preparar y vivir la noche con más calma." }].map(({icon: Icon, title, text}) => <div className="desire" key={title}><Icon /><div><h3>{title}</h3><p>{text}</p></div></div>)}
      </div></section>
      <section className="pause-band"><Heart /><h2>Ya cuidaste de todos durante el día.<br />Ahora, deja que la cena sea más fácil.</h2><p>Tus hijos tienen hambre. Tú estás cansada. La cena no tiene por qué ser complicada. Un pequeño apoyo para esas noches de la vida real.</p><CTA short /></section>
      <section className="section carousel-section"><div className="section-heading container"><p className="eyebrow">Sencillas, caseras, posibles</p><h2>Más ideas. Menos “¿y ahora qué?”</h2><p>Un vistazo al tipo de cenas que inspira este recetario.</p></div><div className="carousel-window" tabIndex={0} aria-label="Ejemplos ilustrativos de cenas"><div className="recipe-track">{[...recipes, ...recipes].map((r,i) => <figure className="recipe-card" key={`${r.title}-${i}`} aria-hidden={i >= recipes.length}><img src={r.image} alt={i >= recipes.length ? "" : r.title} loading="lazy" /><figcaption>{r.title}</figcaption><p>{r.detail}</p></figure>)}</div></div><p className="example-note">Fotografías ilustrativas. No son testimonios de compradores.</p></section>
      <section className="section offer-section" ref={plansRef} id="planes"><div className="container"><div className="section-heading"><p className="eyebrow">Tu próxima cena empieza aquí</p><h2>Todo lo que vas a recibir</h2><p>Elige el apoyo que mejor se adapta a tu rutina.</p></div><div className="plans">
        <article className="plan"><span className="plan-badge">PRECIO ESPECIAL</span><h3>Recetario básico</h3><p className="plan-description">Las 30 ideas que necesitas para dejar de empezar de cero.</p><img className="plan-image" src={ebook} alt="Guía digital de 30 cenas prácticas" loading="lazy" /><ul className="includes">{basics.map(t => <li key={t}><Check />{t}</li>)}</ul><p className="plan-description">Este plan no incluye los bonos del kit completo.</p><div className="price-area"><p className="anchor">Valor de referencia: <s>{formatPrice(offer.basic.anchor)}</s></p><p className="price">{formatPrice(offer.basic.price)}</p><p className="price-sub">Pago único · Reales brasileños (BRL)</p><Button variant="purchase" size="purchase" onClick={() => purchase("basic")}>QUIERO MI RECETARIO<ArrowRight /></Button>{selected === "basic" && <p role="status" className="checkout-status">Elegiste el básico por R$10,00. El enlace de pago aún no está habilitado. No se realizó ningún cobro.</p>}</div></article>
        <article className="plan complete"><span className="plan-badge">KIT COMPLETO · 6 BONOS</span><h3>La cena, más organizada</h3><p className="plan-description">El recetario y un apoyo extra para planificar tus noches.</p><img className="plan-image" src={ebook} alt="Presentación del recetario incluido en el kit completo" loading="lazy" /><ul className="includes"><li><Check /><strong>Todo el contenido del plan básico</strong></li></ul><p className="bonus-title">Además, recibes estos 6 bonos:</p><ul className="includes">{bonuses.map((t,i) => <li key={t}><Check /><span><strong>{String(i+1).padStart(2,"0")}.</strong> {t}</span></li>)}</ul><p className="plan-description">También incluye menú semanal imprimible, checklist de organización y fichas para tus recetas favoritas.</p><div className="price-area"><p className="anchor">Recetario + 6 bonos + extras</p><p className="price">{formatPrice(offer.complete.price)}</p><p className="price-sub">Pago único · Reales brasileños (BRL)</p><Button variant="purchase" size="purchase" onClick={() => purchase("complete")}>QUIERO EL KIT COMPLETO<ArrowRight /></Button>{selected === "complete" && <p role="status" className="checkout-status">Elegiste el completo por R$29,90. El enlace de pago aún no está habilitado. No se realizó ningún cobro.</p>}</div></article>
      </div><p className="micro"><BookOpen size={13} /> Material digital. Las imágenes de presentación son ilustrativas.</p></div></section>
      <section className="section container"><div className="assurance"><div className="assurance-icon"><ShieldCheck aria-label="Información de compra" /></div><h2>Una compra con información clara</h2><p>Sin promesas imposibles y sin bonos escondidos. Cada plan muestra lo que incluye y su precio. Las condiciones de entrega y reembolso se confirmarán antes de habilitar la compra.</p></div></section>
      <section className="section faq-section container"><div className="section-heading"><p className="eyebrow">Antes de decidir</p><h2>Resolvemos tus dudas</h2></div><Accordion type="single" collapsible className="faq-list">{faqs.map(([q,a],i) => <AccordionItem value={`faq-${i}`} key={q}><AccordionTrigger>{q}</AccordionTrigger><AccordionContent><p>{a}</p></AccordionContent></AccordionItem>)}</Accordion><div className="closing"><h3>Tu familia merece una cena rica.<br />Y tú, una noche más tranquila.</h3><CTA /></div></section>
    </main>
    <footer><div className="container footer-inner"><Brand /><p>© {new Date().getFullYear()} Cena en Modo Supervivencia.<br />Recetas para la vida real, con cariño y sin complicaciones.</p></div></footer>
    <div className={`sticky-offer ${sticky ? "visible" : ""}`} inert={!sticky}><div className="sticky-inner"><div className="sticky-price">Recetario básico<strong>{formatPrice(offer.basic.price)}</strong></div><Button variant="purchase" size="purchase" onClick={showPlans}>VER LOS PLANES<ArrowRight /></Button></div></div>
  </>;
}
