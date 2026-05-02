import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-8 bg-card border-t border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            {/* <span>Built with</span>
            <Heart className="w-4 h-4 text-primary fill-primary animate-pulse" />
            <span>using React & Tailwind CSS</span> */}
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Krishna Kalluraya. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
