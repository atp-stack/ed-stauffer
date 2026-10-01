import Image from "next/image";
import { site } from "@/data/site";
import { getAsset } from "@/lib/assets";
import { cn } from "@/lib/cn";

interface LegacySealProps {
  /** Rendered diameter in pixels. */
  size?: number;
  priority?: boolean;
  className?: string;
}

const SEAL_ALT = `Seal of ${site.imprint}. ${site.sealText}`;

export function LegacySeal({ size = 144, priority, className }: LegacySealProps) {
  const seal = getAsset("/images/legacy-seal.png");

  if (!seal) {
    return (
      <span
        role="img"
        aria-label={SEAL_ALT}
        className={cn("inline-flex items-center justify-center rounded-full border border-gold bg-navy p-[12%] text-center", className)}
        style={{ width: size, height: size }}
      >
        <span className="font-label uppercase leading-tight tracking-[0.12em] text-gold" style={{ fontSize: size * 0.075 }}>
          {site.imprint}
        </span>
      </span>
    );
  }

  return (
    <Image
      src={seal.src}
      alt={SEAL_ALT}
      width={size}
      height={size}
      priority={priority}
      className={cn("rounded-full drop-shadow-[0_0_28px_rgb(var(--gold)/0.18)]", className)}
    />
  );
}
