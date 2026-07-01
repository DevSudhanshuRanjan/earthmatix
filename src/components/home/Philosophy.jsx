import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Section, Container } from '../layout/Section';
import { Grid } from '../layout/Grid';
import { Heading, Subheading, Text } from '../ui/Typography';

gsap.registerPlugin(ScrollTrigger);

export const Philosophy = () => {
  const sectionRef = useRef(null);
  const textGroupRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered text reveal
      gsap.fromTo(textGroupRef.current.children,
        { opacity: 0, y: 30 },
        {
          opacity: 1, 
          y: 0, 
          duration: 1.2, 
          stagger: 0.3, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-background py-20 md:py-28 flex justify-center items-center text-center px-6 overflow-hidden">
      {/* Decorative large quote mark in background */}
      <div 
        className="absolute inset-0 flex justify-center items-center pointer-events-none z-0"
        aria-hidden="true"
      >
        <span className="text-[20rem] md:text-[30rem] font-ramillas text-foreground/[0.03] leading-none select-none translate-y-8 md:translate-y-12">
          "
        </span>
      </div>

      <div ref={textGroupRef} className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        <h3 className="text-accent uppercase tracking-[0.2em] text-sm md:text-base font-semibold mb-6">
          Our Philosophy
        </h3>
        
        {/* Subtle decorative divider */}
        <div className="w-12 h-[1px] bg-accent/50 mb-10" />

        <p className="font-ramillas italic text-2xl md:text-4xl lg:text-5xl text-foreground leading-relaxed md:leading-relaxed">
          "We don't just build homes.<br className="hidden md:block"/> We create timeless mountain experiences."
        </p>
      </div>
    </section>
  );
};
