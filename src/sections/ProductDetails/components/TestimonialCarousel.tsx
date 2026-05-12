import { TestimonialCard } from './TestimonialCard';

export const TestimonialCarousel = () => {
   return (
      <section className="static box-content caret-black block h-auto outline-0 w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:flex md:h-full md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:overflow-hidden md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
         <ul className="static [align-items:normal] box-content caret-black gap-x-[normal] block basis-auto grow-0 h-auto list-disc min-h-0 min-w-0 outline-0 overflow-x-visible overflow-y-visible gap-y-[normal] w-auto pl-10 md:relative md:items-center md:aspect-auto md:box-border md:caret-transparent md:gap-x-3.75 md:flex md:basis-full md:grow md:h-full md:list-none md:mask-[linear-gradient(to_right,rgb(0,0,0)_0%,rgb(0,0,0)_12.5%,rgb(0,0,0)_87.5%,rgb(0,0,0)_100%)] md:min-h-auto md:min-w-auto md: md:overflow-x-auto md:overflow-y-hidden md:overscroll-x-auto md:overscroll-y-auto md:gap-y-3.75 md:snap-align-none md:snap-normal md:decoration-auto md:underline-offset-auto md:w-full md:mask-0 md:bg-top-left md:pl-0 md:scroll-m-0 md:scroll-p-auto">
            <TestimonialCard
               ariaLabel="1 of 3"
               imageSrc="https://c.animaapp.com/mp1hg228Bt7PEI/assets/42.png"
               imageClassName="md:aspect-[auto_1024_/_1536]"
               ratingText="4.9/5"
               name="Olivia M."
               testimonial="They fit so comfortably and never fall out, even during workouts."
            />
            <TestimonialCard
               ariaLabel="2 of 3"
               imageSrc="https://c.animaapp.com/mp1hg228Bt7PEI/assets/40.png"
               imageClassName="md:aspect-[auto_1024_/_1024]"
               ratingText="4.9/5"
               name="Emily N."
               testimonial="Battery life is insane. I charge once and it lasts me for days."
            />
            <TestimonialCard
               ariaLabel="3 of 3"
               imageSrc="https://c.animaapp.com/mp1hg228Bt7PEI/assets/36.jpg"
               imageClassName="md:aspect-[auto_735_/_979]"
               ratingText="4.9/5"
               name="Merry Jane"
               testimonial="The sound is incredible—clear vocals and strong bass."
            />
         </ul>
         <fieldset
            aria-label="Carousel pagination controls"
            className="static [align-items:normal] box-content caret-black block justify-normal outline-0 pointer-events-auto inset-auto md:absolute md:items-center md:aspect-auto md:box-border md:caret-transparent md:flex md:justify-between md: md:overscroll-x-auto md:overscroll-y-auto md:pointer-events-none md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:p-5 md:scroll-m-0 md:scroll-p-auto md:inset-0"
         >
            <button
               type="button"
               aria-label="Previous"
               className="[align-items:normal] bg-zinc-100 caret-black inline-block h-auto justify-normal min-h-0 min-w-0 opacity-100 outline-0 text-center w-auto rounded-none md:content-center md:items-center md:aspect-auto md:bg-black/20 md:caret-transparent md:block md:h-10 md:justify-center md:justify-items-center md:min-h-auto md:min-w-auto md:opacity-0 md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-10 md:overflow-hidden md:mask-0 md:bg-top-left md:p-0 md:scroll-m-0 md:scroll-p-auto md:rounded-[40px]"
            >
               <img
                  alt=""
                  src="https://c.animaapp.com/mp1hg228Bt7PEI/assets/6tTbkXggWgQCAJ4DO2QEdXXmgM.svg"
                  className="box-content caret-black block h-auto outline-0 align-middle w-auto md:aspect-[auto_40/40] md:box-border md:caret-transparent md:inline md:h-10 md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-10 md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto"
               />
            </button>
            <button
               type="button"
               aria-label="Next"
               className="text-black [align-items:normal] bg-zinc-100 caret-black inline-block h-auto justify-normal min-h-0 min-w-0 opacity-100 outline-0 text-center w-auto rounded-none md:text-stone-950/30 md:content-center md:items-center md:aspect-auto md:bg-black/20 md:caret-transparent md:block md:h-10 md:justify-center md:justify-items-center md:min-h-auto md:min-w-auto md:opacity-0 md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-10 md:overflow-hidden md:mask-0 md:bg-top-left md:p-0 md:scroll-m-0 md:scroll-p-auto md:rounded-[40px]"
            >
               <img
                  alt=""
                  src="https://c.animaapp.com/mp1hg228Bt7PEI/assets/11KSGbIZoRSg4pjdnUoif6MKHI.svg"
                  className="box-content caret-black block h-auto outline-0 align-middle w-auto md:aspect-[auto_40/40] md:box-border md:caret-transparent md:inline md:h-10 md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-10 md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto"
               />
            </button>
         </fieldset>
         <div className="box-content caret-black min-h-0 min-w-0 outline-0 md:aspect-auto md:box-border md:caret-transparent md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto"></div>
      </section>
   );
};
