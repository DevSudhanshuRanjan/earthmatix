import React from 'react';
import { Section, Container } from '../layout/Section';
import { Grid } from '../layout/Grid';
import { Heading, Subheading, Text } from '../ui/Typography';
import BorderGlow from '../ui/BorderGlow';
import { Button } from '../ui/Button';

const projects = [
  {
    title: 'Niramayah Retreat',
    description: 'An enclave of peaceful living designed for those who seek refuge in the clouds. Expansive glass facades frame uninterrupted panoramic mountain views.',
    stats: [
      { label: '5,200 Sq.Ft Estate', icon: '📐' },
      { label: '4 Luxury Suites', icon: '🛏️' }
    ],
    image: '/src/assets/Niramayah.png',
    link: '/niramayah'
  },
  {
    title: 'The Pines',
    description: 'Intimate 2-bedroom luxury residences nestled within ancient coniferous forests. Combining rustic alpine charm with modern amenities.',
    stats: [
      { label: '2,800 Sq.Ft Villa', icon: '📐' },
      { label: 'Wraparound Heated Deck', icon: '🔥' }
    ],
    image: '/src/assets/Pines.jpeg',
    link: '/the-pines-basot'
  }
];

export const Projects = () => {
  return (
    <section className="relative bg-background py-24 md:py-32">
      
      <Container className="relative z-10">
        <div className="text-center mb-16">
          <h3 className="text-accent uppercase tracking-[0.2em] text-sm font-semibold mb-4">
            Exclusive Estates
          </h3>
          <Heading className="text-foreground text-4xl md:text-5xl">Our Signature Projects</Heading>
        </div>

        <Grid cols={2} gap={8}>
          {projects.map((project, idx) => (
            <div key={idx} className="group flex flex-col h-full cursor-pointer">
              <BorderGlow 
                glowColor="41 57 64"
                backgroundColor="#ffffff"
                colors={['#dcb56c', '#ebd4a3', '#1c3624']}
                borderWidth={1}
                className="w-full h-full rounded-2xl bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col overflow-hidden transition-transform duration-500 hover:-translate-y-2"
                animated={true}
              >
                {/* Image Section */}
                <div className="w-full aspect-[4/3] overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                  />
                </div>
                
                {/* Content Section */}
                <div className="p-8 flex-1 flex flex-col">
                  <h3 className="font-ramillas text-2xl md:text-3xl text-foreground mb-4">{project.title}</h3>
                  <p className="font-inter text-foreground/70 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>
                  
                  <div className="mt-auto border-t border-border pt-6 flex flex-col gap-3">
                    {project.stats.map((stat, sIdx) => (
                      <div key={sIdx} className="flex items-center gap-3">
                        <span className="opacity-60">{stat.icon}</span>
                        <span className="font-inter text-foreground/80 text-sm font-medium">{stat.label}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-8">
                    <span className="font-inter text-xs uppercase tracking-widest font-semibold text-foreground/90 group-hover:text-accent transition-colors">
                      View Details &rarr;
                    </span>
                  </div>
                </div>
              </BorderGlow>
            </div>
          ))}
        </Grid>
      </Container>
    </section>
  );
};
