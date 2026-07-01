import React from 'react';
import StaggeredMenu from '@/components/ui/StaggeredMenu';

export const Navbar = () => {
  const menuItems = [
    { label: 'Home', link: '/' },
    { label: 'Niramayah', link: '/niramayah' },
    { label: 'The Pines Basot', link: '/the-pines-basot' },
    { label: 'Contact', link: '/contact' },
  ];

  const socialItems = [
    { label: 'Instagram', link: '#' },
    { label: 'Facebook', link: '#' },
  ];

  return (
    <StaggeredMenu 
      items={menuItems}
      socialItems={socialItems}
      logoUrl="/src/assets/EARTHMATIX_LOGO_small.png"
      accentColor="#D4AF37"
      menuButtonColor="#111111"
      openMenuButtonColor="#111111"
      colors={['#FFFFFF', '#F9F9F9']} 
      isFixed={true}
      displayItemNumbering={false}
    />
  );
};
