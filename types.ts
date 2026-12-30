// schema.types.ts

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ArticleItem {
  headline: string;
  image: string;
  datePublished: string;
  dateModified?: string;
  authorName: string;
  publisherName: string;
  publisherLogo: string;
  description: string;
}

export interface ProductItem {
  name: string;
  image: string;
  description: string;
  sku?: string;
  brand: string;
  price: string | number;
  priceCurrency: string;
  availability: 'InStock' | 'OutOfStock' | 'PreOrder';
  ratingValue?: number;
  reviewCount?: number;
}