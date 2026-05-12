export type FaqItemProps = {
   question: string;
   iconSrc: string;
   iconAlt: string;
};

export const FaqItem = (props: FaqItemProps) => {
   return (
      <div className="static [align-items:normal] bg-transparent shadow-none box-content caret-black gap-x-[normal] block h-auto justify-normal outline-0 gap-y-[normal] w-auto p-0 rounded-none md:relative md:content-center md:items-center md:aspect-auto md:bg-white md:shadow-[rgba(0,0,0,0.17)_0px_0px_0px_-1.875px,rgba(0,0,0,0.06)_0px_0px_0px_-3.75px] md:box-border md:caret-transparent md:gap-x-2 md:flex md:h-min md:justify-center md: md:overscroll-x-auto md:overscroll-y-auto md:gap-y-2 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:overflow-hidden md:mask-0 md:bg-top-left md:px-6.25 md:py-5 md:scroll-m-0 md:scroll-p-auto md:rounded-3xl after:md:accent-auto after:md:aspect-auto after:md:box-border after:md:caret-transparent after:md:text-black after:md:block after:md:text-xs after:md:not-italic after:md:normal-nums after:md:font-normal after:md:h-full after:md:tracking-[normal] after:md:leading-[normal] after:md:list-outside after:md:list-disc after:md: after:md:overscroll-x-auto after:md:overscroll-y-auto after:md:pointer-events-none after:md:absolute after:md:snap-align-none after:md:snap-normal after:md:snap-none after:md:text-start after:md:no-underline after:md:decoration-auto after:md:indent-0 after:md:normal-case after:md:underline-offset-auto after:md:visible after:md:w-full after:md:border after:md:border-zinc-50 after:md:scroll-m-0 after:md:scroll-p-auto after:md:rounded-3xl after:md:border-separate after:md:border-solid after:md:left-0 after:md:top-0 after:md:font-sans_serif">
         <div className="static [align-items:normal] box-content caret-black gap-x-[normal] block basis-auto grow-0 shrink h-auto justify-normal min-h-0 min-w-0 outline-0 gap-y-[normal] w-auto md:relative md:content-center md:items-center md:aspect-auto md:box-border md:caret-transparent md:gap-x-2.5 md:flex md:basis-0 md:grow md:shrink-0 md:h-min md:justify-center md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:gap-y-2.5 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-px md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
            <div className="static box-content caret-black block basis-auto flex-row grow-0 shrink justify-normal min-h-0 min-w-0 outline-0 w-auto break-normal md:relative md:aspect-auto md:box-border md:caret-transparent md:flex md:basis-0 md:flex-col md:grow md:shrink-0 md:justify-start md:min-h-auto md:min-w-auto md: md:wrap-break-word md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-px md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
               <p className="text-black text-base box-content caret-black leading-[normal] min-h-0 min-w-0 outline-0 text-start break-normal font-times md:text-zinc-600 md:text-lg md:aspect-auto md:box-border md:caret-transparent md:leading-[28.8px] md:min-h-auto md:min-w-auto md: md:wrap-break-word md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:text-left md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:font-hanken_grotesk">
                  {props.question}
               </p>
            </div>
            <div className="static box-content caret-black shrink h-auto min-h-0 min-w-0 outline-0 w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:h-6 md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-6 md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
               <div className="box-content caret-black block outline-0 md:aspect-auto md:box-border md:caret-transparent md:contents md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                  <img
                     src={props.iconSrc}
                     alt={props.iconAlt}
                     className="text-black box-content caret-black block shrink h-auto outline-0 align-middle w-auto md:text-neutral-800 md:aspect-auto md:box-border md:caret-transparent md:inline-block md:shrink-0 md:h-full md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto"
                  />
               </div>
            </div>
         </div>
      </div>
   );
};
