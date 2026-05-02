import Navigation from '@/components/Navigation';
import Blog from '@/components/Blog';
import Footer from '@/components/Footer';

const BlogPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Blog />
      </main>
      <Footer />
    </div>
  );
};

export default BlogPage;
