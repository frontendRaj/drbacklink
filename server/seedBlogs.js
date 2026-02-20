import { blogPosts } from '../src/data/blogPosts.js';
import { formatBlog } from './utils/blogMapper.js';

export async function seedBlogsIfEmpty(collection) {
  const count = await collection.estimatedDocumentCount();
  if (count > 0) {
    return;
  }

  const now = new Date().toISOString();
  const docs = blogPosts.map((post) => ({
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    author: post.author,
    date: post.date,
    readTime: post.readTime,
    featured: Boolean(post.featured),
    color: post.color,
    image: post.image || '',
    content: Array.isArray(post.content) ? post.content : [],
    metaTitle: post.metaTitle || post.title,
    metaDescription: post.metaDescription || post.excerpt,
    createdAt: now,
    updatedAt: now,
  }));

  const result = await collection.insertMany(docs);
  return Object.values(result.insertedIds)
    .map((id, index) => ({ ...docs[index], _id: id }))
    .map(formatBlog);
}
