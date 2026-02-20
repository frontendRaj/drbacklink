import { ObjectId } from 'mongodb';

export function formatBlog(doc) {
  if (!doc) {
    return null;
  }

  return {
    id: doc._id.toString(),
    slug: doc.slug,
    title: doc.title,
    excerpt: doc.excerpt,
    category: doc.category,
    author: doc.author,
    date: doc.date,
    readTime: doc.readTime,
    featured: Boolean(doc.featured),
    color: doc.color || 'from-indigo-500 to-violet-600',
    image: doc.image || '',
    content: Array.isArray(doc.content) ? doc.content : [],
    metaTitle: doc.metaTitle || doc.title,
    metaDescription: doc.metaDescription || doc.excerpt,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

export function parseBlogId(id) {
  if (!ObjectId.isValid(id)) {
    return null;
  }

  return new ObjectId(id);
}
