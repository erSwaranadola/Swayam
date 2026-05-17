"use client";

import Image from "next/image";
import { useState, type ComponentProps } from "react";

const ERROR_IMG_SRC =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg==";

type ImageProps = ComponentProps<typeof Image>;

export type ImageWithFallbackProps = Omit<ImageProps, "src" | "alt"> & {
  src?: string | null;
  alt: string;
};

/**
 * Figma-export helper: uses next/image when possible. External/arbitrary URLs use
 * `unoptimized` so production builds do not require every host in `remotePatterns`.
 */
export function ImageWithFallback({
  src,
  alt,
  className,
  style,
  width = 800,
  height = 600,
  onError,
  ...rest
}: ImageWithFallbackProps) {
  const [didError, setDidError] = useState(false);

  const handleError: NonNullable<ImageProps["onError"]> = (e) => {
    onError?.(e);
    setDidError(true);
  };

  if (didError || !src) {
    return (
      <Image
        src={ERROR_IMG_SRC}
        alt=""
        width={88}
        height={88}
        unoptimized
        className={className}
        style={style}
      />
    );
  }

  const isData = src.startsWith("data:");
  const isLocal = src.startsWith("/");
  const unoptimized = isData || !isLocal;

  return (
    <Image
      {...rest}
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      style={style}
      unoptimized={unoptimized}
      onError={handleError}
    />
  );
}
