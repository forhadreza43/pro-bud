const Links = [
   { name: 'Features', href: './#features' },
   { name: 'Products', href: './#products' },
   { name: 'Blog', href: './#blog' },
   { name: 'Contact', href: './#contact' },
];

const NavLinks = ({ isScrolled }: { isScrolled: boolean }) => {
   return (
      <div className="flex items-center gap-x-10 text-lg">
         {Links.map((link) => (
            <a
               key={link.name}
               href={link.href}
               className={`transition-colors hidden lg:block duration-300 ${isScrolled ? 'text-gray-800 hover:text-blue-500' : 'text-white hover:text-blue-500'} transition-color duration-300`}
            >
               {link.name}
            </a>
         ))}
      </div>
   );
};

export default NavLinks;
