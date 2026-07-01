import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heading } from '../ui/Typography';
import { Container } from '../layout/Section';

gsap.registerPlugin(ScrollTrigger);

export const Hero = () => {
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in text on load
      gsap.fromTo(textRef.current, 
        { opacity: 0, y: 50 }, 
        { opacity: 1, y: 0, duration: 1.5, ease: 'power3.out', delay: 0.5 }
      );

      // Parallax effect on scroll
      gsap.to(imageRef.current, {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative w-full min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-background pt-32 pb-16">
      {/* Content */}
      <Container className="relative z-10 flex flex-col justify-center items-center text-center">
        <div ref={textRef} className="max-w-4xl mb-12">
          <Heading className="text-foreground text-3xl md:text-4xl lg:text-5xl leading-tight font-ramillas">
            From the heart of Himalayas
          </Heading>
        </div>
        
        {/* Foreground Image/Video Wrapper with Bricks */}
        <div className="relative w-full max-w-7xl flex justify-center items-center">
          {/* Brick SVG Background - Screen Width */}
          <div 
            className="absolute left-1/2 -translate-x-1/2 w-screen pointer-events-none bg-repeat -z-10"
            style={{ 
              top: '10%', 
              bottom: '10%', 
              backgroundImage: `url('/src/assets/brick_bg.svg')`, 
              backgroundSize: '1200px', 
              opacity: 0.8 
            }}
          />
          
          <div ref={imageRef} className="relative w-full aspect-video rounded-md overflow-hidden shadow-2xl">
            <video 
              src="/src/assets/hero-video.mp4" 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="w-full h-full object-cover" 
            />
          </div>
        </div>
      </Container>
    </section>
  );
};
