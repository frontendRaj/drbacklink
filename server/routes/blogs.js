import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import multer from 'multer';
import { getDb } from '../db.js';
import { formatBlog, parseBlogId } from '../utils/blogMapper.js';

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadDir = path.join(__dirname, '..', '..', 'uploads');

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadDir);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    const safeExt = ext || '.jpg';
    cb(null, `blog-${Date.now()}-${Math.round(Math.random() * 1e9)}${safeExt}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype?.startsWith('image/')) {
      cb(null, true);
      return;
    }
    cb(new Error('Only image files are allowed.'));
  },
});

function buildCreatePayload(body) {
  const now = new Date().toISOString();

  const payload = {
    slug: String(body.slug || '').trim(),
    title: String(body.title || '').trim(),
    excerpt: String(body.excerpt || '').trim(),
    category: String(body.category || '').trim(),
    author: String(body.author || '').trim(),
    date: String(body.date || '').trim(),
    readTime: String(body.readTime || '').trim(),
    featured: Boolean(body.featured),
    color: String(body.color || 'from-indigo-500 to-violet-600').trim(),
    image: String(body.image || '').trim(),
    content: Array.isArray(body.content)
      ? body.content.map((item) => String(item).trim()).filter(Boolean)
      : [],
    metaTitle: String(body.metaTitle || body.title || '').trim(),
    metaDescription: String(body.metaDescription || body.excerpt || '').trim(),
    createdAt: now,
    updatedAt: now,
  };

  return payload;
}

function buildUpdatePayload(body) {
  const update = { updatedAt: new Date().toISOString() };

  const fields = [
    'slug',
    'title',
    'excerpt',
    'category',
    'author',
    'date',
    'readTime',
    'color',
    'image',
    'metaTitle',
    'metaDescription',
  ];

  fields.forEach((field) => {
    if (body[field] !== undefined) {
      update[field] = String(body[field]).trim();
    }
  });

  if (body.featured !== undefined) {
    update.featured = Boolean(body.featured);
  }

  if (body.content !== undefined) {
    update.content = Array.isArray(body.content)
      ? body.content.map((item) => String(item).trim()).filter(Boolean)
      : [];
  }

  if (update.metaTitle === undefined && update.title !== undefined) {
    update.metaTitle = update.title;
  }

  if (update.metaDescription === undefined && update.excerpt !== undefined) {
    update.metaDescription = update.excerpt;
  }

  return update;
}

function validateBlogPayload(payload) {
  const required = ['slug', 'title', 'excerpt', 'category', 'author', 'date', 'readTime'];
  const missing = required.filter((field) => !payload[field]);

  if (missing.length > 0) {
    return `Missing required fields: ${missing.join(', ')}`;
  }

  if (!Array.isArray(payload.content) || payload.content.length === 0) {
    return 'Field "content" must be a non-empty array of paragraphs.';
  }

  return null;
}

router.get('/', async (req, res, next) => {
  try {
    const db = await getDb();
    const collection = db.collection('blogs');

    const query = {};
    if (req.query.category && req.query.category !== 'All') {
      query.category = req.query.category;
    }

    if (req.query.featured === 'true') {
      query.featured = true;
    }

    if (req.query.search) {
      const pattern = String(req.query.search).trim();
      query.$or = [
        { title: { $regex: pattern, $options: 'i' } },
        { excerpt: { $regex: pattern, $options: 'i' } },
      ];
    }

    const docs = await collection.find(query).sort({ createdAt: -1 }).toArray();
    res.json(docs.map(formatBlog));
  } catch (error) {
    next(error);
  }
});

router.get('/dashboard/links', async (req, res, next) => {
  try {
    const db = await getDb();
    const collection = db.collection('blogs');
    const siteUrl = (process.env.SITE_URL || 'http://localhost:5175').replace(/\/$/, '');

    const docs = await collection
      .find({}, { projection: { slug: 1, title: 1, date: 1, category: 1 } })
      .sort({ createdAt: -1 })
      .toArray();

    const links = docs.map((doc) => ({
      id: doc._id.toString(),
      slug: doc.slug,
      title: doc.title,
      date: doc.date,
      category: doc.category,
      url: `${siteUrl}/blog/${doc.slug}`,
    }));

    res.json(links);
  } catch (error) {
    next(error);
  }
});

router.post('/upload-image', (req, res, next) => {
  upload.single('image')(req, res, (error) => {
    if (error) {
      if (error instanceof multer.MulterError && error.code === 'LIMIT_FILE_SIZE') {
        res.status(400).json({ message: 'Image is too large. Max size is 5MB.' });
        return;
      }
      res.status(400).json({ message: error.message || 'Image upload failed.' });
      return;
    }

    if (!req.file) {
      res.status(400).json({ message: 'Image file is required.' });
      return;
    }

    res.status(201).json({
      image: `/api/uploads/${req.file.filename}`,
      filename: req.file.filename,
    });
  });
});

router.get('/:slug', async (req, res, next) => {
  try {
    const db = await getDb();
    const collection = db.collection('blogs');

    const doc = await collection.findOne({ slug: req.params.slug });

    if (!doc) {
      res.status(404).json({ message: 'Blog not found' });
      return;
    }

    res.json(formatBlog(doc));
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const db = await getDb();
    const collection = db.collection('blogs');

    const payload = buildCreatePayload(req.body || {});
    const validationError = validateBlogPayload(payload);

    if (validationError) {
      res.status(400).json({ message: validationError });
      return;
    }

    const exists = await collection.findOne({ slug: payload.slug });
    if (exists) {
      res.status(409).json({ message: 'A blog with this slug already exists.' });
      return;
    }

    const result = await collection.insertOne(payload);
    const created = await collection.findOne({ _id: result.insertedId });
    res.status(201).json(formatBlog(created));
  } catch (error) {
    next(error);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const db = await getDb();
    const collection = db.collection('blogs');

    const objectId = parseBlogId(req.params.id);
    if (!objectId) {
      res.status(400).json({ message: 'Invalid blog id' });
      return;
    }

    const update = buildUpdatePayload(req.body || {});

    if (update.slug) {
      const existing = await collection.findOne({ slug: update.slug, _id: { $ne: objectId } });
      if (existing) {
        res.status(409).json({ message: 'Another blog already uses this slug.' });
        return;
      }
    }

    await collection.updateOne({ _id: objectId }, { $set: update });
    const updated = await collection.findOne({ _id: objectId });

    if (!updated) {
      res.status(404).json({ message: 'Blog not found' });
      return;
    }

    res.json(formatBlog(updated));
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const db = await getDb();
    const collection = db.collection('blogs');

    const objectId = parseBlogId(req.params.id);
    if (!objectId) {
      res.status(400).json({ message: 'Invalid blog id' });
      return;
    }

    const result = await collection.deleteOne({ _id: objectId });

    if (!result.deletedCount) {
      res.status(404).json({ message: 'Blog not found' });
      return;
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export default router;
