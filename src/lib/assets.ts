import manifest from "@/data/asset-manifest.json";

export interface ImageAsset {
  src: string;
  width: number;
  height: number;
  blurDataURL: string;
  /** True when the file is a temporary crop from the mockup, not final art. */
  standIn?: boolean;
}

const assets = manifest as Record<string, Omit<ImageAsset, "src">>;

/** Returns the image if it exists in /public/images, otherwise null so the
 *  caller can render a neutral placeholder. */
export function getAsset(src: string): ImageAsset | null {
  const entry = assets[src];
  return entry ? { src, ...entry } : null;
}
