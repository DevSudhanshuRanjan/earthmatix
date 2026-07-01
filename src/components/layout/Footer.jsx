import React from 'react';
import { Container } from './Section';

export const Footer = () => {
  return (
    <footer className="relative bg-[#756C65] text-[#FAF9F6] overflow-hidden py-20">
      {/* Background SVG graphic - Right aligned, fully visible */}
      <div 
        className="absolute right-0 top-0 bottom-0 w-1/2 md:w-[40%] pointer-events-none bg-no-repeat bg-right bg-contain opacity-40"
        style={{ backgroundImage: `url('/src/assets/footer_bg_image.svg')` }}
      />
      
      <Container className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 min-h-[400px]">
          
          {/* LEFT COLUMN: Logo & Properties */}
          <div className="col-span-1 lg:col-span-4 flex flex-col justify-between h-full">
            <div className="mb-16 lg:mb-0 pt-2 flex flex-col items-start">
              <a href="/" className="flex flex-col items-start gap-6 hover:opacity-90 transition-opacity">
                <img 
                  src="/src/assets/EARTHMATIX_LOGO_small.png" 
                  alt="Earthmatix Logo" 
                  className="h-24 md:h-32 object-contain brightness-0 invert" 
                />
                <span className="font-ramillas text-2xl md:text-3xl tracking-[0.2em] uppercase text-[#FAF9F6]">
                  Earthmatix
                </span>
              </a>
            </div>
            
            <div className="mt-auto">
              <ul className="space-y-4 font-inter text-sm text-[#FAF9F6]">
                <li><a href="/niramayah" className="hover:opacity-70 transition-opacity">Earthmatix Niramayah Retreat</a></li>
                <li><a href="/the-pines-basot" className="hover:opacity-70 transition-opacity">Earthmatix The Pines Basot</a></li>
              </ul>
            </div>
          </div>
          
          {/* RIGHT AREA: Newsletter & Links Grid */}
          <div className="col-span-1 lg:col-span-8 flex flex-col justify-between h-full">
            
            {/* Links Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-auto pt-12">
              
              <div>
                <h4 className="font-inter text-lg mb-6 tracking-wide">Contact</h4>
                <ul className="space-y-4 font-inter text-sm text-[#FAF9F6]">
                  <li><a href="mailto:info@earthmatix.com" className="hover:opacity-70 transition-opacity">Email Us</a></li>
                  <li><span>+91 98765 43210</span></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-inter text-lg mb-6 tracking-wide">Legal</h4>
                <ul className="space-y-4 font-inter text-sm text-[#FAF9F6]">
                  <li><a href="#" className="hover:opacity-70 transition-opacity">Terms and Conditions</a></li>
                  <li><a href="#" className="hover:opacity-70 transition-opacity">Legal Notices</a></li>
                  <li><a href="#" className="hover:opacity-70 transition-opacity">Privacy Policy</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-inter text-lg mb-6 tracking-wide">Follow us</h4>
                <ul className="space-y-4 font-inter text-sm text-[#FAF9F6]">
                  <li><a href="#" className="hover:opacity-70 transition-opacity">Instagram</a></li>
                  <li><a href="#" className="hover:opacity-70 transition-opacity">Facebook</a></li>
                  <li><a href="#" className="hover:opacity-70 transition-opacity">LinkedIn</a></li>
                </ul>
              </div>
              
            </div>
          </div>
          
        </div>
      </Container>
      
      {/* Back to Top Button */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="absolute bottom-6 right-6 bg-white p-3 shadow-lg hover:bg-gray-100 transition-colors z-20 cursor-pointer"
        aria-label="Back to top"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#756C65" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
          <polyline points="18 15 12 9 6 15"></polyline>
        </svg>
      </button>
    </footer>
  );
};
