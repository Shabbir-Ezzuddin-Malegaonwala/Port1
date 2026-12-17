import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * A third party's logo, whole and at a readable size, on a light plate. Give it
 * a height; the name always stands beside it as text, so the image is decorative.
 */
export function LogoPlate({
  src,
  className,
}: {
  src: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "block w-full shrink-0 rounded-[calc(var(--radius-card)-6px)] bg-white p-5",
        className,
      )}
    >
      <span className="relative block h-full">
        <Image
          src={src}
          alt=""
          fill
          sizes="(min-width: 1024px) 500px, 90vw"
          className="object-contain"
        />
      </span>
    </span>
  );
}
