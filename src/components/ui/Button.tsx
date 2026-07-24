"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import Link from "next/link";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "ref"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  external?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  children: React.ReactNode;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-[#FFC93E] text-[#17150F] hover:bg-[#FFD666] hover:shadow-xl hover:shadow-[#FFC93E]/40",
  secondary:
    "bg-[#F5F2EA] text-[#17150F] hover:bg-white hover:shadow-xl",
  outline:
    "bg-transparent text-white border border-white/20 hover:bg-white/[0.06] hover:border-[#FFC93E]/50",
  ghost:
    "bg-transparent text-[#B7B0A3] hover:text-white hover:bg-white/5",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs md:text-sm gap-1.5",
  md: "px-6 py-3 text-sm md:text-base gap-2",
  lg: "px-8 py-4 text-base md:text-lg gap-3",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      href,
      external = false,
      loading = false,
      icon,
      iconPosition = "right",
      children,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles = cn(
      "inline-flex items-center justify-center font-semibold rounded-full transition-all duration-300",
      "disabled:opacity-50 disabled:cursor-not-allowed",
      variants[variant],
      sizes[size],
      className
    );

    const content = (
      <>
        {loading ? (
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-4 h-4 border-2 border-current border-t-transparent rounded-full"
          />
        ) : (
          <>
            {icon && iconPosition === "left" && (
              <span className="transition-transform duration-300 group-hover:-translate-x-0.5">
                {icon}
              </span>
            )}
            <span>{children}</span>
            {icon && iconPosition === "right" && (
              <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                {icon}
              </span>
            )}
          </>
        )}
      </>
    );

    const motionProps = {
      whileHover: disabled || loading ? {} : { scale: 1.03, y: -2 },
      whileTap: disabled || loading ? {} : { scale: 0.98 },
      transition: { type: "spring", stiffness: 400, damping: 25 },
    };

    // Si c'est un lien
    if (href) {
      if (external) {
        return (
          <motion.a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(baseStyles, "group")}
            {...motionProps}
          >
            {content}
          </motion.a>
        );
      }

      return (
        <Link href={href} passHref legacyBehavior>
          <motion.a className={cn(baseStyles, "group")} {...motionProps}>
            {content}
          </motion.a>
        </Link>
      );
    }

    // Sinon c'est un bouton
    return (
      <motion.button
        ref={ref}
        className={cn(baseStyles, "group")}
        disabled={disabled || loading}
        {...motionProps}
        {...props}
      >
        {content}
      </motion.button>
    );
  }
);

Button.displayName = "Button";

export { Button, type ButtonProps, type ButtonVariant, type ButtonSize };
