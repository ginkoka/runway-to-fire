export const TAGS = ['Personal Finance', 'Lifestyle & Travel', 'Retirement Life'] as const;

export function tagToSlug(tag: string): string {
  return tag
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function slugToTag(slug: string, tags: string[]): string | undefined {
  return tags.find((tag) => tagToSlug(tag) === slug);
}
