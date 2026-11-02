import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Compass, FileSearch, Download, Instagram, Lightbulb, Sparkles, Shuffle, Clock } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ProductCard } from "@/components/site/ProductCard";
import { NeedFinder } from "@/components/site/NeedFinder";
import { SuggestionDialog } from "@/components/site/SuggestionDialog";
import { openCookieSettings } from "@/components/site/CookieBanner";
import { categories, products, INSTAGRAM_URL } from "@/data/catalog";
import { track } from "@/lib/leads";
import { cn } from "@/lib/utils";
import turismoLogo from "@/assets/turismo-para-nds.asset.json";

const TITLE = "Recursos para NDs · Herramientas para una vida que funcione contigo";
const DESC = "Recursos digitales prácticos para personas neurodivergentes: organización, energía social, sobrecarga sensorial, rutinas y viajes. Un proyecto de Turismo para NDs.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const faqs: [string, string][] = [
  ["¿Qué es Recursos para NDs?", "Una tienda de recursos digitales derivada de Turismo para NDs, con herramientas prácticas para situaciones cotidianas: organización, energía, necesidades sensoriales, rutinas y viajes."],
  ["¿Necesito un diagnóstico para utilizar los recursos?", "No. Son para cualquier persona a la que le sirvan, tenga diagnóstico, sospecha o simplemente sienta que las herramientas tradicionales no le funcionan."],
  ["¿Los productos son físicos o digitales?", "Todos son digitales. Cada ficha indica si el recurso es descargable, imprimible o editable."],
  ["¿Puedo utilizar los recursos desde mi celular?", "Sí, cuando la ficha lo indique. Algunos recursos tendrán versión para celular además del PDF imprimible."],
  ["¿Cómo recibiré mi compra?", "Por ahora no hay ventas abiertas: los recursos están en validación. Cuando un recurso esté disponible, su ficha explicará cómo y en qué formato se entrega."],
  ["¿Los recursos sustituyen la atención profesional?", "No. Son herramientas de apoyo para el día a día y no reemplazan diagnóstico, terapia ni atención médica o psicológica."],
  ["¿Qué sucede si un producto todavía está en desarrollo?", "Puedes tocar “Me interesa” y dejar tu correo. Así sabemos qué crear primero y te avisamos cuando esté listo. No cobramos nada por anotarte."],
  ["¿Cómo puedo sugerir una nueva herramienta?", "Usa el botón “Sugerir una idea” en esta página. Leemos todas las propuestas."],
];

function Index() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-brand-yellow">
        <div className="mx-auto max-w-6xl px-5 py-12 md:py-14">
          <div className="max-w-3xl">
            <p className="font-hand text-2xl text-primary-foreground">¡Hola, cerebro diferente!</p>
            <h1 className="font-display mt-3 text-5xl text-primary sm:text-6xl lg:text-7xl">
              Herramientas para una vida que funcione <span className="text-brand-blue">contigo</span>, no contra ti.
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground">
              Recursos prácticos para organizarte, cuidar tu energía y hacer las cosas a tu manera. Diseñados pensando en las distintas formas de experimentar el mundo.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/" hash="recursos" onClick={() => track("hero_explore")} className={buttonVariants({ variant: "brand", size: "xl" })}>
                Explorar recursos <ArrowRight aria-hidden />
              </Link>
              <NeedFinder trigger={<Button variant="line" size="xl"><Compass aria-hidden /> Descubrir qué necesito</Button>} />
            </div>
          </div>
        </div>
      </section>

      {/* NECESIDADES */}
      <section className="bg-paper py-20" aria-labelledby="needs-title">
        <div className="mx-auto max-w-6xl px-5">
          <h2 id="needs-title" className="font-display max-w-2xl text-4xl sm:text-5xl">¿Qué te gustaría hacer un poco más fácil?</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => {
              const first = products.find((p) => p.category === c.slug);
              return (
                <li key={c.slug}>
                  <Link
                    to={first ? "/recursos/$slug" : "/"}
                    params={first ? { slug: first.slug } : {}}
                    onClick={() => track("category_click", c.slug)}
                    className="group flex h-full flex-col gap-4 rounded-3xl border-2 border-foreground bg-card p-6 transition-transform hover:-translate-y-1 motion-reduce:hover:translate-y-0"
                  >
                    <span className={cn("grid size-14 place-items-center rounded-2xl sticker", c.tone)}><c.icon className="size-6" aria-hidden /></span>
                    <span className="text-xl font-bold">{c.name}</span>
                    <span className="text-muted-foreground">{c.description}</span>
                    <span className="mt-auto inline-flex items-center gap-1 font-semibold text-primary">
                      Ver recursos <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* PRODUCTOS */}
      <section id="recursos" className="scroll-mt-20 py-20" aria-labelledby="prod-title">
        <div className="mx-auto max-w-6xl px-5">
          <h2 id="prod-title" className="font-display text-4xl sm:text-5xl">Recursos para la vida real</h2>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">
            Herramientas digitales para situaciones concretas, sin fórmulas mágicas ni exigencias imposibles.
          </p>
          <p className="mt-3 inline-block rounded-full bg-accent px-4 py-2 text-sm font-semibold">
            Todos están en validación: anótate en los que te interesen y crearemos primero los más pedidos.
          </p>
          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </div>
      </section>

      {/* VALOR */}
      <section className="bg-brand-navy py-20 text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display max-w-3xl text-4xl sm:text-5xl">
            <span className="text-brand-yellow">No necesitas</span> otra lista de cosas que deberías hacer.
          </h2>
          <p className="mt-5 max-w-2xl text-lg opacity-90">
            Estos recursos buscan facilitar tareas específicas con herramientas visuales, instrucciones claras y opciones flexibles. Tú decides qué usar.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { icon: Sparkles, t: "Pensados para la vida cotidiana", d: "Recursos centrados en situaciones reales.", tone: "bg-brand-orange" },
              { icon: Shuffle, t: "Flexibles", d: "Utiliza únicamente las herramientas que te sirvan.", tone: "bg-brand-green" },
              { icon: Clock, t: "A tu ritmo", d: "Sin obligación de completar todo ni seguir una rutina perfecta.", tone: "bg-brand-red" },
            ].map((b) => (
              <div key={b.t} className="rounded-3xl border-2 border-primary-foreground/30 p-6">
                <span className={cn("grid size-12 place-items-center rounded-full", b.tone)}><b.icon className="size-5" aria-hidden /></span>
                <h3 className="mt-4 text-xl font-bold">{b.t}</h3>
                <p className="mt-2 opacity-85">{b.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CÓMO FUNCIONA */}
      <section id="como-funciona" className="scroll-mt-20 bg-paper py-20" aria-labelledby="how-title">
        <div className="mx-auto max-w-6xl px-5">
          <h2 id="how-title" className="font-display text-4xl sm:text-5xl">Cómo funciona</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { icon: Compass, t: "Encuentra tu recurso", d: "Busca uno que responda a una necesidad concreta." },
              { icon: FileSearch, t: "Mira qué incluye", d: "Consulta su contenido, cómo se usa y si es descargable, imprimible o editable." },
              { icon: Download, t: "Accede cuando esté listo", d: "Cuando esté disponible, cómpralo y accede al formato indicado en su ficha. Por ahora, anótate a la lista." },
            ].map((s, n) => (
              <li key={s.t} className="relative rounded-3xl border-2 border-foreground bg-card p-6 shadow-card">
                <span className="font-display absolute -top-5 right-6 grid size-12 place-items-center rounded-full bg-brand-yellow text-2xl sticker">{n + 1}</span>
                <s.icon className="size-8 text-primary" aria-hidden />
                <h3 className="mt-4 text-xl font-bold">{s.t}</h3>
                <p className="mt-2 text-muted-foreground">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* COMUNIDAD */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-5">
          <div className="rounded-[2rem] border-2 border-foreground bg-brand-yellow p-8 text-center text-brand-navy shadow-card sm:p-12">
            <Lightbulb className="mx-auto size-10" aria-hidden />
            <h2 className="font-display mt-4 text-4xl sm:text-5xl">¿Qué te gustaría que fuera más fácil?</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg">
              Aún no tenemos reseñas porque todavía no hay ventas. Mientras tanto, cuéntanos qué situaciones cotidianas te cuestan: tus ideas deciden qué creamos.
            </p>
            <SuggestionDialog trigger={<Button variant="brand" size="xl" className="mt-7">Enviar una sugerencia</Button>} />
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className="scroll-mt-20 bg-brand-red-logo py-20 text-primary-foreground" aria-labelledby="about-title">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <h2 id="about-title" className="font-display text-4xl sm:text-5xl">
            Un proyecto que nace de <span className="text-brand-yellow">Turismo para NDs.</span>
          </h2>
          <img src={turismoLogo.url} alt="Turismo para NDs" width={353} height={337} loading="lazy" className="mx-auto mt-8 h-auto w-56 max-w-full" />
          <div className="mx-auto mt-8 max-w-2xl space-y-4 text-left text-lg">
            <p>Recursos para NDs surge de Turismo para NDs, un proyecto de divulgación sobre neurodivergencia y accesibilidad que busca explorar formas de hacer que las experiencias cotidianas sean más accesibles.</p>
            <p>Esta nueva etapa amplía esa idea con recursos prácticos relacionados con la organización, la energía, las necesidades sensoriales y otras situaciones de la vida diaria.</p>
            <p>El objetivo es desarrollar herramientas que partan de necesidades reales y seguir explorando qué recursos pueden resultar útiles para la comunidad.</p>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" onClick={() => track("instagram_click")}
              className={cn(buttonVariants({ variant: "line", size: "xl" }), "mt-2")}>
              <Instagram aria-hidden /> Seguir a @turismoparands
            </a>
          </div>
        </div>
      </section>


      {/* FAQ */}
      <section className="py-20" aria-labelledby="faq-title">
        <div className="mx-auto max-w-3xl px-5">
          <h2 id="faq-title" className="font-display text-4xl sm:text-5xl">Preguntas frecuentes</h2>
          <Accordion type="single" collapsible className="mt-8">
            {faqs.map(([q, a]) => (
              <AccordionItem key={q} value={q} className="border-b-2">
                <AccordionTrigger className="text-left text-lg font-semibold">{q}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-muted-foreground">
            <button type="button" onClick={openCookieSettings} className="underline underline-offset-4 hover:text-foreground">
              Preferencias de cookies
            </button>
            <Link to="/privacidad" className="underline underline-offset-4 hover:text-foreground">
              Política de privacidad
            </Link>
            <Link to="/terminos" className="underline underline-offset-4 hover:text-foreground">
              Términos
            </Link>
          </div>
        </div>
      </section>

    </>
  );
}
