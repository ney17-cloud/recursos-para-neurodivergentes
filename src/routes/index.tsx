import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Compass, Instagram, Lightbulb, Sparkles, Shuffle, Clock } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ProductCard } from "@/components/site/ProductCard";
import { NeedFinder } from "@/components/site/NeedFinder";
import { SuggestionDialog } from "@/components/site/SuggestionDialog";
import { ResourceAdvisor } from "@/components/site/ResourceAdvisor";
import { SideLogoPattern } from "@/components/site/SideLogoPattern";
import { openCookieSettings } from "@/components/site/CookieBanner";
import { products, INSTAGRAM_URL } from "@/data/catalog";
import { track } from "@/lib/leads";
import { cn } from "@/lib/utils";
import turismoLogo from "@/assets/turismo-logo-red-transparent.asset.json";
import avatar from "@/assets/avatar-transparent.asset.json";
import recursosLogo from "@/assets/recursos-logo-transparent.asset.json";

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
  ["¿Puedo utilizar los recursos desde mi celular?", "Sí. Todos los archivos se pueden abrir y leer desde el celular, y en los recursos donde la ficha lo indique incluiremos además una versión diseñada específicamente para pantalla móvil (con formato vertical y letra cómoda) junto al PDF imprimible."],
  ["¿Cómo recibiré mi compra?", "Las compras se harán a través de Hotmart. Por ahora no hay ventas abiertas: cuando un recurso esté disponible, recibirás el acceso por Hotmart y su ficha explicará en qué formato se entrega."],
  ["¿Los recursos sustituyen la atención profesional?", "No. Son herramientas de apoyo para el día a día y no reemplazan diagnóstico, terapia ni atención médica o psicológica."],
  ["¿Cómo puedo sugerir una nueva herramienta?", "Usa el botón “Sugerir una idea” en esta página. Leemos todas las propuestas."],
];

function Index() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-y-2 accent-rule bg-background">
        <div className="site-shell grid items-center gap-8 py-12 md:grid-cols-[minmax(0,1fr)_auto] md:py-14">
          <div className="min-w-0 max-w-3xl">
            <div className="w-fit max-w-full text-center">
              <img src={recursosLogo.url} alt="Recursos para NDs" width={262} height={149} className="mx-auto mb-5 h-auto w-40 max-w-full" />
              <p className="text-lg italic text-muted-foreground">¡Hola, cerebro diferente!</p>
            </div>
            <h1 className="font-display mt-3 text-5xl text-foreground sm:text-6xl lg:text-7xl">
              Herramientas para una vida que funcione <span className="text-cool-highlight">contigo</span>, no contra ti.
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground">
              Recursos prácticos para organizarte, cuidar tu energía y hacer las cosas a tu manera. Diseñados pensando en las distintas formas de experimentar el mundo.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/" hash="recursos" onClick={() => track("hero_explore")} className={cn(buttonVariants({ variant: "line", size: "xl" }), "rounded-full")}>
                Explorar recursos <ArrowRight aria-hidden />
              </Link>
              <NeedFinder trigger={<Button variant="line" size="xl" className="rounded-full"><Compass aria-hidden /> Descubrir qué necesito</Button>} />
            </div>
          </div>
          <img src={avatar.url} alt="" aria-hidden className="mx-auto h-auto w-56 shrink-0 sm:w-72 lg:w-96" />
        </div>
      </section>

      {/* VALOR */}
      <section className="border-b-2 accent-rule bg-paper py-20 text-foreground">
        <div className="site-shell">
          <h2 className="font-display max-w-3xl text-4xl sm:text-5xl">
            <span className="text-primary">No necesitas</span> otra lista de cosas que deberías hacer.
          </h2>
          <p className="mt-5 max-w-2xl text-lg opacity-90">
            Estos recursos buscan facilitar tareas específicas con herramientas visuales, instrucciones claras y opciones flexibles. Tú decides qué usar.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { icon: Sparkles, t: "Pensados para la vida cotidiana", d: "Recursos centrados en situaciones reales.", tone: "gradient-warm" },
              { icon: Shuffle, t: "Flexibles", d: "Utiliza únicamente las herramientas que te sirvan.", tone: "gradient-warm" },
              { icon: Clock, t: "A tu ritmo", d: "Sin obligación de completar todo ni seguir una rutina perfecta.", tone: "gradient-warm" },
            ].map((b) => (
              <div key={b.t} className="rounded-xl border border-border p-6">
                <span className={cn("grid size-12 place-items-center rounded-full", b.tone)}><b.icon className="size-5" aria-hidden /></span>
                <h3 className="mt-4 text-xl font-bold">{b.t}</h3>
                <p className="mt-2 opacity-85">{b.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ResourceAdvisor />

      {/* PRODUCTOS */}
      <section id="recursos" className="scroll-mt-20 border-b-2 accent-rule py-20" aria-labelledby="prod-title">
        <div className="site-shell">
          <h2 id="prod-title" className="font-display text-4xl sm:text-5xl">Recursos para la vida real</h2>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">
            Herramientas digitales para situaciones concretas, sin fórmulas mágicas ni exigencias imposibles.
          </p>
          <p className="mt-3 inline-block rounded-full bg-accent px-4 py-2 text-sm font-semibold">
            Próximos lanzamientos · Anótate para recibir acceso anticipado, sin costo ni compromiso.
          </p>
          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </div>
      </section>

      <div className="relative">
        <SideLogoPattern />

        {/* COMUNIDAD */}
        <section className="border-b-2 accent-rule py-20">
          <div className="relative z-20 mx-auto max-w-4xl px-5">
            <div className="py-12 text-center text-foreground sm:py-16">
              <Lightbulb className="mx-auto size-10" aria-hidden />
              <h2 className="font-display mt-4 text-4xl sm:text-5xl">¿Qué te gustaría que fuera más fácil?</h2>
              <p className="mx-auto mt-4 max-w-xl text-lg">
                Cuéntanos qué situaciones cotidianas te cuestan: tus ideas deciden qué creamos.
              </p>
              <SuggestionDialog trigger={<Button variant="brand" size="xl" className="mt-7">Enviar una sugerencia</Button>} />
            </div>
          </div>
        </section>

        {/* SOBRE */}
        <section id="sobre" className="scroll-mt-20 border-b-2 accent-rule bg-paper py-20 text-foreground" aria-labelledby="about-title">
          <div className="relative z-20 mx-auto max-w-3xl px-5 text-center">
            <h2 id="about-title" className="font-display flex flex-col items-center justify-center gap-5 text-4xl sm:text-5xl">
              <span>Un proyecto que nace de</span>
              <img src={turismoLogo.url} alt="Turismo para NDs" loading="lazy" className="block h-24 w-auto max-w-full sm:h-32" />
            </h2>
            <div className="mx-auto mt-8 max-w-2xl space-y-4 text-center text-lg">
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
        <section className="border-b-2 accent-rule py-20" aria-labelledby="faq-title">
          <div className="relative z-20 mx-auto max-w-3xl px-5">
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

        <p className="site-shell relative z-20 pb-8 text-center text-sm text-muted-foreground">© 2026 Recursos para NDs</p>
      </div>
    </>
  );
}
