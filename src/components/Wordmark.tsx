import Image from "next/image";
import { site } from "@/data/site";
import { getAsset } from "@/lib/assets";
import { cn } from "@/lib/cn";

interface WordmarkProps {
  /** Tailwind width classes; height follows the artwork's aspect ratio. */
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/** The client's gold script wordmark. Always the supplied artwork — it is
 *  never re-typeset; the serif fallback only appears if the file is missing. */
export function Wordmark({ className, sizes = "320px", priority }: WordmarkProps) {
  const wordmark = getAsset("/images/wordmark-gold.png");

  if (!wordmark) {
    return <span className={cn("font-display text-h3 font-semibold italic text-gold", className)}>{site.name}</span>;
  }

  return (
    <Image
      src={wordmark.src}
      alt={site.name}
      width={wordmark.width}
      height={wordmark.height}
      sizes={sizes}
      priority={priority}
      className={cn("h-auto", className)}
    />
  );
}
