import { useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import preview1 from "@/assets/preview-1.jpg";
import preview2 from "@/assets/preview-2.jpg";
import hero from "@/assets/hero-collage.jpg";

const views = [
  { src: preview1, alt: "Ejemplo de diseño: tablero semanal de tareas en formato imprimible", label: "Página imprimible", product: "Destraba el Día" },
  { src: preview2, alt: "Ejemplo de diseño: medidor de batería social en celular y tableta", label: "Vista en celular y tableta", product: "Batería Social" },
  { src: hero, alt: "Ejemplo de estilo gráfico: stickers e ilustraciones de la marca", label: "Estilo gráfico y stickers", product: "Todos los recursos" },
];

export function PreviewGallery() {
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState(false);
  const v = views[i];
  const go = (d: number) => setI((x) => (x + d + views.length) % views.length);
  if (!v) return null;

  return (
    <div>
      <div className="relative overflow-hidden rounded-3xl border-2 border-foreground bg-card shadow-card">
        <img src={v.src} alt={v.alt} width={1200} height={912} loading="lazy" className="aspect-[4/3] w-full object-cover" />
        <span className="absolute left-4 top-4 rounded-full bg-brand-yellow px-3 py-1 text-xs font-bold text-brand-navy">
          Ejemplo de diseño · no es contenido final
        </span>
        <Button variant="sun" size="icon" className="absolute right-4 top-4 size-11" onClick={() => setZoom(true)} aria-label="Ampliar imagen">
          <Maximize2 aria-hidden />
        </Button>
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
        <div aria-live="polite">
          <p className="font-semibold">{v.label}</p>
          <p className="text-sm text-muted-foreground">{v.product} · {i + 1} de {views.length}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="line" size="icon" className="size-11" onClick={() => go(-1)} aria-label="Vista anterior"><ChevronLeft aria-hidden /></Button>
          <Button variant="line" size="icon" className="size-11" onClick={() => go(1)} aria-label="Vista siguiente"><ChevronRight aria-hidden /></Button>
        </div>
      </div>
      <Dialog open={zoom} onOpenChange={setZoom}>
        <DialogContent className="max-w-5xl bg-card p-3">
          <DialogTitle className="sr-only">{v.label}</DialogTitle>
          <DialogDescription className="sr-only">Vista ampliada. Ejemplo de diseño conceptual.</DialogDescription>
          <img src={v.src} alt={v.alt} className="w-full rounded-xl" />
          <div className="flex justify-between">
            <Button variant="line" onClick={() => go(-1)}><ChevronLeft aria-hidden /> Anterior</Button>
            <Button variant="line" onClick={() => go(1)}>Siguiente <ChevronRight aria-hidden /></Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
