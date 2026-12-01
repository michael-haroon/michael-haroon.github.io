import React from 'react';
import { Button } from '@/components/ui/button';
import { Github, Linkedin, Mail } from 'lucide-react';

const Hero = () => {
  return (
    <section className="pt-28 pb-10 border-b">
      <div className="container mx-auto px-4 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <p className="text-xl md:text-2xl text-foreground max-w-2xl animate-fade-in">
            This is where I publicly keep track of my accomplishments and what I find interesting.
          </p>
        </div>
        <div className="flex items-center gap-1 animate-fade-in">
          <Button variant="outline" size="sm" className="mr-2" asChild>
            <a href="#about">About Me</a>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <a href="https://github.com/michael-haroon" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Github className="h-5 w-5" />
            </a>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <a href="https://linkedin.com/in/michael-haroon" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin className="h-5 w-5" />
            </a>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <a href="mailto:michael.r.haroon@gmail.com" aria-label="Email">
              <Mail className="h-5 w-5" />
            </a>
          </Button>
          {/* <Button variant="ghost" size="icon" asChild>
            <a href="https://kaggle.com/michaelharoon" target="_blank" rel="noopener noreferrer" aria-label="Kaggle">
              <span className="font-bold text-sm">Kaggle</span>
            </a>
          </Button> */}
        </div>
      </div>
    </section>
  );
};

export default Hero;
