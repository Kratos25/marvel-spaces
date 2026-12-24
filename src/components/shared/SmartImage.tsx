import Image, { type ImageProps } from "next/image";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = Omit<ImageProps, "src"> & { src?: string | null };

/** next/image with a soft placeholder when no image has been uploaded yet. */
export function SmartImage({ src, alt, className, fill, ...rest }: Props) {
  if (!src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "flex items-center justify-center bg-gradient-to-br from-brand-100 to-sage text-brand-600/50",
          fill && "absolute inset-0",
          className,
        )}
      >
        <ImageIcon className="h-10 w-10" aria-hidden />
      </div>
    );
  }
  return <Image src={src} alt={alt} fill={fill} className={className} {...rest} />;
}
