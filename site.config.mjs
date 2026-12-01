import { BLOG_POSTS } from './app/data/blogs.js';

export const DEFAULT_SITE_URL = 'https://wemakepdf.com';

export const SITE_ROUTES = [
  '/',
  '/about',
  '/blog',
  ...BLOG_POSTS.map(post => `/blog/${post.slug}`),
  '/contact',
  '/privacy',
  '/scanify-privacy',
  '/terms-and-conditions',
  '/tools',
  '/tools/word-to-pdf',
  '/tools/powerpoint-to-pdf',
  '/tools/excel-to-pdf',
  '/tools/pdf-to-word',
  '/tools/pdf-to-jpg',
  '/tools/pdf-to-images',
  '/tools/images-to-pdf',
  '/tools/merge-pdf',
  '/tools/split-pdf',
  '/tools/compress-pdf',
  '/tools/compress-image',
  '/tools/protect-pdf',
  '/tools/unlock-pdf',
  '/tools/remove-pdf-pages',
  '/tools/rotate-pdf',
  '/tools/flatten-pdf',
  '/tools/extract-ocr',
  '/tools/image-collage',
  '/tools/split-image',
  '/tools/translate-pdf',
  '/tools/watermark-pdf',
  '/tools/create-pdf',
  '/tools/add-page-numbers',
  '/tools/crop-pdf',
  '/tools/compare-pdf',
  '/tools/html-to-pdf',
  '/tools/convert-image',
  '/tools/image-to-svg',
  '/tools/json-to-csv',
  '/tools/remove-background',
  '/tools/organize-pdf',
  '/tools/watermark-image',
  '/tools/csv-to-json',
  '/tools/html-to-image',
  '/tools/pdf-to-html',
  '/tools/blur-face',
  '/tools/image-color-picker',
  '/tools/text-to-pdf',
  '/tools/excel-formula-explainer',
  '/tools/image-to-favicon',
  '/tools/passport-photo',
  '/tools/business-card-to-excel',
  '/tools/merge-excel',
  '/tools/pdf-to-excel',
  '/tools/bulk-file-renamer',
];

export function normalizeSiteUrl(value = DEFAULT_SITE_URL) {
  const candidate = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  const parsed = new URL(candidate);
  if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error('SITE_URL must use http or https.');
  return parsed.origin;
}
