import { createFileRoute } from "@tanstack/react-router";
import { CONTACT_EMAIL, INSTAGRAM_URL } from "@/data/catalog";

export const Route = createFileRoute("/privacidad")({
  head: () => ({
    meta: [
      { title: "Política de privacidad · Recursos para NDs" },
      { name: "description", content: "Cómo Recursos para NDs trata los correos de la lista de espera y las sugerencias." },
      { property: "og:title", content: "Política de privacidad · Recursos para NDs" },
      { property: "og:description", content: "Cómo tratamos tus datos en Recursos para NDs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <article className="mx-auto max-w-3xl space-y-4 px-5 py-16 text-lg">
      <p className="rounded-xl bg-accent p-4 text-sm font-semibold">Borrador provisional: esta política aún no es definitiva y debe revisarse antes de abrir ventas.</p>
      <h1 className="font-display text-5xl">Política de privacidad</h1>
      <p>Solo guardamos el correo que nos das con tu permiso, junto con el recurso que te interesó, para avisarte de novedades sobre ese recurso.</p>
      <p>Si envías una sugerencia, guardamos el texto y, de forma opcional, tu correo.</p>
      <p>También registramos clics anónimos en algunos botones para saber qué recursos interesan más. No incluyen datos personales.</p>
      <p>No pedimos ni guardamos datos de salud ni datos de tarjetas. No vendemos ni compartimos tu correo.</p>
      <p>Para pedir que borremos tus datos, escríbenos a <a className="text-brand-orange-dark underline break-all" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> o por mensaje directo a <a className="text-brand-orange-dark underline" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">@turismoparands en Instagram</a>.</p>
    </article>
  ),
});
