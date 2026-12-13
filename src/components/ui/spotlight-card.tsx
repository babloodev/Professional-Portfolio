import type { HTMLAttributes } from "react";
import { useSpotlight } from "@/hooks/use-spotlight";
import { cn } from "@/lib/utils";

type Props = HTMLAttributes<HTMLDivElement> & { tilt?: number };

/** Card surface with cursor light, gradient hairline border and an optional subtle tilt. */
export function SpotlightCard({ className, tilt = 3, children, ...rest }: Props) {
  const ref = useSpotlight<HTMLDivElement>({ tilt });
  return (
    <div
      ref={ref}
      className={cn(
        "spotlight spotlight-border rounded-2xl bg-card/70 shadow-sm transition-[transform,box-shadow] duration-300 ease-out will-change-transform hover:shadow-xl",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
