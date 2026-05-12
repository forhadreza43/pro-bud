import { BenefitGrid } from './components/BenefitGrid';
import { ProductCard } from './components/ProductCard';
import { ProductIntro } from './components/ProductIntro';

export const ProductOverview = () => {
   return (
      <section className="relative content-center items-center box-border caret-transparent gap-x-12.5 flex shrink-0 h-min justify-center min-h-auto min-w-auto  gap-y-12.5 w-full px-5 py-6.25 md:px-6.25 md:py-12.5">
         <div className="relative content-start items-start box-border caret-transparent gap-x-12.5 flex basis-0 flex-col grow shrink-0 h-min justify-start max-w-300 min-h-auto min-w-auto  gap-y-12.5 w-px md:gap-x-6.25 md:gap-y-6.25">
            <div className="relative content-start items-start box-border caret-transparent gap-x-12.5 flex flex-col shrink-0 h-min justify-start min-h-auto min-w-auto  gap-y-12.5 w-full z-1 md:gap-x-3.75 md:gap-y-3.75">
               <ProductIntro />
               <ProductCard />
            </div>
            <BenefitGrid />
         </div>
      </section>
   );
};
