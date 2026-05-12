// import { FeatureCard } from './components/FeatureCard';
import FeatureHighlightGrid from './components/FeatureHighlightGrid';

export const FeatureHighlights = () => {
   return (
      <section className="mt-30">
         <FeatureHighlightGrid />
         {/* <div className="relative content-start items-start box-border caret-transparent gap-x-8 flex flex-col shrink-0 h-min justify-start max-w-300 min-h-auto min-w-auto  gap-y-8 w-full z-10 pb-6.25 px-6.25 scroll-mt-125">
            <div className="relative content-center items-center box-border caret-transparent gap-x-3.75 flex flex-col shrink-0 h-min justify-center min-h-150 min-w-auto  gap-y-3.75 translate-y-[85.0619px] w-full scale-[0.914938] md:gap-x-6.25 md:gap-y-6.25 md:translate-y-25 md:scale-90">
               <div className="relative content-center items-center box-border caret-transparent gap-x-6.25 flex shrink-0 h-min justify-center min-h-auto min-w-auto  gap-y-6.25 w-full overflow-clip">
                  <div className="box-content caret-black block outline-0 md:aspect-auto md:box-border md:caret-transparent md:contents md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                     <div className="static box-content caret-black basis-auto grow-0 shrink min-h-0 min-w-0 outline-0 w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:basis-0 md:grow md:shrink-0 md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-px md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                        <FeatureCard
                           containerVariant="pt-0 px-0 md:h-min md:pt-7.5 md:px-7.5"
                           textContainerVariant="[align-items:normal] gap-x-[normal] block flex-row justify-normal gap-y-[normal] md:content-start md:items-start md:gap-x-1.25 md:flex md:flex-col md:h-min md:justify-center md:gap-y-1.25"
                           imageWrapperVariant="md:aspect-[1.14175/1] md:[mask-image:linear-gradient(0deg,rgba(0,0,0,0)_0%,rgb(0,0,0)_20%)]"
                           title="Immersive Sound"
                           description="Hear music the way it was meant to be heard."
                           imageSrc="https://c.animaapp.com/mp1hg228Bt7PEI/assets/33.png"
                           imageAlt=""
                           imageClassName="box-content caret-black h-auto object-fill object-[50%_50%] outline-0 align-middle w-auto md:aspect-[auto_1024_/_1050] md:box-border md:caret-transparent md:h-full md:object-contain md:object-[50%_100%] md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto"
                           imageSizes="calc(max(min(100vw, 1200px) - 50px, 1px) - 60px)"
                        />
                     </div>
                  </div>
               </div>
               <div className="relative content-center items-center box-border caret-transparent gap-x-3.75 flex flex-col shrink-0 h-min justify-center min-h-auto min-w-auto  gap-y-3.75 w-full md:gap-x-6.25 md:gap-y-6.25">
                  <div className="box-content caret-black block outline-0 md:aspect-auto md:box-border md:caret-transparent md:contents md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                     <div className="static box-content caret-black shrink min-h-0 min-w-0 outline-0 w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                        <FeatureCard
                           containerVariant="md:h-[235px] md:p-7.5"
                           textContainerVariant="basis-auto grow-0 z-auto md:basis-0 md:grow md:h-px md:z-1"
                           imageWrapperVariant="basis-auto grow-0 h-auto md:basis-0 md:grow md:h-px"
                           imageSrc="https://c.animaapp.com/mp1hg228Bt7PEI/assets/1.avif"
                           imageAlt=""
                           imageClassName="box-content caret-black h-auto object-fill object-[50%_50%] outline-0 align-middle w-auto md:aspect-[auto_1742/605] md:box-border md:caret-transparent md:h-full md:object-contain md:object-[50%_100%] md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto"
                           imageSizes="calc(calc(min(100vw, 1200px) - 50px) - 60px)"
                        />
                     </div>
                  </div>
                  <div className="relative content-center items-center box-border caret-transparent gap-x-3.75 flex flex-col shrink-0 h-min justify-center min-h-auto min-w-auto  gap-y-3.75 w-full md:gap-x-6.25 md:flex-row md:gap-y-6.25">
                     <div className="box-content caret-black block outline-0 md:aspect-auto md:box-border md:caret-transparent md:contents md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                        <div className="static box-content caret-black basis-auto grow-0 shrink min-h-0 min-w-0 outline-0 w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:basis-0 md:grow md:shrink-0 md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-px md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                           <FeatureCard
                              containerVariant="pt-0 px-0 md:h-[340px] md:pt-7.5 md:px-7.5"
                              textContainerVariant="[align-items:normal] gap-x-[normal] block flex-row justify-normal gap-y-[normal] md:content-start md:items-start md:gap-x-1.25 md:flex md:flex-col md:h-min md:justify-center md:gap-y-1.25"
                              imageWrapperVariant="basis-auto grow-0 h-auto md:aspect-auto md:basis-0 md:grow md:h-px md:[mask-image:linear-gradient(0deg,rgba(0,0,0,0)_0%,rgb(0,0,0)_25%)]"
                              title="Powerful"
                              description="Enjoy up to 30 hours of total playtime."
                              imageSrc="https://c.animaapp.com/mp1hg228Bt7PEI/assets/39.png"
                              imageAlt=""
                              imageClassName="box-content caret-black h-auto object-fill object-[50%_50%] outline-0 align-middle w-auto md:aspect-[auto_1140_/_653] md:box-border md:caret-transparent md:h-full md:object-contain md:object-[50%_100%] md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto"
                              imageSizes="calc(max((min(100vw, 1200px) - 75px) / 2, 1px) - 60px)"
                           />
                        </div>
                     </div>
                     <div className="box-content caret-black block outline-0 md:aspect-auto md:box-border md:caret-transparent md:contents md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                        <div className="static box-content caret-black basis-auto grow-0 shrink min-h-0 min-w-0 outline-0 w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:basis-0 md:grow md:shrink-0 md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-px md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                           <FeatureCard
                              containerVariant="pt-0 px-0 md:h-[340px] md:pt-7.5 md:px-7.5"
                              textContainerVariant="[align-items:normal] gap-x-[normal] block flex-row justify-normal gap-y-[normal] md:content-start md:items-start md:gap-x-1.25 md:flex md:flex-col md:h-min md:justify-center md:gap-y-1.25"
                              imageWrapperVariant="basis-auto grow-0 h-auto md:aspect-auto md:basis-0 md:grow md:h-px md:[mask-image:linear-gradient(0deg,rgba(0,0,0,0)_0%,rgb(0,0,0)_25%)]"
                              title="Maximum Comfort"
                              description="So light, you’ll forget they’re there."
                              imageSrc="https://c.animaapp.com/mp1hg228Bt7PEI/assets/31.png"
                              imageAlt=""
                              imageClassName="box-content caret-black h-auto object-fill object-[50%_50%] outline-0 align-middle w-auto md:aspect-[auto_954_/_855] md:box-border md:caret-transparent md:h-full md:object-contain md:object-[50%_100%] md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto"
                              imageSizes="calc(max((min(100vw, 1200px) - 75px) / 2, 1px) - 60px)"
                           />
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div> */}
      </section>
   );
};
