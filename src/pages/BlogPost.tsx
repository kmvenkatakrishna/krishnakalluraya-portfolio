import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getPostBySlug } from '@/lib/blog';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';

const BlogPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = id ? getPostBySlug(id) : undefined;

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl font-bold mb-4 text-gradient">Post Not Found</h1>
        <p className="text-muted-foreground mb-4">
          The blog post you are looking for does not exist.
        </p>
        <Button onClick={() => navigate('/blog')}>Back to Blog</Button>
      </div>
    );
  }

  return (
    <main className="container mx-auto px-4 py-20">
      <div className="max-w-4xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => navigate('/blog')}
          className="mb-8 text-primary hover:text-primary hover:bg-primary/10"
        >
          <ArrowLeft className="mr-2" size={16} />
          Back to All Posts
        </Button>

        <div className="space-y-6">
          <div className="space-y-4">
            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full font-mono text-sm">
              {post.category}
            </span>

            <h1 className="text-4xl md:text-5xl font-bold text-gradient">
              {post.title}
            </h1>

            <div className="flex items-center gap-6 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar size={18} />
                <span>
                  {new Date(post.date).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={18} />
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>

          <div className="h-px bg-border my-8" />

          <article className="prose prose-invert prose-lg max-w-none
            prose-headings:text-foreground prose-headings:font-bold
            prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
            prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
            prose-p:text-muted-foreground prose-p:leading-relaxed
            prose-a:text-primary prose-a:no-underline hover:prose-a:underline
            prose-strong:text-foreground
            prose-code:text-primary prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:font-mono
            prose-pre:bg-muted prose-pre:border prose-pre:border-border prose-pre:rounded-lg
            prose-li:text-muted-foreground
            prose-blockquote:border-primary prose-blockquote:text-muted-foreground
            prose-hr:border-border
          ">
            <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
              {post.content}
            </ReactMarkdown>
          </article>
        </div>
      </div>
    </main>
  );
};

export default BlogPost;