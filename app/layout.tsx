import "./globals.css";
import "lenis/dist/lenis.css";
import CustomCursor from "./components/Customcursor";
import HashLinkScroll from "./components/HashLinkScroll";
import MotionProvider from "./components/MotionProvider";
import JsonLd from "./components/JsonLd";
import BackToTop from "./components/BackToTop";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {


  /* The company and the website, once for every page. Page schemas refer to these two by their @id. */
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://devwings.com/#org",
        name: "Devwings",
        url: "https://devwings.com/",
        logo: "https://devwings.com/assets/devwings-logo.png",
        slogan: "We listen. We build. We stay.",
        foundingDate: "2018",
        founder: { "@type": "Person", "@id": "https://devwings.com/about#prafull", name: "Prafull Gupta" },
        email: "info@devwings.com",
        telephone: "+91-8619410788",
        address: {
          "@type": "PostalAddress",
          streetAddress: "366 Nemi Nagar, 200 Feet Bypass Road, Behind Sanskar Hotel",
          addressLocality: "Jaipur",
          addressRegion: "Rajasthan",
          postalCode: "302021",
          addressCountry: "IN",
        },
        sameAs: [
          "https://www.linkedin.com/company/devwings",
          "https://www.instagram.com/devwings_digital/",
          "https://twitter.com/devwingsdigital",
          "https://www.facebook.com/devwings.digital/",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://devwings.com/#site",
        url: "https://devwings.com/",
        name: "Devwings",
        inLanguage: "en",
        publisher: { "@id": "https://devwings.com/#org" },
      },
    ],
  };

  return (
    <html
      lang="en"
      className="h-full antialiased overflow-x-hidden"
    >
      <head>
        <JsonLd data={schema} />
      </head>
      <body className="min-h-full flex flex-col">
        <HashLinkScroll />
        <MotionProvider>{children}</MotionProvider>
        <BackToTop />
        <CustomCursor />
      </body>
    </html>
  );
}