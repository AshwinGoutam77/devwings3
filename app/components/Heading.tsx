"use client";
import React, { ReactElement, useEffect, useMemo, useRef } from "react";
import { motion, Variants } from "motion/react";
import "./heading.css";
import Eyebrow from "./Eyebrow";
import { twoTone } from "@/utils/twoTone";

type HeadingProps = {
  isDarkSection?: boolean;
  upText?: string;
  heading?: string;
  subheading?: string;
  centerHeading?: boolean;
  headingLevel?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  hasRightSection?: boolean | ReactElement;
  isAnimate?: boolean;
  preventGap?: boolean;
  /** Heading on the left, intro paragraph on the right (desktop) */
  split?: boolean;
  /** Scrubs --arc-progress on .text-underline-arc while scrolling into view */
  underlineArcProgress?: boolean;
};

/**
- Converts an HTML string into Title Case:
- - Keeps HTML tags intact.
- - Properly handles apostrophes in contractions (e.g., Let's, don't, we'll).
- - Forces specific terms like "ai" and "seo" into full uppercase.
 */
const toTitleCase = (html: string): string => {
  if (!html) return "";

  // Minor words that usually stay lowercase in title case (unless first word)
  const minorWords = new Set([
    "a", "an", "the", "and", "but", "or", "for", "nor", "on", "at",
    "to", "by", "with", "in", "of", "up", "off", "over", "as"
  ]);

  // Words/acronyms to force full uppercase
  const uppercaseWords = new Set(["ai", "seo"]);

  // Match tokens (HTML tags vs text content)
  const tokens = html.match(/<[^>]+>|[^<]+/g) ?? [];
  const wordCount = html.replace(/<[^>]+>/g, (tag) => " ".repeat(tag.length)).match(/[A-Za-zÀ-ÿ]+(?:['’][A-Za-zÀ-ÿ]+)*/g)?.length ?? 0;
  const lastWord = wordCount - 1;
  let index = -1;
  let sentenceStart = true; // first word of the heading, or after . ? ! :

  return tokens
    .map((token) => {
      // If it's an HTML tag, leave it completely untouched
      if (token.startsWith("<")) {
        return token;
      }

      return token.replace(/[A-Za-zÀ-ÿ]+(?:['’][A-Za-zÀ-ÿ]+)*|[.?!:]/g, (match) => {
        if (/^[.?!:]$/.test(match)) {
          sentenceStart = true;
          return match;
        }
        index += 1;
        const lowerWord = match.toLowerCase();
        const first = sentenceStart;
        sentenceStart = false;

        // Force full uppercase for specific acronyms like AI and SEO
        if (uppercaseWords.has(lowerWord)) return match.toUpperCase();

        // Minor words stay lowercase unless they start a sentence or end the heading
        if (!first && index !== lastWord && minorWords.has(lowerWord)) return lowerWord;

        // Keep words that are already mixed/upper case (e.g. "SaaS", "MVP", "iPad")
        if (/[A-Z]/.test(match.slice(1))) return match;

        return match.charAt(0).toUpperCase() + match.slice(1);
      });
    })
    .join("");
};

/**
- Splits an HTML string into words, keeping inline tags
- (<strong>, <em>, <a>, etc.) wrapped around each word.
- <br> tags are returned as the marker "<br/>".
 */
const splitHtmlIntoWords = (html: string): string[] => {
  const tokens = html.match(/<[^>]+>|\s+|[^<\s]+/g) ?? [];
  const stack: string[] = [];
  const words: string[] = [];

  tokens.forEach((token) => {
    if (token.startsWith("<")) {
      if (/^<br\s*\/?>/i.test(token)) {
        words.push("<br/>");
      } else if (token.startsWith("</")) {
        stack.pop();
      } else if (!token.endsWith("/>")) {
        stack.push(token);
      }
      return;
    }
    if (/^\s+$/.test(token)) return;

    const open = stack.join("");
    const close = [...stack]
      .reverse()
      .map((tag) => `</${tag.match(/^<([a-zA-Z0-9]+)/)![1]}>`)
      .join("");
    words.push(open + token + close);
  });

  return words;
};

// Parent: controls the stagger between words
const subheadingContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.05, delayChildren: 0.3 },
  },
};

// Each word: blur + fade + slight lift
const subheadingWord: Variants = {
  hidden: { opacity: 0, filter: "blur(10px)", y: 8 },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

/** One eyebrow style for every section label on the site. */
export const EyebrowPill = ({ text, isDark = false, center = false }: { text: string; isDark?: boolean; center?: boolean }) => (
  <Eyebrow text={text} dark={isDark} center={center} as="span" />
);

/**
- Every section heading ends in brand green: if the heading has no highlight
- already, the last word (last two for longer headings) is wrapped in .highlight.
- Page titles (h1) follow the same rule, so every title is two-colour.
 */

const Heading: React.FC<HeadingProps> = ({
  upText,
  heading,
  subheading,
  centerHeading = true,
  headingLevel = "h2",
  hasRightSection = false,
  isAnimate = true,
  isDarkSection = false,
  preventGap = false,
  split = false,
  underlineArcProgress = false,
}) => {
  const HeadingTag = headingLevel;
  const shouldAnimate = isAnimate;
  const computedCenter = centerHeading;
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Compute Title Case version of the heading safely
  const formattedHeading = useMemo(
    () => (heading ? twoTone(toTitleCase(heading)) : ""),
    [heading]
  );

  useEffect(() => {
    const arcEl = containerRef.current?.querySelector<HTMLElement>(".text-underline-arc");
    if (!arcEl) return;

    const triggerReveal = () => {
      arcEl.classList.remove("is-in-view");
      void arcEl.offsetWidth;
      arcEl.classList.add("is-in-view");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            triggerReveal();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(arcEl);

    arcEl.addEventListener("mouseenter", triggerReveal);

    return () => {
      observer.disconnect();
      arcEl.removeEventListener("mouseenter", triggerReveal);
    };
  }, [underlineArcProgress, formattedHeading]);
  const subheadingWords = useMemo(
    () => (subheading ? splitHtmlIntoWords(subheading) : []),
    [subheading]
  );

  const subheadingNode = subheading ? ((shouldAnimate ? (
    <motion.p
      className={`subheading ${isDarkSection ? "dark" : ""}`}
      variants={subheadingContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {subheadingWords.map((word, i) =>
        word === "<br/>" ? (
          <br key={i} />
        ) : (
          <React.Fragment key={i}>
            <motion.span
              variants={subheadingWord}
              className="inline-block"
              dangerouslySetInnerHTML={{ __html: word }}
            />{" "}
          </React.Fragment>
        )
      )}
    </motion.p>
  ) : (
    <p
      className={`subheading ${isDarkSection ? "dark" : ""}`}
      dangerouslySetInnerHTML={{ __html: subheading }}
    />
  ))) : null;

  return (
    <div
      ref={containerRef}
      className={`heading-container ${computedCenter && "text-center mx-auto"} ${preventGap && "no-gap"
        } ${hasRightSection ? "w-full grid lg:grid-cols-2 justify-between items-center" : ""} ${split ? "w-full grid lg:grid-cols-12 lg:gap-x-10 items-end" : ""}`}
    >
      <div className={split ? "lg:col-span-7" : undefined}>
        {/* Above Heading (upText) */}
        {upText &&
          (shouldAnimate ? (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className={`above-heading-content w-fit ${computedCenter ? "mx-auto" : ""}`}
            >
              <EyebrowPill text={upText} isDark={isDarkSection} center={computedCenter} />
            </motion.div>
          ) : (
            <div className={`above-heading-content w-fit ${computedCenter ? "mx-auto" : ""}`}>
              <EyebrowPill text={upText} isDark={isDarkSection} center={computedCenter} />
            </div>
          ))}

        {/* Main Heading */}
        {heading &&
          (shouldAnimate ? (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
            >
              <HeadingTag
                className={`heading ${isDarkSection ? "dark" : ""}`}
                dangerouslySetInnerHTML={{ __html: formattedHeading }}
              />
            </motion.div>
          ) : (
            <HeadingTag
              className={`heading ${isDarkSection ? "dark" : ""}`}
              dangerouslySetInnerHTML={{ __html: formattedHeading }}
            />
          ))}

        {!split && subheadingNode}
      </div>

      {split && subheading && (
        <div className="lg:col-span-5 lg:border-l lg:border-primary/20 lg:pl-10 lg:[&_.subheading]:!mt-0">
          {subheadingNode}
        </div>
      )}

      {hasRightSection && (
        <div className="self-center justify-end flex">{hasRightSection}</div>
      )}
    </div>
  );
};

export default Heading;