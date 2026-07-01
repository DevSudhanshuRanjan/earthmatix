import React, { useEffect } from 'react';
import { Container } from '../components/layout/Section';
import { Grid } from '../components/layout/Grid';
import { Heading, Subheading, Text } from '../components/ui/Typography';
import { Button } from '../components/ui/Button';

export const Contact = () => {
  useEffect(() => {
    document.title = "Contact - Earthmatix | Luxury Real Estate";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-background min-h-screen pt-32 md:pt-48 pb-16">
      <Container>
        <Grid cols={2} gap={16}>
          <div className="col-span-1 pr-0 md:pr-12">
            <Subheading className="mb-4">Get in Touch</Subheading>
            <Heading className="mb-8">Your Himalayan Dream Awaits</Heading>
            <Text className="mb-8">
              Whether you are looking to acquire one of our signature estates or commission a bespoke sanctuary, our dedicated team is here to assist you with absolute discretion.
            </Text>

            <div className="space-y-6 mt-12">
              <div>
                <h4 className="font-priestacy text-xl mb-1 text-accent">Email</h4>
                <a href="mailto:info@earthmatix.com" className="font-inter text-foreground hover:text-accent transition-colors">info@earthmatix.com</a>
              </div>
              <div>
                <h4 className="font-priestacy text-xl mb-1 text-accent">Phone</h4>
                <p className="font-inter text-foreground">+91 98765 43210</p>
              </div>
              <div>
                <h4 className="font-priestacy text-xl mb-1 text-accent">Office</h4>
                <p className="font-inter text-foreground max-w-xs">
                  Earthmatix Headquarters, Upper Mall Road, Ranikhet, Uttarakhand
                </p>
              </div>
            </div>
          </div>

          <div className="col-span-1">
            <div className="bg-foreground/[0.02] border border-foreground/10 p-8 md:p-12 rounded-sm shadow-xl relative overflow-hidden">
              <div 
                className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-multiply bg-repeat"
                style={{ backgroundImage: `url('/src/assets/brick_bg.svg')`, backgroundSize: '200px' }}
              />
              <form className="relative z-10 space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block font-inter text-sm uppercase tracking-widest text-foreground/80 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-transparent border-b border-foreground/20 focus:border-accent outline-none py-3 font-inter transition-colors text-foreground"
                    placeholder="Your Name"
                  />
                </div>
                
                <div>
                  <label className="block font-inter text-sm uppercase tracking-widest text-foreground/80 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full bg-transparent border-b border-foreground/20 focus:border-accent outline-none py-3 font-inter transition-colors text-foreground"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block font-inter text-sm uppercase tracking-widest text-foreground/80 mb-2">Inquiry Type</label>
                  <select className="w-full bg-transparent border-b border-foreground/20 focus:border-accent outline-none py-3 font-inter transition-colors text-foreground appearance-none">
                    <option className="bg-background text-foreground">Acquire an Estate</option>
                    <option className="bg-background text-foreground">Commission a Project</option>
                    <option className="bg-background text-foreground">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block font-inter text-sm uppercase tracking-widest text-foreground/80 mb-2">Message</label>
                  <textarea 
                    className="w-full bg-transparent border-b border-foreground/20 focus:border-accent outline-none py-3 font-inter transition-colors text-foreground resize-none h-24"
                    placeholder="Tell us about your vision..."
                  ></textarea>
                </div>

                <Button variant="primary" className="w-full mt-8">
                  Submit Inquiry
                </Button>
              </form>
            </div>
          </div>
        </Grid>
      </Container>
    </div>
  );
};
