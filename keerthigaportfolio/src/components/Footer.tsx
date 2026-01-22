import { ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          {/* Back to Top Button */}
          <Button
            onClick={scrollToTop}
            variant="outline"
            size="sm"
            className="btn-outline mb-8 mx-auto"
          >
            <ArrowUp className="mr-2 h-4 w-4" />
            Back to Top
          </Button>

          {/* Name and Title */}
          <h3 className="text-2xl font-bold text-gradient mb-2">Keerthiga</h3>
          <p className="text-foreground-muted mb-6">Software Development Enthusiast</p>

          {/* Copyright */}
          <div className="border-t border-border pt-6">
            <p className="text-foreground-muted text-sm">
              © {new Date().getFullYear()} Keerthiga. All rights reserved.
            </p>
            <p className="text-foreground-muted text-xs mt-2">
              Built with React, TypeScript & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;