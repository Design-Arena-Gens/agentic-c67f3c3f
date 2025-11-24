import clsx from "clsx";

interface GlowAvatarProps {
  color: string;
  accent?: string;
  imageUrl?: string;
  initials?: string;
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: "h-12 w-12",
  md: "h-16 w-16",
  lg: "h-20 w-20"
} as const;

export function GlowAvatar({ color, accent, imageUrl, initials = "AI", size = "md" }: GlowAvatarProps) {
  return (
    <div
      className={clsx(
        "relative flex items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-white/5",
        sizeMap[size]
      )}
      style={{
        boxShadow: `0 0 28px ${color}40`
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(120% 120% at 50% 20%, ${color}55 0%, transparent 65%)`
        }}
      />
      {imageUrl ? (
        <img src={imageUrl} alt={initials} className="relative h-full w-full object-cover" />
      ) : (
        <span className="relative text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
          {initials}
        </span>
      )}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `linear-gradient(135deg, ${accent ?? color}30, transparent)`
        }}
      />
    </div>
  );
}
