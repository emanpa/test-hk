import Image from "next/image";
import { cn } from "@/lib/cn";

type BrandLogoProps = {
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  variant?: "academy" | "training";
};

export function BrandLogo({
  className,
  imageClassName,
  priority = false,
  variant = "academy",
}: BrandLogoProps) {
  const logo =
    variant === "training"
      ? {
          src: "/media/hk-training-logo.png",
          alt: "HK Training",
        }
      : {
          src: "/media/hk-academy-logo.png",
          alt: "HK Academy",
        };

  return (
    <span
      className={cn(
        "relative block aspect-square w-12 shrink-0",
        className
      )}
    >
      <Image
        src={logo.src}
        alt={logo.alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 48px, 72px"
        className={cn("object-contain", imageClassName)}
      />
    </span>
  );
}
