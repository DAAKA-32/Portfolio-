"use client";

import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
  variant?: "text" | "circular" | "rectangular" | "card";
  width?: string | number;
  height?: string | number;
  lines?: number;
}

export function Skeleton({
  className,
  variant = "rectangular",
  width,
  height,
  lines = 1,
}: SkeletonProps) {
  const baseClasses = "skeleton animate-pulse";

  const variantClasses = {
    text: "h-4 rounded",
    circular: "rounded-full",
    rectangular: "rounded-lg",
    card: "rounded-2xl",
  };

  const style = {
    width: typeof width === "number" ? `${width}px` : width,
    height: typeof height === "number" ? `${height}px` : height,
  };

  if (variant === "text" && lines > 1) {
    return (
      <div className="space-y-2">
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={cn(baseClasses, variantClasses.text, className)}
            style={{
              ...style,
              width: i === lines - 1 ? "75%" : style.width,
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(baseClasses, variantClasses[variant], className)}
      style={style}
    />
  );
}

// Skeleton pour une carte d'activité
export function ActivityCardSkeleton() {
  return (
    <div className="rounded-2xl bg-white/5 border border-white/10 overflow-hidden">
      <Skeleton variant="rectangular" className="aspect-square" />
      <div className="p-5 space-y-4">
        <div className="flex items-start gap-3">
          <Skeleton variant="circular" width={40} height={40} />
          <div className="flex-1 space-y-2">
            <Skeleton variant="text" width="80%" />
            <Skeleton variant="text" width="50%" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10">
          {[1, 2, 3].map((i) => (
            <div key={i} className="text-center space-y-1">
              <Skeleton variant="text" width="60%" className="mx-auto" />
              <Skeleton variant="text" width="40%" height={12} className="mx-auto" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Skeleton pour les stats
export function StatCardSkeleton() {
  return (
    <div className="text-center p-8 rounded-2xl bg-white/5 border border-white/10">
      <Skeleton variant="circular" width={48} height={48} className="mx-auto mb-4" />
      <Skeleton variant="text" width="60%" height={40} className="mx-auto mb-3" />
      <Skeleton variant="text" width="80%" className="mx-auto mb-1" />
      <Skeleton variant="text" width="50%" height={14} className="mx-auto" />
    </div>
  );
}

// Skeleton pour l'image hero
export function HeroImageSkeleton() {
  return (
    <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
      <Skeleton variant="card" className="w-full h-full" />
      <div className="absolute bottom-4 left-4 right-4">
        <Skeleton variant="rectangular" height={60} className="rounded-xl" />
      </div>
    </div>
  );
}

// Skeleton pour la section exploits
export function ExploitSkeleton() {
  return (
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      <Skeleton variant="card" className="aspect-[4/3]" />
      <div className="space-y-4">
        <Skeleton variant="text" width="70%" height={32} />
        <Skeleton variant="text" width="40%" />
        <Skeleton variant="text" lines={3} />
        <div className="grid grid-cols-3 gap-4 mt-6">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} variant="card" height={100} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Skeleton;
