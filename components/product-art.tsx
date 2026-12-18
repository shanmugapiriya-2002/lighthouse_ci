import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import type { Product } from "@/lib/products";
import brassDavaraSet from "@/app/assests/kitchenProd1.jpeg";
import clayCookingPot from "@/app/assests/kitchenProd2.png";
import neemSpoonSet from "@/app/assests/kitchenProd3.jpg";
import brassOilLamp from "@/app/assests/kitchenProd4.jpeg";

/** Real product photos. Products without one fall back to the SVG drawing. */
const photos: Record<string, StaticImageData> = {
  "brass-davara-set": brassDavaraSet,
  "clay-cooking-pot": clayCookingPot,
  "neem-spoon-set": neemSpoonSet,
  "brass-oil-lamp": brassOilLamp,
};

const BRASS = "#c98a1b";
const BRASS_DARK = "#96620c";
const CLAY = "#b4532e";
const CLAY_DARK = "#8a3a1c";
const WOOD = "#9a6234";
const WOOD_DARK = "#744520";
const INK = "#2a1a24";
const PLUM = "#8a1550";

const drawings: Record<string, ReactNode> = {
  "brass-davara-set": (
    <>
      <path d="M72 62h56l-7 84H79z" fill={BRASS} />
      <path d="M108 62h20l-7 84h-13z" fill={BRASS_DARK} />
      <rect x="67" y="55" width="66" height="10" rx="5" fill={BRASS_DARK} />
      <path d="M48 118h104l-9 38a8 8 0 0 1-8 6H65a8 8 0 0 1-8-6z" fill={BRASS} />
      <rect x="42" y="111" width="116" height="11" rx="5.5" fill={BRASS_DARK} />
    </>
  ),
  "clay-cooking-pot": (
    <>
      <path d="M44 92h112c8 40-12 70-40 70H84c-28 0-48-30-40-70z" fill={CLAY} />
      <path d="M128 92h28c8 40-12 70-40 70h-12c20-12 28-40 24-70z" fill={CLAY_DARK} />
      <rect x="38" y="82" width="124" height="13" rx="6.5" fill={CLAY_DARK} />
      <path d="M52 82c6-22 26-30 48-30s42 8 48 30z" fill={CLAY} />
      <circle cx="100" cy="46" r="9" fill={CLAY_DARK} />
    </>
  ),
  "neem-spoon-set": (
    <>
      <g transform="rotate(-16 100 170)">
        <rect x="95" y="80" width="10" height="90" rx="5" fill={WOOD_DARK} />
        <ellipse cx="100" cy="62" rx="18" ry="26" fill={WOOD} />
        <path d="M93 50v24M100 48v28M107 50v24" stroke={WOOD_DARK} strokeWidth="3.5" strokeLinecap="round" />
      </g>
      <g transform="rotate(16 100 170)">
        <rect x="95" y="80" width="10" height="90" rx="5" fill={WOOD_DARK} />
        <path d="M84 36h32l-5 50H89z" fill={WOOD} />
      </g>
      <rect x="95" y="74" width="10" height="98" rx="5" fill={WOOD} />
      <ellipse cx="100" cy="54" rx="17" ry="25" fill={WOOD_DARK} />
      <ellipse cx="100" cy="53" rx="11" ry="18" fill={WOOD} />
    </>
  ),
  "brass-oil-lamp": (
    <>
      <path d="M100 26c9 13 11 19 11 25a11 11 0 0 1-22 0c0-6 2-12 11-25z" fill="#f08a12" />
      <path d="M100 40c4 6 5 9 5 12a5 5 0 0 1-10 0c0-3 1-6 5-12z" fill="#fff1b8" />
      <path d="M56 64h88c-3 18-22 26-44 26s-41-8-44-26z" fill={BRASS} />
      <rect x="52" y="59" width="96" height="9" rx="4.5" fill={BRASS_DARK} />
      <rect x="94" y="88" width="12" height="62" fill={BRASS} />
      <ellipse cx="100" cy="106" rx="14" ry="7" fill={BRASS_DARK} />
      <ellipse cx="100" cy="128" rx="11" ry="6" fill={BRASS_DARK} />
      <path d="M60 168c4-14 20-20 40-20s36 6 40 20z" fill={BRASS} />
      <rect x="54" y="164" width="92" height="9" rx="4.5" fill={BRASS_DARK} />
    </>
  ),
  "handloom-towel": (
    <>
      <rect x="54" y="34" width="92" height="126" rx="4" fill="#fff" />
      <path d="M72 34v126M100 34v126M128 34v126" stroke={PLUM} strokeWidth="7" opacity=".75" />
      <path d="M54 58h92M54 84h92M54 110h92M54 136h92" stroke="#1f5f8b" strokeWidth="7" opacity=".65" />
      <path d="M60 160v12M72 160v12M84 160v12M96 160v12M108 160v12M120 160v12M132 160v12M142 160v12" stroke={INK} strokeWidth="2.5" />
    </>
  ),
  "palm-leaf-basket": (
    <>
      <path d="M62 84c0-50 76-50 76 0" fill="none" stroke={WOOD_DARK} strokeWidth="8" />
      <path d="M42 86h116l-14 72a8 8 0 0 1-8 6H64a8 8 0 0 1-8-6z" fill="#dcb366" />
      <path d="M48 104h104M52 124h96M56 144h88" stroke="#a97a2c" strokeWidth="6" />
      <path d="M66 90l8 72M89 90l3 72M111 90l-3 72M134 90l-8 72" stroke="#a97a2c" strokeWidth="4" />
      <rect x="36" y="78" width="128" height="13" rx="6.5" fill={WOOD} />
    </>
  ),
  "filter-coffee-powder": (
    <>
      <path d="M58 52h84l6 112H52z" fill={INK} />
      <path d="M58 52l6-18h72l6 18z" fill={PLUM} />
      <rect x="68" y="78" width="64" height="62" rx="4" fill="#fff" />
      <ellipse cx="100" cy="109" rx="15" ry="21" fill={WOOD_DARK} transform="rotate(24 100 109)" />
      <path d="M107 91c-12 10-2 24-14 36" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
    </>
  ),
  "palm-jaggery": (
    <>
      <path d="M98 148c0-24 14-40 36-40s36 16 36 40z" fill="#5c3212" />
      <path d="M30 148c0-24 14-40 36-40s36 16 36 40z" fill={WOOD_DARK} />
      <path d="M64 108c0-24 14-40 36-40s36 16 36 40z" fill="#5c3212" />
      <path d="M78 96c3-9 9-14 17-16M44 136c3-9 9-14 17-16M112 136c3-9 9-14 17-16" fill="none" stroke="#b98350" strokeWidth="4" strokeLinecap="round" />
      <rect x="22" y="148" width="156" height="10" rx="5" fill="#3f7a4d" />
    </>
  ),
};

/** Decorative: the product name always appears next to it as text. */
export function ProductArt({
  product,
  className = "",
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
}: {
  product: Pick<Product, "slug" | "tint">;
  className?: string;
  /** Rendered width hint for the photo, so the browser picks a small file. */
  sizes?: string;
}) {
  const photo = photos[product.slug];
  if (photo) {
    return (
      <div
        className={`relative overflow-hidden ${className}`}
        style={{ backgroundColor: product.tint }}
      >
        <Image
          src={photo}
          alt=""
          fill
          sizes={sizes}
          placeholder="blur"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      className={className}
      style={{ backgroundColor: product.tint }}
    >
      {drawings[product.slug]}
    </svg>
  );
}
