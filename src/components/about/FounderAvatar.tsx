import Image from "next/image";
import { hasFounderPhoto } from "@/lib/founder";
import { cn } from "@/lib/utils";

type FounderAvatarProps = {
  name: string;
  className?: string;
  size?: number;
};

export function FounderAvatar({ name, className, size = 80 }: FounderAvatarProps) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  if (hasFounderPhoto()) {
    return (
      <Image
        src="/team/luis.jpg"
        alt={name}
        width={size}
        height={size}
        className={cn("rounded-2xl object-cover", className)}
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
