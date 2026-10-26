import { Link } from "@tanstack/react-router";
import { ArrowRight, FileText } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { formatPrice, getCategory, statusLabel, type Product } from "@/data/catalog";
import { track } from "@/lib/leads";
import { cn } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const cat = getCategory(product.category);
  const Icon = cat?.icon ?? FileText;
  const cta = product.status === "available" ? "Ver recurso" : "Me interesa";
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border-2 border-foreground bg-card shadow-card transition-transform hover:-translate-y-1 motion-reduce:hover:translate-y-0">
      <div className={cn("relative flex h-44 items-center justify-center", product.tone)}>
        <div className="flex h-32 w-24 -rotate-6 flex-col items-center justify-center gap-2 rounded-xl bg-paper p-2 shadow-sticker transition-transform group-hover:rotate-0 motion-reduce:transform-none">
          <Icon className="size-8 text-foreground" aria-hidden />
          <span className="font-display text-center text-xs text-foreground">{product.name}</span>
        </div>
        <span className="absolute left-4 top-4 rounded-full bg-paper px-3 py-1 text-xs font-bold text-foreground">
          {statusLabel[product.status]}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="font-display text-3xl">{product.name}</h3>
        <p className="text-sm"><strong>Para cuando:</strong> {product.problem}</p>
        <p className="text-sm text-muted-foreground"><strong className="text-foreground">Te ayuda a:</strong> {product.benefit}</p>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2 text-xs font-semibold">
          <span className="rounded-full bg-secondary px-3 py-1">{product.format}</span>
          <span className="rounded-full bg-secondary px-3 py-1">{formatPrice(product)}</span>
        </div>
        <Link
          to="/recursos/$slug"
          params={{ slug: product.slug }}
          onClick={() => track("product_cta", product.slug)}
          className={cn(buttonVariants({ variant: product.status === "available" ? "brand" : "line", size: "xl" }), "mt-2 w-full")}
        >
          {cta} <ArrowRight aria-hidden />
        </Link>
      </div>
    </article>
  );
}
