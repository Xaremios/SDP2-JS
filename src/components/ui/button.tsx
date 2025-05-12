import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
    {
      variants: {
        variant: {
          default:
              "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
          destructive:
              "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
          outline:
              "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
          secondary:
              "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
          ghost:
              "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
          link: "text-primary underline-offset-4 hover:underline",
        },
        size: {
          default: "h-9 px-4 py-2 has-[>svg]:px-3",
          sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
          lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
          icon: "size-9",
        },
      },
      defaultVariants: {
        variant: "default",
        size: "default",
      },
    }
)

function Button({
                  className,
                  variant,
                  size,
                  asChild = false,
                  disableAfterClick = false,
                  onClick,
                  ...props
                }: React.ComponentProps<"button"> &
    VariantProps<typeof buttonVariants> & {
  asChild?: boolean,
  disableAfterClick?: boolean
}) {
  const Comp = asChild ? Slot : "button";

  const [isClicked, setIsClicked] = React.useState(false);

  const debouncedOnClick = React.useMemo(() => {
    return onClick ? debounce((e: React.MouseEvent<HTMLButtonElement>) => {
      setIsClicked(true);
      onClick(e);
    }, 200) : undefined
  }, [onClick])

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      onClick={debouncedOnClick}
      disabled={disableAfterClick && isClicked}
      {...props}
    />
  )
}

/**
 * Creates a debounced version of a function that delays invoking the callback
 * until after `wait` milliseconds have elapsed since the last time the
 * debounced function was invoked.
 *
 * @template T - A function type that extends a function taking any arguments and returning void.
 * @param callback The function to debounce.
 * @param wait The number of milliseconds to delay invocation.
 * @returns A new debounced function that takes the same arguments as the original callback.
 */
function debounce<T extends (...args: any[]) => void>(callback: T, wait = 300): T {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  return ((...args: Parameters<T>): void => {
    if (timeoutId !== null)
    {
      window.clearTimeout(timeoutId);
    }

    timeoutId = setTimeout(() => {
      callback(...args);
    }, wait);
  }) as T;
}

export { Button, buttonVariants }
