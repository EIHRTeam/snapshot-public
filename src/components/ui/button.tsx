import { Button as ButtonPrimitive } from "@base-ui/react/button";
import type { ComponentProps } from "react";
import { cn } from "cn";

const variantClasses = {
  default:
    "border-black bg-black text-white hover:bg-neutral-800 active:bg-neutral-700",
  outline: "border-black bg-white text-black hover:bg-black hover:text-white",
  secondary: "border-black bg-neutral-200 text-black hover:bg-neutral-300",
  ghost: "border-transparent bg-transparent text-black hover:bg-neutral-100",
  destructive:
    "border-red-800 bg-red-800 text-white hover:bg-red-900 active:bg-red-950",
  link: "border-transparent bg-transparent text-black underline underline-offset-4 hover:text-neutral-600",
} as const;

const sizeClasses = {
  default: "h-8 gap-1.5 px-3 text-sm",
  xs: "h-6 gap-1 px-2 text-xs",
  sm: "h-7 gap-1 px-2.5 text-[0.8rem]",
  lg: "h-9 gap-1.5 px-4 text-base",
  icon: "size-8",
  "icon-xs": "size-6",
  "icon-sm": "size-7",
  "icon-lg": "size-9",
} as const;

type ButtonPrimitiveProps = ComponentProps<typeof ButtonPrimitive>;

export type ButtonProps = ButtonPrimitiveProps & {
  variant?: keyof typeof variantClasses;
  size?: keyof typeof sizeClasses;
};

export function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      className={(state) =>
        cn(
          "inline-flex shrink-0 items-center justify-center rounded-none border font-button text-sm font-medium whitespace-nowrap outline-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0",
          variantClasses[variant],
          sizeClasses[size],
          state.disabled && "cursor-not-allowed opacity-50",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}
