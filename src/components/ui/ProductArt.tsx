import Image from "next/image";

export type ProductKind = "bottle" | "tote" | "hoodie" | "notebook" | "box" | "cap";

// Product renders live in /public/swag/<kind>.png (transparent background). Fills its parent.
export function ProductArt({ kind, sizes = "(min-width: 768px) 24vw, 60vw", priority = false }: { kind: ProductKind; sizes?: string; priority?: boolean }) {
  return (
    <div className="relative h-full w-full">
      <Image src={`/swag/${kind}.png`} alt="" fill sizes={sizes} priority={priority} className="object-contain" />
    </div>
  );
}
