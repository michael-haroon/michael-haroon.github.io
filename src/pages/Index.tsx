
import React from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Current from '@/components/Current';
import About from '@/components/About';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Current />
        <About />
      </main>
    </div>
  );
};

export default Index;
