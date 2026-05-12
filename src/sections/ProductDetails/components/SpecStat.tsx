export type SpecStatProps = {
   iconSrc: string;
   iconAlt: string;
   primaryText: string;
   secondaryText: string;
};

export const SpecStat = (props: SpecStatProps) => {
   return (
      <div className="static [align-items:normal] bg-transparent box-content caret-black block h-auto justify-normal outline-0 w-auto p-0 rounded-none md:relative md:content-center md:items-center md:aspect-auto md:bg-white md:box-border md:caret-transparent md:flex md:h-min md:justify-between md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:overflow-hidden md:mask-0 md:bg-top-left md:pl-5 md:pr-6.25 md:py-5 md:scroll-m-0 md:scroll-p-auto md:rounded-6.25">
         <img
            src={props.iconSrc}
            alt={props.iconAlt}
            className="static box-content caret-black shrink outline-0 align-middle w-auto md:relative md:aspect-square md:box-border md:caret-transparent md:shrink-0 md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-9 md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto"
         />
         <div className="static [align-items:normal] box-content caret-black gap-x-[normal] block flex-row shrink h-auto justify-normal min-h-0 min-w-0 outline-0 gap-y-[normal] w-auto md:relative md:content-end md:items-end md:aspect-auto md:box-border md:caret-transparent md:gap-x-1.25 md:flex md:flex-col md:shrink-0 md:h-min md:justify-center md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:gap-y-1.25 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-min md:overflow-clip md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
            <div className="static box-content caret-black block flex-row shrink justify-normal min-h-0 min-w-0 outline-0 text-wrap md:relative md:aspect-auto md:box-border md:caret-transparent md:flex md:flex-col md:shrink-0 md:justify-start md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:text-nowrap md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
               <p className="text-black text-base font-normal box-content caret-black leading-[normal] min-h-0 min-w-0 outline-0 text-start text-wrap font-times md:text-zinc-600 md:text-lg md:font-semibold md:aspect-auto md:box-border md:caret-transparent md:leading-[28.8px] md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:text-left md:decoration-auto md:underline-offset-auto md:text-nowrap md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:font-hanken_grotesk">
                  {props.primaryText}
               </p>
            </div>
            <div className="static box-content caret-black block flex-row shrink justify-normal min-h-0 min-w-0 outline-0 text-wrap md:relative md:aspect-auto md:box-border md:caret-transparent md:flex md:flex-col md:shrink-0 md:justify-start md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:text-nowrap md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
               <p className="text-black text-base box-content caret-black leading-[normal] min-h-0 min-w-0 outline-0 text-start text-wrap font-times md:text-stone-500 md:aspect-auto md:box-border md:caret-transparent md:leading-6 md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:text-left md:decoration-auto md:underline-offset-auto md:text-nowrap md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:font-hanken_grotesk">
                  {props.secondaryText}
               </p>
            </div>
         </div>
      </div>
   );
};
