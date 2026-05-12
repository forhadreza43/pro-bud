import { LineSquiggle } from 'lucide-react';
import { TransparentButton } from '../../components/TransparentButton';
import { HeroContent } from './components/HeroContent';
import { HeroImage } from './components/HeroImage';

export const HeroSection = () => {
   return (
      <div className="relative content-center items-center bg-white box-border caret-transparent gap-x-0 contents flex-col h-min justify-start min-h-250  gap-y-0">
         <main className="relative content-center items-center box-border caret-transparent gap-x-6.25 flex flex-col shrink-0 h-min justify-center min-h-auto min-w-auto  gap-y-6.25 w-full z-6 overflow-hidden md:gap-x-12.5 md:gap-y-12.5">
            <div className="relative content-center items-center box-border caret-transparent gap-x-12.5 flex flex-col shrink-0 h-min justify-center max-w-full min-h-auto min-w-auto  gap-y-12.5 w-full z-10 pt-31.25 pb-0 md:pt-37.5 md:pb-12.5">
               <div className="relative content-center items-center box-border caret-transparent gap-x-12.5 flex flex-col shrink-0 h-min justify-center max-w-300 min-h-auto min-w-auto  gap-y-12.5 w-full">
                  <div className="relative content-center items-center box-border caret-transparent gap-x-6.25 flex flex-col shrink-0 h-min justify-center min-h-auto min-w-auto  gap-y-6.25 w-full md:gap-x-3.75 md:gap-y-3.75">
                     <div className="box-content caret-black block outline-0 md:aspect-auto md:box-border md:caret-transparent md:contents  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                        <TransparentButton
                           icon={<LineSquiggle size={18} />}
                           link="./#product"
                        >
                           Lightweight & Powerful
                        </TransparentButton>
                     </div>
                     <HeroContent />
                  </div>
                  <HeroImage />
               </div>
               <div className="absolute box-border caret-transparent saturate-[1.25] shrink-0 mask-[linear-gradient(rgb(0,0,0)_74%,rgba(0,0,0,0)_100%)]  z-1 overflow-clip inset-0">
                  <div className="absolute box-border caret-transparent  inset-0">
                     <img
                        src="hero.png"
                        alt=""
                        className="aspect-[auto_3072/2048] box-border caret-transparent h-full object-cover  align-baseline w-full"
                     />
                  </div>
               </div>
            </div>
            <div className="relative box-border caret-transparent shrink-0 h-px min-h-auto min-w-auto opacity-0  w-full overflow-clip"></div>
         </main>
      </div>
   );
};
