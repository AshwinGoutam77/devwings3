import { ChevronRight } from "lucide-react";
import NextLink from "next/link";
import React from "react";

interface ReadInsightsLinkProps {
  slug: string;
  className?: string;
  children?: React.ReactNode;
  isArrow?: boolean;
  newTab?: boolean;
  textColor?: string;
}

const NavigationLink: React.FC<ReadInsightsLinkProps> = ({
  slug,
  className = "",
  children = "Read insights",
  isArrow = true,
  textColor = "",
  newTab = false
}) => {
  return (
    <NextLink
      target={newTab ? "_blank" : "_self"}
      aria-label={children?.toString()}
      href={`${slug}`}
      style={{ display: "flex" }}
      className={`
        ${textColor}
         font-medium gap-1
         transition-all duration-300 group w-fit items-center flex text-primary
        ${className}
      `}
    >
      <span className="w-fit grow-0 shrink max-w-fit ">{children}</span>
      {isArrow && (
        <span aria-hidden="true" className="group-hover:translate-x-2 transition-all duration-300 ease-in-out inline">
          <ChevronRight className="" size={16}/>
        </span>
      )}
    </NextLink>
  );
};

export default NavigationLink;
