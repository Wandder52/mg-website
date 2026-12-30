import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { IS_PREVIEW } from "@/lib/preview";

export function Wrap({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}>{children}</div>;
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("mg-eyebrow", className)}>{children}</p>;
}

export function H2({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={cn("mg-hang mt-3 text-3xl font-bold tracking-tight text-mg-ink md:text-[46px] md:leading-[1.1] [&>span]:font-light [&>span]:!text-mg-ink", className)}>
      {children}
    </h2>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "solid",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "accent" | "outline" | "outline-light";
  className?: string;
}) {
  const styles = {
    solid: "bg-mg-teal text-white hover:bg-mg-orange",
    accent: "bg-mg-orange text-white hover:bg-mg-orange-dark",
    outline: "border border-mg-teal text-mg-teal hover:border-mg-orange hover:bg-mg-orange hover:text-white",
    "outline-light": "border border-white/70 text-white hover:border-mg-orange hover:bg-mg-orange",
  }[variant];
  return (
    <Link href={href} className={cn("inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-[15px] font-semibold md:px-7 md:py-4 md:text-base transition-colors duration-300", styles, className)}>
      {typeof children === "string" && children.endsWith("→") ? (
        <>
          {children.slice(0, -1).trimEnd()}
          <span aria-hidden className="mg-arrow">→</span>
        </>
      ) : (
        children
      )}
    </Link>
  );
}

/** Small amber marker shown only on preview builds, for facts that still need confirmation. */
export function ToConfirm({ note = "to confirm" }: { note?: string }) {
  if (!IS_PREVIEW) return null;
  return (
    <span className="ml-2 inline-block rounded-sm bg-amber-100 px-1.5 py-0.5 align-middle text-[10px] font-medium uppercase tracking-wide text-amber-900">
      {note}
    </span>
  );
}

export function PhotoPending({ label, className }: { label?: string; className?: string }) {
  return (
    <div className={cn("mg-pending flex h-full w-full items-center justify-center", className)}>
      <div className="text-center text-xs text-mg-muted">
        <p>Photo pending</p>
        {label && <p className="mt-1 font-medium text-mg-ink/70">{label}</p>}
      </div>
    </div>
  );
}

export function NameTile({ name, className }: { name: string; className?: string }) {
  return (
    <div
      className={cn(
        "flex min-h-[84px] items-center justify-center rounded-xl border border-mg-line bg-white px-4 py-5 text-center text-sm font-semibold text-mg-ink",
        className,
      )}
    >
      {name}
    </div>
  );
}

export function CtaBand({ id }: { id?: string }) {
  return (
    <section id={id} className="bg-mg-night py-16 text-white md:py-20">
      <Wrap>
        <h2 className="text-3xl font-bold tracking-tight md:text-5xl">Get to know <span className="text-[#3fc1c6]">Mega Glass</span></h2>
        <p className="mt-4 max-w-xl text-white/75">
          Prequalifying Mega Glass, checking references or have a question about a project? We are happy to help.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/contact" variant="outline-light">Contact us</ButtonLink>
        </div>
      </Wrap>
    </section>
  );
}

/** Contractor logo tile. The logo is drawn as a mask, so it can change colour on hover (ink, then orange). */
export function LogoTile({
  name,
  logo,
  ratio = 3,
  className,
}: {
  name: string;
  logo?: string;
  ratio?: number;
  className?: string;
}) {
  // Original-colour logos, one tile size for all. Square marks get more height, wide wordmarks more width.
  const box = ratio < 1.4 ? "max-h-[76px] max-w-[64%]" : ratio < 3 ? "max-h-[58px] max-w-[78%]" : ratio < 6 ? "max-h-[46px] max-w-[84%]" : "max-h-[40px] max-w-[92%]";
  return (
    <div
      className={cn(
        "flex h-[120px] items-center justify-center rounded-xl border border-mg-line bg-white px-4 transition duration-200 hover:border-mg-teal/40 hover:shadow-[0_8px_24px_rgba(16,60,67,0.08)]",
        className,
      )}
      title={name}
    >
      {logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={logo} alt={name} loading="lazy" className={cn("h-auto w-auto object-contain", box)} />
      ) : (
        <span className="text-center text-base font-bold uppercase tracking-[0.08em] text-mg-ink">{name}</span>
      )}
    </div>
  );
}
