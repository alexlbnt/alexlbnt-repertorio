import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { schema } from './lib/schema';

export const collections = {
  repertorio: defineCollection({
    loader: glob({ base: './src/content/repertorio', pattern: '**/*.mdx' }),
    schema,
  }),
};
