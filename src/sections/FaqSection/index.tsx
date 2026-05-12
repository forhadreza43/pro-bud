import { FaqHeader } from "./components/FaqHeader";
import { FaqItem } from "./components/FaqItem";

export const FaqSection = () => {
   return (
      <section className="relative content-center items-center box-border caret-transparent gap-x-[50px] flex flex-col shrink-0 h-min justify-center min-h-[auto] min-w-[auto]  gap-y-[50px] w-full px-5 py-[25px] md:px-[25px] md:py-[50px]">
         <div className="relative content-start items-start box-border caret-transparent gap-x-8 flex flex-col shrink-0 h-min justify-center max-w-[1200px] min-h-[auto] min-w-[auto]  gap-y-8 w-full md:gap-x-[25px] md:gap-y-[25px]">
            <FaqHeader />
            <div className="box-content caret-black block outline-0 md:aspect-auto md:box-border md:caret-transparent md:contents  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
               <div className="static box-content caret-black shrink min-h-0 min-w-0 outline-0 w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:min-h-[auto] md:min-w-[auto]  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                  <div className="static [align-items:normal] box-content caret-black gap-x-[normal] block flex-row h-auto justify-normal outline-0 gap-y-[normal] w-auto md:relative md:content-center md:items-center md:aspect-auto md:box-border md:caret-transparent md:gap-x-[15px] md:flex md:flex-col md:h-min md:justify-center  md:overscroll-x-auto md:overscroll-y-auto md:gap-y-[15px] md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:overflow-hidden md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                     <div className="static box-content caret-black shrink min-h-0 min-w-0 outline-0 w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:min-h-[auto] md:min-w-[auto]  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                        <FaqItem
                           question="How long does the battery last?"
                           iconSrc="https://c.animaapp.com/mp1hg228Bt7PEI/assets/icon-27.svg"
                           iconAlt="Icon"
                        />
                     </div>
                     <div className="static box-content caret-black shrink min-h-0 min-w-0 outline-0 w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:min-h-[auto] md:min-w-[auto]  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                        <FaqItem
                           question="Do they support fast charging?"
                           iconSrc="https://c.animaapp.com/mp1hg228Bt7PEI/assets/icon-27.svg"
                           iconAlt="Icon"
                        />
                     </div>
                     <div className="static box-content caret-black shrink min-h-0 min-w-0 outline-0 w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:min-h-[auto] md:min-w-[auto]  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                        <FaqItem
                           question="Are Probuds water resistant?"
                           iconSrc="https://c.animaapp.com/mp1hg228Bt7PEI/assets/icon-27.svg"
                           iconAlt="Icon"
                        />
                     </div>
                     <div className="static box-content caret-black shrink min-h-0 min-w-0 outline-0 w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:min-h-[auto] md:min-w-[auto]  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                        <FaqItem
                           question="Do they work with both iOS and Android?"
                           iconSrc="https://c.animaapp.com/mp1hg228Bt7PEI/assets/icon-27.svg"
                           iconAlt="Icon"
                        />
                     </div>
                     <div className="static box-content caret-black shrink min-h-0 min-w-0 outline-0 w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:min-h-[auto] md:min-w-[auto]  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                        <FaqItem
                           question="Can I use only one earbud at a time?"
                           iconSrc="https://c.animaapp.com/mp1hg228Bt7PEI/assets/icon-27.svg"
                           iconAlt="Icon"
                        />
                     </div>
                     <div className="static box-content caret-black shrink min-h-0 min-w-0 outline-0 w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:min-h-[auto] md:min-w-[auto]  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                        <FaqItem
                           question="How secure is the fit?"
                           iconSrc="https://c.animaapp.com/mp1hg228Bt7PEI/assets/icon-27.svg"
                           iconAlt="Icon"
                        />
                     </div>
                     <div className="static box-content caret-black shrink min-h-0 min-w-0 outline-0 w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:min-h-[auto] md:min-w-[auto]  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                        <FaqItem
                           question="Do they support voice assistants?"
                           iconSrc="https://c.animaapp.com/mp1hg228Bt7PEI/assets/icon-27.svg"
                           iconAlt="Icon"
                        />
                     </div>
                     <div className="static box-content caret-black shrink min-h-0 min-w-0 outline-0 w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:min-h-[auto] md:min-w-[auto]  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                        <FaqItem
                           question="Is there a warranty?"
                           iconSrc="https://c.animaapp.com/mp1hg228Bt7PEI/assets/icon-27.svg"
                           iconAlt="Icon"
                        />
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
};
