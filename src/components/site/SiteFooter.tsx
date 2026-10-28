import { Link } from "@tanstack/react-router";
import { Instagram, Mail } from "lucide-react";
import { INSTAGRAM_URL, CONTACT_EMAIL } from "@/data/catalog";
import mark from "@/assets/recursos-mark.png";

export function SiteFooter() {
  return (
    <footer className="bg-brand-navy text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <img src={mark} alt="" width={96} height={96} className="mb-5 size-20 rounded-2xl bg-primary-foreground object-contain p-2" />
          <p className="font-display text-3xl">Recursos <span className="font-hand normal-case text-brand-yellow">para NDs</span></p>
          <p className="mt-3 max-w-xs text-sm opacity-85">
            Herramientas digitales para la vida cotidiana neurodivergente. Un proyecto de Turismo para NDs.
          </p>
        </div>
        <div className="space-y-2 text-sm">
          <p className="font-semibold text-brand-yellow">Proyecto</p>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="block hover:underline">Turismo para NDs</a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:underline">
            <Instagram className="size-4" aria-hidden /> @turismoparands
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-start gap-2 hover:underline"><Mail className="mt-0.5 size-4 shrink-0" aria-hidden /><span className="break-all">{CONTACT_EMAIL}</span></a>
        </div>
        <div className="space-y-2 text-sm">
          <p className="font-semibold text-brand-yellow">Legal</p>
          <Link to="/privacidad" className="block hover:underline">Política de privacidad</Link>
          <Link to="/terminos" className="block hover:underline">Términos y condiciones</Link>
          <p className="opacity-75">Política de compra y reembolsos: se publicará antes de abrir ventas.</p>
        </div>
      </div>
      <p className="border-t border-primary-foreground/20 py-5 text-center text-xs opacity-75">
        © {new Date().getFullYear()} Recursos para NDs. Los recursos no sustituyen la atención profesional.
      </p>
    </footer>
  );
}
