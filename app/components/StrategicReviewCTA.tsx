import React from "react";
import { ShieldCheck, Users, Zap, type LucideIcon } from "lucide-react";
import Heading from "./Heading";
import { ActionButton } from "./ui/Button";
import Container from "./Container";
import Drawing from "./art/Drawing";
import type { IconName } from "./art/icons";
import { talk } from "./art/scenes";

export interface CTAButton {
  label?: string;
  href?: string;
  variant?: "solid" | "outline";
  icon?: React.ReactNode;
  className?: string;
  isArrow?: boolean;
  isWhatsupIcon?: boolean;
}

export interface TrustPoint {
  icon: LucideIcon;
  label: string;
}

export interface StrategicReviewCTAProps {
  /** Use "white" when the section above is grey, so two tinted sections never touch. */
  tone?: "hero" | "white";
  isdark?: boolean;
  /** Custom content for the row under the buttons. Overrides `trustPoints`. */
  badgeHtml?: React.ReactNode;
  headingHtml?: string;
  highlightText?: string;
  sublineHtml?: string;
  primaryButton?: CTAButton;
  secondaryButton?: CTAButton;
  footerHtml?: string;
  subheading?: string;
  RightImage?: string;
  watermarkText?: string;
  /** Show the row of trust points under the buttons. */
  isShowbadgeHtml?: boolean;
  /** Text in the pill above the heading. */
  uptext?: string;
  trustPoints?: TrustPoint[];
  /** Icon on the idea note in the drawing */
  icon?: IconName;
}

const defaultTrustPoints: TrustPoint[] = [
  { icon: Zap, label: "Quick Response" },
  { icon: ShieldCheck, label: "No Obligation" },
  { icon: Users, label: "Expert Guidance" },
];

/** Closing banner used on every page: the message, and a picture of a first talk that becomes a plan. */
export const StrategicReviewCTA: React.FC<StrategicReviewCTAProps> = ({
  badgeHtml,
  headingHtml = "If You’re Building for What’s Next, Start with Structure.",
  subheading = "Tell us what you’re building. We’ll tell you if we’re the right team to help.",
  primaryButton = { label: "Start a Conversation", href: "/contact" },
  secondaryButton = { label: "info@devwings.com", href: "mailto:info@devwings.com" },
  isShowbadgeHtml = true,
  uptext = "Let’s build together",
  trustPoints = defaultTrustPoints,
  sublineHtml,
  icon,
  tone = "hero",
}) => {
  return (
    <section className={`dw-close section-gap overflow-hidden ${tone === "white" ? "bg-white" : "bg-hero"}`}>
      <Container>
        <div className="dw-talkg">
          <div>
            {uptext && (
              <span className={`eyebrow mb-4! rounded-full px-4 py-2 text-ink! ${tone === "white" ? "bg-hero" : "bg-white"}`}>
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-primary" />
                {uptext}
              </span>
            )}
            <Heading heading={headingHtml} subheading={subheading} centerHeading={false} preventGap />
            {(primaryButton?.label || secondaryButton?.label) && (
              <div className="dw-talkb">
                {primaryButton?.label && <ActionButton slug={primaryButton.href}>{primaryButton.label}</ActionButton>}
                {secondaryButton?.label && (
                  <ActionButton variant="secondary" className="border border-gray-200" slug={secondaryButton.href}>
                    {secondaryButton.label}
                  </ActionButton>
                )}
              </div>
            )}
            {isShowbadgeHtml && (badgeHtml ?? (
              <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
                {trustPoints.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-2 text-[15px] font-medium text-ink">
                    <Icon size={20} strokeWidth={1.8} aria-hidden="true" className="text-primary" />
                    {label}
                  </li>
                ))}
              </ul>
            ))}
            {sublineHtml && <p className="mt-6 max-w-3xl text-sm text-body">{sublineHtml}</p>}
          </div>
          <Drawing art={talk(icon)} />
        </div>
      </Container>
    </section>
  );
};

export default StrategicReviewCTA;
