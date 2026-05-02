import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BLOG_POSTS_FILE = path.join(__dirname, '../data/blogPosts.json');

// Helper function to read blog posts
async function readBlogPosts() {
  try {
    const data = await fs.readFile(BLOG_POSTS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    // If file doesn't exist, return empty array
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}

// Helper function to write blog posts
async function writeBlogPosts(posts) {
  // Ensure directory exists
  const dir = path.dirname(BLOG_POSTS_FILE);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(BLOG_POSTS_FILE, JSON.stringify(posts, null, 2), 'utf8');
}

// GET /api/blog - Get all blog posts
router.get('/', async (req, res) => {
  try {
    const posts = await readBlogPosts();
    res.json({ success: true, data: posts });
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch blog posts' 
    });
  }
});

// GET /api/blog/:id - Get a single blog post
router.get('/:id', async (req, res) => {
  try {
    const posts = await readBlogPosts();
    const post = posts.find(p => p.id === req.params.id);
    
    if (!post) {
      return res.status(404).json({ 
        success: false, 
        message: 'Blog post not found' 
      });
    }
    
    res.json({ success: true, data: post });
  } catch (error) {
    console.error('Error fetching blog post:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch blog post' 
    });
  }
});

// POST /api/blog - Create a new blog post (protected)
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { title, excerpt, content, category, readTime } = req.body;

    if (!title || !content) {
      return res.status(400).json({ 
        success: false, 
        message: 'Title and content are required' 
      });
    }

    const posts = await readBlogPosts();
    
    // Generate new ID
    const newId = posts.length > 0 
      ? String(Math.max(...posts.map(p => parseInt(p.id) || 0)) + 1)
      : '1';

    const newPost = {
      id: newId,
      title,
      excerpt: excerpt || '',
      content,
      category: category || 'General',
      readTime: readTime || '5 min',
      date: new Date().toISOString().split('T')[0], // YYYY-MM-DD format
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    posts.push(newPost);
    await writeBlogPosts(posts);

    res.status(201).json({ 
      success: true, 
      message: 'Blog post created successfully',
      data: newPost 
    });
  } catch (error) {
    console.error('Error creating blog post:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to create blog post' 
    });
  }
});

// PUT /api/blog/:id - Update a blog post (protected)
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { title, excerpt, content, category, readTime } = req.body;
    const posts = await readBlogPosts();
    const postIndex = posts.findIndex(p => p.id === req.params.id);

    if (postIndex === -1) {
      return res.status(404).json({ 
        success: false, 
        message: 'Blog post not found' 
      });
    }

    // Update post
    const updatedPost = {
      ...posts[postIndex],
      ...(title && { title }),
      ...(excerpt !== undefined && { excerpt }),
      ...(content && { content }),
      ...(category && { category }),
      ...(readTime && { readTime }),
      updatedAt: new Date().toISOString()
    };

    posts[postIndex] = updatedPost;
    await writeBlogPosts(posts);

    res.json({ 
      success: true, 
      message: 'Blog post updated successfully',
      data: updatedPost 
    });
  } catch (error) {
    console.error('Error updating blog post:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to update blog post' 
    });
  }
});

// DELETE /api/blog/:id - Delete a blog post (protected)
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const posts = await readBlogPosts();
    const postIndex = posts.findIndex(p => p.id === req.params.id);

    if (postIndex === -1) {
      return res.status(404).json({ 
        success: false, 
        message: 'Blog post not found' 
      });
    }

    posts.splice(postIndex, 1);
    await writeBlogPosts(posts);

    res.json({ 
      success: true, 
      message: 'Blog post deleted successfully' 
    });
  } catch (error) {
    console.error('Error deleting blog post:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to delete blog post' 
    });
  }
});

export default router;

