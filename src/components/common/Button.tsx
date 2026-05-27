import { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "outline";
}

export default function Button({
  children,
  variant = "primary",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center rounded-[8px] px-8 py-4 text-center text-sm uppercase tracking-wide transition duration-300 lg:px-9 lg:py-[18px] lg:text-[15px]",
        {
          "bg-gradient-to-r from-blue-500 to-blue-700 text-white hover:opacity-90":
            variant === "primary",

          "border border-white/20 text-white hover:bg-white hover:text-black":
            variant === "outline",
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
