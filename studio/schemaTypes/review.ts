import { defineType, defineField, defineArrayMember } from 'sanity';

export const review = defineType({
  name: 'review',
  title: 'Review',
  type: 'object',
  description: 'Optional structured rating — use for flight, hotel, or restaurant reviews.',
  fields: [
    defineField({
      name: 'reviewType',
      title: 'Review type',
      type: 'string',
      options: {
        list: ['Flight', 'Hotel', 'Restaurant', 'Other'],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'overallRating',
      title: 'Overall rating (out of 5)',
      type: 'number',
      validation: (Rule) => Rule.required().min(0).max(5),
    }),
    defineField({
      name: 'ratingBreakdown',
      title: 'Rating breakdown',
      description: 'E.g. Seat / Service / Food for a flight, or Room / Amenities / Value for a hotel.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'ratingLine',
          fields: [
            defineField({ name: 'label', title: 'Category', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({
              name: 'score',
              title: 'Score (out of 5)',
              type: 'number',
              validation: (Rule) => Rule.required().min(0).max(5),
            }),
          ],
          preview: {
            select: { title: 'label', subtitle: 'score' },
          },
        }),
      ],
    }),
  ],
});
