import { forwardRef } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const sizeClasses = {
  sm: "h-11 gap-3 text-sm",
  lg: "h-[52px] gap-3.5 text-[15px]",
} as const;

// padding: label side is roomy, circle side hugs the edge (like the video)
const paddingWithArrow = {
  sm: "pl-5 pr-1.5",
  lg: "pl-7 pr-1.5",
} as const;

const paddingNoArrow = {
  sm: "px-5",
  lg: "px-7",
} as const;

const circleSize = {
  sm: "h-8 w-8",
  lg: "h-10 w-10",
} as const;

const variantClasses = {
  primary: "cta-primary",
  secondary: "cta-secondary",
} as const;

type ActionButtonBaseProps = {
  variant?: keyof typeof variantClasses;
  size?: keyof typeof sizeClasses;
  slug?: string;
  isArrow?: boolean;
};

type ActionButtonProps = ActionButtonBaseProps &
  (
    | (React.ButtonHTMLAttributes<HTMLButtonElement> & { slug?: never })
    | (React.AnchorHTMLAttributes<HTMLAnchorElement> & { slug: string })
  );

export const ActionButton = forwardRef<HTMLButtonElement | HTMLAnchorElement, ActionButtonProps>(
  function ActionButton({ variant = "primary", size = "lg", className, children, slug, isArrow = true, ...props }, ref) {
    const commonClasses = `group cta overflow-hidden relative inline-flex cursor-pointer items-center ${isArrow?"justify-between":"justify-center"} rounded-full font-semibold whitespace-nowrap select-none
      ${sizeClasses[size]}
      ${isArrow ? paddingWithArrow[size] : paddingNoArrow[size]}
      ${variantClasses[variant]}
      ${className || ""}`;

    const content = (
      <>
        <span className="relative z-[2]">{children}</span>
        {isArrow && (
          <span
            aria-hidden="true"
            className={`cta-circle relative z-[2] inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full ${circleSize[size]}`}
          >
            {/* current arrow: slides out to the right on hover */}
            <ArrowRight className="cta-arrow absolute left-1/2 top-1/2 -ml-2 -mt-2 h-4 w-4 transition-all duration-300 ease-out group-hover:translate-x-[250%] group-hover:opacity-0" />
            {/* incoming arrow: slides in from the left on hover */}
            <ArrowRight className="cta-arrow absolute left-1/2 top-1/2 -ml-2 -mt-2 h-4 w-4 -translate-x-[250%] opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100" />
          </span>
        )}
      </>
    );

    if (slug) {
      return (
        <Link
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={slug}
          className={commonClasses}
          {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {content}
        </Link>
      );
    }

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type={(props as React.ButtonHTMLAttributes<HTMLButtonElement>).type || "button"}
        className={commonClasses}
        {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {content}
      </button>
    );
  },
);