"use client";
import React from "react";
import Header from "./Header";
import Container from "./Container";
import { ActionButton } from "./ui/Button";
import HeroBackground from "./HeroBackground";
import Eyebrow from "./Eyebrow";
import Breadcrumbs from "./Breadcrumbs";
import { twoTone } from "@/utils/twoTone";

interface HerosectionProps {
  label?: string;
  labelIcon?: React.ReactNode;
  title: React.ReactNode | string;
  description?: React.ReactNode | string;
  mobileImage?: string;
  image?: string;
  imageAlt?: string;
  isTrustBar?: boolean;
  primaryButton?: {
    text: string;
    slug?: string;
  };
  secondaryButton?: {
    text: string;
    slug?: string;
  };
  stats?: {
    value?: number | string;
    prefix?: string;
    suffix?: string;
    label: string;
    text?: string;
  }[];
  info?: React.ReactNode;
  gap?: string;
  imageClassName?: string;
  extradiv?: React.ReactNode;
  uptext?: string;
  trail?: [name: string, href: string][];
  IswhiteBb?: boolean;
}

function scrollToHash(slug: string) {
  const id = slug.replace(/^#/, "");
  if (!id) return;

  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    if (window.location.hash !== `#${id}`) {
      window.history.replaceState(null, "", `#${id}`);
    }
  }
}

export default function Herosection({
  title,
  description,
  primaryButton,
  secondaryButton,
  label,
  labelIcon,
  extradiv,
  uptext,
  trail,
}: HerosectionProps) {
  const renderAction = (
    btn: { text: string; slug?: string },
    variant?: "secondary"
  ) => {
    const slug = btn.slug || (variant === "secondary" ? "#" : "/contact");
    const isHash = slug.startsWith("#");

    if (isHash) {
      return (
        <ActionButton
          type="button"
          variant={variant}
          onClick={() => scrollToHash(slug)}
          className="min-w-[230px] sm:min-w-auto cursor-pointer"
        >
          {btn.text}
        </ActionButton>
      );
    }
    return (
      <ActionButton
        slug={slug}
        variant={variant}
        className="min-w-[230px] sm:min-w-auto"
      >
        {btn.text}
      </ActionButton>
    );
  };

  return (
    <div className="relative isolate">
      <HeroBackground />
      <div>
        <Header whiteBgHeader />
      </div>
      <Breadcrumbs trail={trail} />

      {/* Main Content Area */}
      <div className="pt-8 pb-12 md:pt-10 md:pb-20">
        <Container classes="relative z-10 w-full text-center">
          <div className="max-w-6xl mx-auto">
            {uptext && (
              <Eyebrow center text={uptext} />
            )}

            {labelIcon ? (
              <div className="mb-6 flex justify-center ">
                <div
                  aria-label={label}
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-lime-bg/50 text-black"
                >
                  {labelIcon}
                </div>
              </div>
            ) : (
              label && (
                <Eyebrow center text={label} />
              )
            )}

            <h1 className="hero-title mx-auto max-w-5xl">
              {typeof title === "string" ? <span dangerouslySetInnerHTML={{ __html: twoTone(title) }} /> : title}
            </h1>

            {description && (
              <p className="intro max-w-3xl mx-auto">
                {description}
              </p>
            )}

            {(primaryButton || secondaryButton) && (
              <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-4">
                {primaryButton && renderAction(primaryButton)}
                {secondaryButton && renderAction(secondaryButton, "secondary")}
              </div>
            )}
          </div>
        </Container>

        {extradiv && extradiv}
      </div>
    </div>
  );
}