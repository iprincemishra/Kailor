import clsx from "clsx";
import { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "outline"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant
}

export default function Button({
    variant = "primary",
    className,
    children,
    ...props
}: ButtonProps) {
    return (
        <button className={clsx(
            "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-all duration-300",
            {
                "bg-primary text-text-inverse hover:opacity-90": variant === "primary",
                "bg-accent text-text-inverse hover:opacity-90": variant === "secondary",
                "border border-border bg-transparent text-text-primary hover:bg-surface": variant === "outline",
            },
            className
        )}
            {...props}
        >
            {children}
        </button>
    )
}