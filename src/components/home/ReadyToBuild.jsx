import React from 'react';
import { Section, Container } from '../layout/Section';
import { Heading, Text } from '../ui/Typography';
import { Button } from '../ui/Button';
import BorderGlow from '../ui/BorderGlow';

export const ReadyToBuild = () => {
  return (
    <section className="relative w-full py-40 md:py-55 flex items-center justify-center overflow-hidden bg-background">
      {/* Brick SVG Full Width Background */}
      <div 
        className="absolute inset-0 pointer-events-none bg-repeat"
        style={{ backgroundImage: `url('/src/assets/brick_bg.svg')`, backgroundSize: '1200px', opacity: 0.8 }}
      />
      
      {/* White floating card */}
      <Container className="relative z-10 max-w-4xl">
        <BorderGlow
          glowColor="41 57 64"
          backgroundColor="#ffffff"
          colors={['#dcb56c', '#ebd4a3', '#1c3624']}
          borderWidth={1}
          animated={true}
          className="bg-background py-20 px-8 shadow-2xl flex flex-col items-center text-center w-full h-full rounded-none"
        >
          <h2 className="font-ramillas text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            Ready to Build on Solid Ground
          </h2>
          <p className="font-inter text-foreground/70 text-sm md:text-base max-w-2xl mx-auto mb-10 leading-relaxed">
            Let your dream unfold with ease. From the first step to your arrival in our Himalayan sanctuaries, discover how to reach us and connect with our devoted architects to design an estate as seamless as it is magical.
          </p>
          <a 
            href="/contact" 
            className="font-inter text-sm font-semibold tracking-widest uppercase text-foreground/80 hover:text-accent border-b border-border hover:border-accent pb-1 transition-all"
          >
            Contact us
          </a>
        </BorderGlow>
      </Container>
    </section>
  );
};
