import { useEffect, useState } from 'react';
import { MenuToggle } from './components/MenuToggle';
import { NavbarLogo } from './components/NavbarLogo';
import NavLinks from './components/NavLinks';
import { TransparentButton } from '../../components/TransparentButton';

export const Navbar = () => {
   //when schroll down, the navbar should have a background color and a shadow
   const [isScrolled, setIsScrolled] = useState(false);

   useEffect(() => {
      const handleScroll = () => {
         setIsScrolled(window.scrollY > 400);
      };
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
   }, []);

   return (
      <div
         className={`fixed top-0 inset-x-0 z-9 py-6 ${isScrolled ? 'bg-white shadow' : 'bg-linear-to-t from-transparent to-white/5 backdrop-blur-lg'} transition-colors duration-300`}
      >
         <div className="flex justify-between items-center max-w-345 gap-x-2.5 px-6 mx-auto">
            <NavbarLogo isScrolled={isScrolled} />
            <NavLinks isScrolled={isScrolled} />
            <TransparentButton
               link="./#products"
               className="hidden lg:inline-flex bg-orange-500"
            >
               View Products
            </TransparentButton>
            <MenuToggle isScrolled={isScrolled} className="lg:hidden" />
         </div>
      </div>
   );
};
