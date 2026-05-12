import { FingerprintPattern } from 'lucide-react';
export const NavbarLogo = ({ isScrolled }: { isScrolled: boolean }) => {
   return (
      <a href="/">
         <div className="flex items-center gap-x-2.5">
            <div className="bg-linear-to-t from-orange-400 to-orange-600 rounded-2xl p-3">
               <FingerprintPattern size={20} className="text-white" />
            </div>
            <span
               className={`${isScrolled ? 'text-gray-800' : ' text-white'} text-2xl transition-colors duration-300`}
            >
               ProBud
            </span>
         </div>
      </a>
   );
};
