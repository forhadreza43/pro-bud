import React from 'react';

export const TransparentButton = ({
   className,
   children,
   icon,
   link,
}: {
   className?: string;
   children: React.ReactNode;
   icon?: React.ReactNode;
   link?: string;
}) => {
   return (
      <div
         className={`rounded-full z-8 p-px bg-linear-to-t from-white/50 to-white/10 backdrop-blur-md shadow-[0_4px_24px_-2px_rgba(255,255,255,0.35),inset_0_1px_0_rgba(255,255,255,0.4)] ${className || ''}`}
      >
         <div className="py-2 px-4 rounded-full ring-inset">
               <a href={link} className="text-white flex items-center gap-2">
               {icon && <span className="shrink-0">{icon}</span>}
               <p className="text-base font-semibold">{children}</p>
            </a>
         </div>
      </div>
   );
};

export default TransparentButton;
