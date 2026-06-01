import { getImageProps } from "next/image";
import { PORTRAIT_IMAGE } from "@/lib/config";

const HERO_SIZES =
  "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 600px";

/**
 * Preloads the hero LCP image with fetchpriority=high so Lighthouse and
 * browsers discover it from the initial HTML (not only after JS hydration).
 */
export function HeroImagePreload() {
  const {
    props: { srcSet },
  } = getImageProps({
    alt: "",
    src: PORTRAIT_IMAGE,
    fill: true,
    sizes: HERO_SIZES,
    quality: 75,
    priority: true,
  });

  return (
    <link
      rel="preload"
      as="image"
      imageSrcSet={srcSet}
      imageSizes={HERO_SIZES}
      fetchPriority="high"
    />
  );
}
