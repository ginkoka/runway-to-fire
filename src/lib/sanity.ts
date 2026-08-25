import { createClient, type SanityClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

export type SanityImage = {
  asset: { _ref: string; _type: 'reference' };
  alt?: string;
  [key: string]: unknown;
};

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = import.meta.env.PUBLIC_SANITY_DATASET || 'production';

export const hasSanityConfig = Boolean(projectId);

export const sanityClient: SanityClient | null = hasSanityConfig
  ? createClient({
      projectId,
      dataset,
      apiVersion: '2024-01-01',
      useCdn: true,
    })
  : null;

const builder = hasSanityConfig ? imageUrlBuilder({ projectId, dataset }) : null;

export function urlFor(source: SanityImage) {
  if (!builder) throw new Error('Sanity is not configured — set PUBLIC_SANITY_PROJECT_ID');
  return builder.image(source);
}

export type RatingLine = {
  label: string;
  score: number;
};

export type Review = {
  reviewType: 'Flight' | 'Hotel' | 'Restaurant' | 'Other';
  overallRating: number;
  ratingBreakdown?: RatingLine[];
};

export type Post = {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  publishedAt: string;
  tags: string[];
  mainImage?: SanityImage;
  gallery?: SanityImage[];
  body: any[];
  review?: Review;
};

const postFields = /* groq */ `
  _id,
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  tags,
  mainImage,
  gallery,
  body,
  review
`;

export async function getAllPosts(): Promise<Post[]> {
  if (!sanityClient) return [];
  return sanityClient.fetch(
    /* groq */ `*[_type == "post" && defined(slug.current)] | order(publishedAt desc){ ${postFields} }`
  );
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  if (!sanityClient) return null;
  return sanityClient.fetch(
    /* groq */ `*[_type == "post" && slug.current == $slug][0]{ ${postFields} }`,
    { slug }
  );
}

export async function getAllTags(): Promise<string[]> {
  const posts = await getAllPosts();
  const tags = new Set<string>();
  for (const post of posts) {
    for (const tag of post.tags ?? []) tags.add(tag);
  }
  return [...tags].sort();
}
