import { ProductGallery } from './components/ProductGallery';
import { ProductInfo } from './components/ProductInfo';
import { SpecStat } from './components/SpecStat';
import { TestimonialCarousel } from './components/TestimonialCarousel';

export const ProductDetails = () => {
   return (
      <section className="relative content-center items-center box-border caret-transparent gap-x-12.5 flex shrink-0 h-min justify-center min-h-auto min-w-auto  gap-y-12.5 w-full px-5 py-6.25 md:px-6.25 md:py-12.5">
         <div className="relative content-start items-start box-border caret-transparent gap-x-3.75 flex basis-0 flex-col grow shrink-0 h-min justify-start max-w-300 min-h-auto min-w-auto  gap-y-3.75 w-px md:gap-x-2.5 md:gap-y-2.5">
            <div className="relative content-start items-start box-border caret-transparent gap-x-3.75 flex flex-col shrink-0 h-min justify-start max-h-250 min-h-auto min-w-auto  gap-y-3.75 w-full z-1 py-0 md:gap-x-12.5 md:gap-y-12.5 md:py-6.25">
               <ProductInfo />
               <div className="relative content-center items-center box-border caret-transparent gap-x-3.75 flex flex-col shrink-0 h-min justify-center min-h-auto min-w-auto  gap-y-3.75 w-full overflow-clip p-2.5 rounded-7.5 after:accent-auto after:box-border after:caret-transparent after:text-black after:block after:text-xs after:not-italic after:normal-nums after:font-normal after:h-full after:tracking-[normal] after:leading-[normal] after:list-outside after:list-disc after: after:pointer-events-none after:absolute after:text-start after:no-underline after:indent-0 after:normal-case after:visible after:w-full after:border after:border-gray-200 after:rounded-7.5 after:border-separate after:border-solid after:left-0 after:top-0 after:font-sans_serif">
                  <div className="relative content-center items-center box-border caret-transparent gap-x-6.25 flex flex-col shrink-0 h-min justify-center min-h-auto min-w-auto  gap-y-6.25 w-full overflow-clip md:gap-x-5 md:gap-y-5">
                     <div className="relative content-center items-center box-border caret-transparent gap-x-3.75 flex flex-col shrink-0 h-min justify-start min-h-auto min-w-auto  gap-y-3.75 w-full overflow-clip md:flex-row">
                        <div className="box-content caret-black block outline-0 md:aspect-auto md:box-border md:caret-transparent md:contents md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                           <div className="static box-content caret-black basis-auto grow-0 shrink min-h-0 min-w-0 outline-0 w-auto z-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:basis-0 md:grow md:shrink-0 md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-px md:z-7 md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                              <SpecStat
                                 iconSrc="https://c.animaapp.com/mp1hg228Bt7PEI/assets/icon-23.svg"
                                 iconAlt="Icon"
                                 primaryText="Bluetooth"
                                 secondaryText="5.4"
                              />
                           </div>
                        </div>
                        <div className="box-content caret-black block outline-0 md:aspect-auto md:box-border md:caret-transparent md:contents md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                           <div className="static box-content caret-black basis-auto grow-0 shrink min-h-0 min-w-0 outline-0 w-auto z-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:basis-0 md:grow md:shrink-0 md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-px md:z-7 md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                              <SpecStat
                                 iconSrc="https://c.animaapp.com/mp1hg228Bt7PEI/assets/icon-24.svg"
                                 iconAlt="Icon"
                                 primaryText="36H"
                                 secondaryText="Battery Life"
                              />
                           </div>
                        </div>
                     </div>
                  </div>
                  <div className="box-content caret-black block outline-0 md:aspect-auto md:box-border md:caret-transparent md:contents md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                     <div className="static box-content caret-black shrink min-h-0 min-w-0 outline-0 w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                        <div className="static [align-items:normal] box-content caret-black gap-x-[normal] block flex-row h-auto justify-normal outline-0 gap-y-[normal] w-auto md:relative md:content-center md:items-center md:aspect-auto md:box-border md:caret-transparent md:gap-x-2.5 md:flex md:flex-col md:h-min md:justify-center md: md:overscroll-x-auto md:overscroll-y-auto md:gap-y-2.5 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:overflow-clip md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                           <div className="static box-content caret-black shrink min-h-0 min-w-0 outline-0 w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                              <TestimonialCarousel />
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
            <ProductGallery />
         </div>
      </section>
   );
};
