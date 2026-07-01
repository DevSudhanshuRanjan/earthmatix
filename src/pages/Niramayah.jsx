import React, { useEffect } from 'react';
import { Section, Container } from '../components/layout/Section';
import { Grid } from '../components/layout/Grid';
import { Heading, Subheading, Text } from '../components/ui/Typography';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Niramayah = () => {
  useEffect(() => {
    document.title = "Niramayah - Earthmatix | Luxury Real Estate";
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      gsap.from('.reveal-text', {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.reveal-trigger',
          start: 'top 80%'
        }
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full h-[70vh] md:h-[80vh] overflow-hidden bg-[#111]">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
          style={{ backgroundImage: `url('/src/assets/Niramayah.png')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-black/40 to-transparent" />
        
        <Container className="relative z-10 h-full flex flex-col justify-end pb-24">
          <Subheading className="mb-4 text-white drop-shadow-lg">Mukteshwar, Himalayas</Subheading>
          <Heading className="text-white text-5xl md:text-7xl drop-shadow-2xl">Niramayah</Heading>
        </Container>
      </section>

      {/* Content Section */}
      <Section className="reveal-trigger">
        <Container>
          <Grid cols={2} gap={16} className="items-start">
            <div className="col-span-1">
              <h3 className="font-priestacy text-3xl md:text-4xl mb-8 reveal-text">A Sanctuary Above the Clouds</h3>
              <Text className="mb-6 reveal-text">
                Nestled in the serene heights of Mukteshwar, Niramayah is a testament to architectural brilliance and natural harmony. This signature estate offers unobstructed, panoramic views of the snow-capped Himalayan peaks.
              </Text>
              <Text className="reveal-text">
                Every detail of Niramayah is designed with luxury in mind—from the sprawling living spaces wrapped in floor-to-ceiling glass to the meticulously landscaped terraced gardens that blend seamlessly with the mountainous terrain.
              </Text>
            </div>
            <div className="col-span-1 grid grid-cols-2 gap-4">
               {/* Quick stats/features */}
               <div className="border border-foreground/10 p-8 text-center reveal-text bg-foreground/[0.02]">
                 <h4 className="font-ramillas text-3xl text-accent mb-2">4</h4>
                 <p className="font-inter text-sm uppercase tracking-widest text-foreground/70">Bedrooms</p>
               </div>
               <div className="border border-foreground/10 p-8 text-center reveal-text bg-foreground/[0.02]">
                 <h4 className="font-ramillas text-3xl text-accent mb-2">6,500</h4>
                 <p className="font-inter text-sm uppercase tracking-widest text-foreground/70">Sq. Ft.</p>
               </div>
               <div className="border border-foreground/10 p-8 text-center reveal-text col-span-2 bg-foreground/[0.02]">
                 <h4 className="font-ramillas text-3xl text-accent mb-2">Private</h4>
                 <p className="font-inter text-sm uppercase tracking-widest text-foreground/70">Heated Infinity Pool</p>
               </div>
            </div>
          </Grid>
        </Container>
      </Section>
    </div>
  );
};
