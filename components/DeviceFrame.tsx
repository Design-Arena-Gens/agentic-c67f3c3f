import type { PropsWithChildren } from "react";
import clsx from "clsx";

interface DeviceFrameProps extends PropsWithChildren {
  variant?: "default" | "wide";
}

export function DeviceFrame({ children, variant = "default" }: DeviceFrameProps) {
  return (
    <div
      className={clsx(
        "relative isolate mx-auto flex flex-col overflow-hidden rounded-[36px] border border-white/10 bg-white/5 shadow-[0_30px_80px_rgba(0,0,0,0.55)] backdrop-blur-2xl",
        variant === "wide" ? "w-[360px] max-w-full" : "w-[320px] max-w-full",
        "before:absolute before:inset-[2px] before:-z-10 before:rounded-[34px] before:bg-[#090b18]",
        "after:pointer-events-none after:absolute after:inset-0 after:-z-20 after:rounded-[50px] after:bg-gradient-to-br after:from-arena-glow/30 after:via-transparent after:to-arena-magenta/20"
      )}
    >
      <div className="relative flex-1">{children}</div>
      <div className="mx-auto mb-3 mt-4 h-1.5 w-16 rounded-full bg-white/10" />
    </div>
  );
}
