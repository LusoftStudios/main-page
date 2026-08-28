"use client";

import { useState } from "react";
import Image from "next/image";
import { FOUNDER_PHOTO_PATH } from "@/lib/founder";
import { cn } from "@/lib/utils";

type FounderAvatarProps = {
  name: string;
  className?: string;
  size?: number;
};

export function FounderAvatar({ name, className, size = 80 }: FounderAvatarProps) {
  const [imageError, setImageError] = useState(false);

  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  if (!imageError) {
    return (
      <Image
        src={FOUNDER_PHOTO_PATH}
        alt={name}
        width={size}
        height={size}
        onError={() => setImageError(true)}
        className={cn("rounded-2xl object-cover object-top", className)}
      />
    );
  }

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 font-display font-bold text-accent",
        className,
      )}
      style={{ width: size, height: size, fontSize: size * 0.35 }}
    >
      {initials}
    </div>
  );
}
