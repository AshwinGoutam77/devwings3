# Design clean-up – what changed

Build and test: `npm ci`, then `npm run build`. A `MONGODB_URI` must be set or the build fails, which is unrelated to these changes.
I checked all 26 pages at 1440px and 390px: no broken images, no sideways scroll, no `#` links.

## Site-wide (app/globals.css)
- **A single set of brand colours** lives in `@theme`: `--color-ink` (headings and text), `--color-body`, `--color-muted`, `--color-surface`, `--color-surface-soft` and `--color-deep`.
- **The blue-tinted greys are gone.** Tailwind `slate`/`gray`/`zinc`/`neutral` now resolve to one green-tinted grey scale, so the navy card titles and numbers are fixed everywhere.
- **Template accent colours now use the brand greens.** This covers leftover purple, indigo, blue, sky, cyan, teal and pink. "Black" text uses the brand ink.
- **Two light backgrounds only.** `.bg-dark` was renamed `.bg-surface` (it was never dark). `.bg-background-light` is near-white, and `.bg-background-dark` is now brand dark green instead of navy.
- **Headings:** `text-wrap: balance` stops single words sitting alone on the last line. Paragraphs use `text-wrap: pretty`. Line-heights are a little looser.
- **Underline under "Difference"** now matches the word's width (`preserveAspectRatio='none'`).
- **Reduced motion is respected** through a CSS rule plus `MotionProvider` (`reducedMotion="user"`).
- **New `.edge-fade` class** softens the ends of marquees and carousels.

## Shared components
- `Heading.tsx`: a new `EyebrowPill` gives every section label the same style, on light and dark backgrounds.
- `Header.tsx`:
  - Nav items no longer shift sideways on hover.
  - Mega-menu photos are your own images instead of Unsplash links.
  - Menu names now match the pages: "SEO & Performance Growth", "Scale-Ups & Enterprise".
  - The mobile logo is smaller.
  - The CTA reads "Start a Project".
- `Footer.tsx`:
  - Social icons are one matching outline set that links to your real profiles (LinkedIn, X, Instagram, Facebook). YouTube had no URL, so it was removed.
  - All column headings use the same green.
  - "Businesses & Brands" is spelled the same as everywhere else.
  - The unclear "India" selector was removed, and the year updates automatically.
- `EngagementProcess.tsx`:
  - The button now goes to `/process`.
  - Numbers are no longer stretched, and the curve no longer hooks up past step 04.
  - The heading is centred.
- `PortfolioCarousel.tsx`: placeholder cards ("Project Name | Category") show no label until real data is added. Labels are stacked so they don't get cut off, and the edges fade.
- `ServicesHero.tsx`: each service page has its own hero image. Before, all four used the same "Cognix" mockup.

## Homepage
- **Hero:** heading uses the brand ink, the badge uses the same pill style, the stray "stars" are gone, and "See Our Work" is fixed. Padding is reduced so the project cards fit above the fold on a 900px-tall screen.
- **Stats and logos:** "200+" no longer has a space before the "+", and the empty `<h2>` was removed. Logo tiles are light and uniform, and turn to the photo on hover. Alt text now uses the real company names.
- **What We Do:**
  - Numbers and titles use one colour system.
  - Every row shows an arrow, so it's clear it can be clicked.
  - Titles match the menu.
  - Mobile shows the same copy as desktop.
- **Founder:** the card no longer repeats the stats, the role stays on one line, and the LinkedIn button is compact.
- **Solution cards:** they are now named "Scale-Ups & Enterprise" and "Agencies & Studios", matching their pages.
- **Mid CTA:** the navy band is tinted dark green on both desktop and mobile.
- **Contact:**
  - Desktop and mobile show the same three trust points.
  - The form heading is "Tell Us About Your Project" and the button is "Send Message".

## Other pages
- "Book A Strategy Call" became "Book a Strategy Call", and the process buttons all read "Explore Our Process".
- Terms page title is now "Terms & Conditions".
- Case study (`/case-studies/bigbang`):
  - Broken icons were replaced and a missing graphic is hidden.
  - The empty "Client Feedback" card stays hidden until a quote is added (in `ChallengeSection.tsx`).
  - The title is now "Building a High-Impact Digital Platform for Big Bang".
- Case study cards: no gap between the number and the "+".
- Digital Experience service cards linked to `#` or to `/services/...` pages that don't exist. They now open `/contact`.
- SEO page bullet rows only act as links when a URL is set.
- The blog share bar keeps LinkedIn's own blue.

## Still needs your input
- **Placeholder portfolio projects:** 4 cards have no title yet (`PortfolioCarousel.tsx`), and the hero carousel images are dummies.
- **Case study metrics:** every one reads "10+", including ones like "Performance Uplift" that should probably be a percentage (`case-studies/Code.tsx`).
- **Missing image files:** about 50 references in the code point to files that aren't in `/public`, mostly page heroes and industry icons. None of them render today because they are commented out or conditional, but listing them would let you clean up.
- **Startups & Founders hero video** is a Western stock clip, which doesn't match the photography on the other solution pages.
- **Blog:** the listing repeats the same 3 posts.
- **New contact-section line:** "Speak directly with a senior engineer" is new copy, based on your "Direct access to the people who build" message. Change it if you prefer.
