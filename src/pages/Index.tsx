
import React from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import FeaturedProjects from '@/components/FeaturedProjects';
import FeaturedPosts from '@/components/FeaturedPosts';
import About from '@/components/About';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <FeaturedProjects />
        <FeaturedPosts />
        <About />
      </main>
    </div>
  );
};

export default Index;
