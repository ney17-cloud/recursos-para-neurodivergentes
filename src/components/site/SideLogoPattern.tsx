import recursosSymbol from "@/assets/recursos-symbol.asset.json";
import { cn } from "@/lib/utils";

type SideLogoPatternProps = {
  className?: string;
  sideWidth?: string;
};

/** Estampado decorativo del símbolo, sin texto ni información adicional. */
export function SideLogoPattern({ className, sideWidth = "max(32px, calc((100% - 64rem) / 2))" }: SideLogoPatternProps) {
  const style = {
    width: sideWidth,
    backgroundImage: `url(${recursosSymbol.url})`,
    backgroundRepeat: "repeat",
    backgroundPosition: "center top",
    backgroundSize: "88px auto",
    maskImage: "linear-gradient(to bottom, transparent, black 8%, black 92%, transparent)",
  };

  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-x-0 inset-y-0 z-10 hidden md:block", className)}>
      <div className="absolute inset-y-0 left-0 opacity-[0.045]" style={style} />
      <div className="absolute inset-y-0 right-0 opacity-[0.045]" style={style} />
    </div>
  );
}
