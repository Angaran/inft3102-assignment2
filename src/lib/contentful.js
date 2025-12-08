import { createClient } from 'contentful';

const client = createClient({
  space: process.env.CONTENTFUL_SPACE_ID,
  accessToken: process.env.CONTENTFUL_ACCESS_TOKEN,
});

export async function getPosts({ limit = 5, skip = 0, search = '', tag = '' } = {}) {
  const query = {
    content_type: 'blogPost',
    order: '-fields.date',
    limit,
    skip,
  };

  // Text search
  if (search) {
    query['query'] = search;
  }

  // Tag filter (array of tags)
  if (tag) {
    query['fields.tags[in]'] = tag;
  }

  const entries = await client.getEntries(query);

  return {
    posts: entries.items.map((item) => {
      const f = item.fields;
      return {
        id: item.sys.id,
        title: f.title,
        slug: typeof f.slug === 'string' ? f.slug : '',
        date: f.date,
        excerpt: f.excerpt || '',
        tags: f.tags || [],
        image: f.image?.fields?.file?.url ? `https:${f.image.fields.file.url}` : null,
        content: f.content,
      };
    }),
    total: entries.total,
  };
}

export async function getPostBySlug(slug) {
  const res = await client.getEntries({
    content_type: 'blogPost',
    'fields.slug': slug,
    limit: 1,
  });

  return res.items[0] || null;
}
