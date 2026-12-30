// Old addresses that moved. Visitors and Google are sent to the new page.
const MOVED = {
  "/webflow-development": "/services/webflow",
  "/framer-development": "/services/framer",
  "/strapi-development": "/services/strapi",
  "/sanity-development": "/services/sanity",
  "/headless-wordpress-development": "/services/headless-wordpress",
  "/smo-services": "/services/social-media",
  "/video-generation": "/services/video-content",
  "/portfolio": "/work",
  // Pages of the old website, from the launch plan
  "/portfolio/:name(say-by-shreya|logic-mojo|intrendstores|crabs-for-christmas|gokezon|platinum-designs)": "/work",
  "/product/consulting": "/services",
  "/product/development": "/services",
  "/product/support-maintenance": "/services/maintenance-support",
  "/case-studies": "/work",
  "/case-studies/:name(bigbang|pip-pip-yalah|world-caregivers)": "/work/:name",
  // Roles have no page of their own; all are listed on /careers
  "/careers/:role": "/careers",
  "/blog": "/insights",
  "/blog/why-your-company-requirements-a-digital-marketing-firm": "/insights/why-your-company-requirements-a-digital-marketing-firm",
  "/terms": "/terms-and-conditions",
  "/estimate": "/contact",
  "/services/support": "/services/maintenance-support",
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true, 
  compress: true,
 
  experimental: {
    optimizePackageImports: [
      'framer-motion', 
      'lucide-react',  
      'gsap',
      'gsap/react',
    ],
  },
 
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },

  async redirects() {
    return Object.entries(MOVED).map(([source, destination]) => ({ source, destination, permanent: true }));
  },

  // Optimize image formats for faster loading (LCP improvement)
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};

module.exports = nextConfig;