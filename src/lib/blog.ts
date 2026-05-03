// Utility to load and parse markdown blog posts with frontmatter
// Blog posts are stored as .md files in src/content/blog/

export interface BlogPostData {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  category: string;
  readTime: string;
  content: string;
}

/**
 * Parse YAML frontmatter from a markdown string.
 * Expects the format:
 * ---
 * key: value
 * ---
 * markdown content
 */
function parseFrontmatter(raw: string): { metadata: Record<string, string>; content: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    return { metadata: {}, content: raw };
  }

  const frontmatterBlock = match[1];
  const content = match[2].trim();

  const metadata: Record<string, string> = {};
  frontmatterBlock.split('\n').forEach((line) => {
    const colonIndex = line.indexOf(':');
    if (colonIndex === -1) return;
    const key = line.slice(0, colonIndex).trim();
    const value = line.slice(colonIndex + 1).trim().replace(/^["']|["']$/g, '');
    if (key) metadata[key] = value;
  });

  return { metadata, content };
}

/**
 * Load all markdown blog posts from src/content/blog/.
 * Uses Vite's import.meta.glob to eagerly import all .md files as raw strings.
 */
const markdownFiles = import.meta.glob('/src/content/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

/**
 * Get all blog posts, sorted by date (newest first).
 */
export function getAllPosts(): BlogPostData[] {
  const posts: BlogPostData[] = [];

  for (const [filePath, raw] of Object.entries(markdownFiles)) {
    const { metadata, content } = parseFrontmatter(raw);

    // Derive slug from filename if not in frontmatter
    const filename = filePath.split('/').pop()?.replace('.md', '') || '';
    const slug = metadata.slug || filename;

    posts.push({
      slug,
      title: metadata.title || 'Untitled',
      date: metadata.date || new Date().toISOString().split('T')[0],
      excerpt: metadata.excerpt || '',
      category: metadata.category || 'General',
      readTime: metadata.readTime || metadata.readtime || '5 min',
      content,
    });
  }

  // Sort by date descending (newest first)
  posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return posts;
}

/**
 * Get a single blog post by slug.
 */
export function getPostBySlug(slug: string): BlogPostData | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}
