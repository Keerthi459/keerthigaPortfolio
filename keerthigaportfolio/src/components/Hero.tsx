import { ArrowDown, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-background via-background to-background-secondary">
      {/* Enhanced Background Animation Elements with Gradients */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-primary/30 to-primary-glow/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-l from-primary-glow/20 to-primary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-primary/20 to-secondary/10 rounded-full blur-2xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-10 right-1/4 w-48 h-48 bg-gradient-to-tr from-accent/20 to-primary/15 rounded-full blur-2xl animate-float" style={{ animationDelay: '3s' }}></div>
        <div className="absolute bottom-10 left-1/4 w-80 h-80 bg-gradient-to-bl from-secondary/15 to-primary-glow/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="animate-fade-up">
          <h1 className="text-hero mb-6">
            Hi, I'm <span className="text-gradient">Keerthiga</span>
          </h1>
          
          <p className="text-subtitle mb-8 max-w-3xl mx-auto">
            Software Development Enthusiast | Python Programmer
          </p>

          <p className="text-lg text-foreground-muted mb-12 max-w-2xl mx-auto">
            Turning ideas into code-driven solutions. Passionate about building efficient solutions 
            and exploring data-driven insights through modern technologies.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button 
              onClick={scrollToAbout}
              className="btn-hero animate-glow"
            >
              Explore My Work
              <ArrowDown className="ml-2 h-5 w-5" />
            </Button>
            
            <Button 
              variant="outline" 
              className="btn-outline"
              onClick={() => window.open('/KEERTHIGA_CV.pdf', '_blank')}
            >
              <Download className="mr-2 h-5 w-5" />
              Download Resume
            </Button>
          </div>
        </div>

        {/* Floating Arrow */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown 
            className="h-6 w-6 text-primary cursor-pointer" 
            onClick={scrollToAbout}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;