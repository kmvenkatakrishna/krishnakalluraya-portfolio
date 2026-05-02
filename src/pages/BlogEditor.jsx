import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { useToast } from '@/hooks/use-toast';
import { blogApi } from '@/lib/api';

const BlogEditor = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [category, setCategory] = useState('');
  const [content, setContent] = useState('');
  const [readTime, setReadTime] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    if (!title || !category || !content || !readTime) {
      toast({
        title: 'Missing Fields',
        description: 'Please fill in all fields before saving.',
        variant: 'destructive',
      });
      return;
    }

    setIsSaving(true);
    try {
      await blogApi.create({
        title,
        excerpt: excerpt || title, // Use title as excerpt if not provided
        content,
        category,
        readTime,
      });

      toast({
        title: 'Blog Post Saved!',
        description: 'Your blog post has been saved successfully.',
      });

      // Navigate back to blog list after a short delay
      setTimeout(() => {
        navigate('/blog');
      }, 1500);
    } catch (error) {
      console.error('Error saving blog post:', error);
      toast({
        title: 'Error',
        description: error?.message || 'Failed to save blog post. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <Button
              variant="ghost"
              onClick={() => navigate('/#blog')}
              className="text-primary hover:text-primary hover:bg-primary/10"
            >
              <ArrowLeft className="mr-2" size={16} />
              Back to Blog
            </Button>
            <Button 
              onClick={handleSave} 
              className="bg-primary hover:bg-primary/90"
              disabled={isSaving}
            >
              <Save className="mr-2" size={16} />
              {isSaving ? 'Saving...' : 'Save Post'}
            </Button>
          </div>

          <Card className="p-8 bg-card border-border">
            <h1 className="text-3xl font-bold mb-8 text-gradient">
              Write a New Blog Post
            </h1>

            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  placeholder="Enter your blog post title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="bg-background border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="excerpt">Excerpt</Label>
                <Textarea
                  id="excerpt"
                  placeholder="A brief summary of your blog post..."
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  className="bg-background border-border"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger className="bg-background border-border">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Frontend">Frontend</SelectItem>
                      <SelectItem value="Backend">Backend</SelectItem>
                      <SelectItem value="Database">Database</SelectItem>
                      <SelectItem value="DevOps">DevOps</SelectItem>
                      <SelectItem value="Tutorial">Tutorial</SelectItem>
                      <SelectItem value="Career">Career</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="readTime">Read Time</Label>
                  <Input
                    id="readTime"
                    placeholder="e.g., 5 min"
                    value={readTime}
                    onChange={(e) => setReadTime(e.target.value)}
                    className="bg-background border-border"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="content">Content</Label>
                <Textarea
                  id="content"
                  placeholder="Write your blog post content here. You can use HTML for formatting..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="min-h-[400px] bg-background border-border font-mono text-sm"
                />
                <p className="text-sm text-muted-foreground">
                  Tip: You can use HTML tags like &lt;h2&gt;, &lt;p&gt;, &lt;code&gt;, &lt;pre&gt; for formatting
                </p>
              </div>

              <div className="pt-4">
                <Button 
                  onClick={handleSave} 
                  className="w-full bg-primary hover:bg-primary/90"
                  size="lg"
                  disabled={isSaving}
                >
                  <Save className="mr-2" size={18} />
                  {isSaving ? 'Publishing...' : 'Publish Blog Post'}
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BlogEditor;