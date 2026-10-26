import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { track } from "@/lib/leads";
import { cn } from "@/lib/utils";

const links = [
  { hash: "recursos", label: "Recursos" },
  { hash: "como-funciona", label: "Cómo funciona" },
  { hash: "sobre", label: "Sobre el proyecto" },
];

/** Logo temporal: reemplazar por la variante oficial basada en el logo de @turismoparands. */
export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2" aria-label="Recursos para NDs, inicio">
      <span className="grid size-10 place-items-center rounded-full bg-primary font-display text-lg text-primary-foreground sticker" aria-hidden>
        ND
      </span>
      <span className="leading-none">
        <span className="font-display block text-xl">Recursos</span>
        <span className="font-hand block text-sm text-brand-orange-dark">para NDs</span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b-2 border-foreground bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Logo />
        <nav aria-label="Principal" className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link key={l.hash} to="/" hash={l.hash} className="text-sm font-semibold hover:text-primary">
              {l.label}
            </Link>
          ))}
          <Link to="/" hash="recursos" onClick={() => track("nav_explore")} className={buttonVariants({ variant: "brand", size: "default" })}>
            Explorar recursos
          </Link>
        </nav>
        <button
          type="button"
          className="grid size-11 place-items-center rounded-full border-2 border-foreground md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Móvil" className="border-t-2 border-foreground px-5 py-4 md:hidden">
          <ul className="flex flex-col gap-3">
            {links.map((l) => (
              <li key={l.hash}>
                <Link to="/" hash={l.hash} onClick={() => setOpen(false)} className="block py-2 text-lg font-semibold">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/" hash="recursos" onClick={() => { setOpen(false); track("nav_explore"); }} className={cn(buttonVariants({ variant: "brand", size: "xl" }), "w-full")}>
                Explorar recursos
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
