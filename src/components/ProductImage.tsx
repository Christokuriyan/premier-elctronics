"use client";

import React, { useState } from "react";
import { Box } from "lucide-react";

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function ProductImage({
  src,
  alt,
  className = "h-full w-full object-contain",
  priority = false,
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-slate-50 p-4 text-center text-slate-400">
        <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
          <Box className="h-6 w-6" />
        </div>
        <span className="text-[11px] font-medium line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
