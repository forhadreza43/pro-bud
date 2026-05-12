import { TextAlignJustify } from "lucide-react";

export const MenuToggle = ({ isScrolled, className }: { isScrolled: boolean; className?: string }) => {
   return (
      <>
         <TextAlignJustify className={`${isScrolled ? 'text-gray-800' : 'text-white'} transition-colors duration-300 ${className || ''}`} />
      </>
   );
};
