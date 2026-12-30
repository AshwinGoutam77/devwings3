import { FAQItem, ArticleItem, ProductItem } from "./../types";

export function generateFAQSchema(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/**
 * Generates an Article JSON-LD schema object.
 */
export function generateArticleSchema(article: ArticleItem) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.headline,
    image: [article.image],
    datePublished: article.datePublished,
    dateModified: article.dateModified || article.datePublished,
    author: {
      "@type": "Person",
      name: article.authorName,
    },
    publisher: {
      "@type": "Organization",
      name: article.publisherName,
      logo: {
        "@type": "ImageObject",
        url: article.publisherLogo,
      },
    },
    description: article.description,
  };
}

/**
 * Generates a Product JSON-LD schema object with optional ratings.
 */
export function generateProductSchema(product: ProductItem) {
  const schema: Record<string, any> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: [product.image],
    description: product.description,
    sku: product.sku,
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: product.priceCurrency,
      price: product.price,
      availability: `https://schema.org/${product.availability}`,
    },
  };

  if (product.ratingValue && product.reviewCount) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: product.ratingValue,
      reviewCount: product.reviewCount,
    };
  }

  return schema;
}

/**
 * Wraps multiple schemas into a unified @graph array.
 */
export function generateGraphSchema(schemas: object[]) {
  return {
    "@context": "https://schema.org",
    "@graph": schemas,
  };
}
