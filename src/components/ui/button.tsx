import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold tracking-tight ring-offset-background transition-[transform,opacity,background-color,border-color,box-shadow] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border active:scale-[0.98]",
    {
        variants: {
            variant: {
                default: "bg-gradient-to-b from-amber-500 to-amber-600 text-white border-amber-400/40 shadow-[0_1px_2px_rgba(0,0,0,0.12),0_6px_18px_-4px_rgba(217,119,6,0.42),inset_0_1px_0_rgba(255,255,255,0.28)] hover:from-amber-400 hover:to-amber-600 hover:shadow-[0_2px_4px_rgba(0,0,0,0.14),0_10px_24px_-4px_rgba(217,119,6,0.52),inset_0_1px_0_rgba(255,255,255,0.35)] hover:-translate-y-0.5 active:translate-y-0",
                destructive: "bg-destructive text-destructive-foreground border-destructive/40 hover:bg-destructive/90 hover:-translate-y-0.5 active:translate-y-0",
                outline: "bg-white/95 dark:bg-zinc-900/90 border-stone-200/90 dark:border-zinc-700/80 text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-[0_1px_2px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.06)] hover:bg-stone-50 dark:hover:bg-zinc-800/95 hover:border-amber-500/50 dark:hover:border-amber-500/50 hover:shadow-[0_4px_14px_-2px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 active:translate-y-0",
                secondary: "bg-secondary/90 text-secondary-foreground border-secondary/60 shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:bg-secondary hover:-translate-y-0.5 active:translate-y-0",
                ghost: "border-transparent hover:bg-primary/10 hover:text-primary",
                link: "border-transparent text-primary underline-offset-4 hover:underline",
            },
            size: {
                default: "h-10 px-5 py-2",
                sm: "h-9 px-4 text-xs",
                lg: "h-12 px-6 text-[15px]",
                xl: "h-14 px-7 text-[15px]",
                icon: "h-10 w-10",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
)

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
    asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : "button"
        return (
            <Comp
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export { Button, buttonVariants }
