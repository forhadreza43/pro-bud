export type BenefitItemProps = {
   iconSrc: string;
   iconAlt: string;
   title: string;
   description: string;
};

export const BenefitItem = (props: BenefitItemProps) => {
   return (
      <div className="static [align-items:normal] bg-transparent box-content caret-black block flex-row h-auto justify-normal min-h-0 outline-0 w-auto rounded-none md:relative md:content-start md:items-start md:aspect-auto md:bg-white md:box-border md:caret-transparent md:flex md:flex-col md:h-min md:justify-between md:min-h-62.5 md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:overflow-hidden md:mask-0 md:bg-top-left md:p-7.5 md:scroll-m-0 md:scroll-p-auto md:rounded-6.25 after:md:accent-auto after:md:aspect-auto after:md:box-border after:md:caret-transparent after:md:text-black after:md:block after:md:text-xs after:md:not-italic after:md:normal-nums after:md:font-normal after:md:h-full after:md:tracking-[normal] after:md:leading-[normal] after:md:list-outside after:md:list-disc after:md: after:md:overscroll-x-auto after:md:overscroll-y-auto after:md:pointer-events-none after:md:absolute after:md:snap-align-none after:md:snap-normal after:md:snap-none after:md:text-start after:md:no-underline after:md:decoration-auto after:md:indent-0 after:md:normal-case after:md:underline-offset-auto after:md:visible after:md:w-full after:md:border after:md:border-zinc-50 after:md:scroll-m-0 after:md:scroll-p-auto after:md:rounded-6.25 after:md:border-separate after:md:border-solid after:md:left-0 after:md:top-0 after:md:font-sans_serif">
         <div className="static [align-items:normal] shadow-none box-content caret-black gap-x-[normal] block shrink h-auto justify-normal min-h-0 min-w-0 outline-0 gap-y-[normal] w-auto rounded-none md:relative md:content-center md:items-center md:aspect-auto md:shadow-[rgba(168,168,168,0.01)_0px_-0.301094px_1.50547px_0px_inset,rgba(168,168,168,0.02)_0px_-1.14427px_5.72133px_0px_inset,rgba(168,168,168,0.1)_0px_-5px_25px_0px_inset,rgba(255,255,255,0.08)_0px_0.602187px_3.01094px_-0.5px,rgba(255,255,255,0.1)_0px_2.28853px_11.4427px_-1px,rgba(255,255,255,0.18)_0px_10px_50px_-1.5px,rgba(255,255,255,0.09)_0px_0.482901px_0px_-0.75px_inset,rgba(255,255,255,0.18)_0px_4px_0px_-1.5px_inset] md:box-border md:caret-transparent md:gap-x-2.5 md:flex md:shrink-0 md:h-min md:justify-center md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:gap-y-2.5 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-min md:overflow-hidden md:mask-0 md:bg-top-left md:p-3.75 md:scroll-m-0 md:scroll-p-auto md:rounded-[35px]">
            <img
               src={props.iconSrc}
               alt={props.iconAlt}
               className="static box-content caret-black shrink outline-0 align-middle w-auto md:relative md:aspect-square md:box-border md:caret-transparent md:shrink-0 md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-6 md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto"
            />
         </div>
         <div className="static [align-items:normal] box-content caret-black gap-x-[normal] block flex-row shrink h-auto justify-normal min-h-0 min-w-0 outline-0 gap-y-[normal] w-auto md:relative md:content-start md:items-start md:aspect-auto md:box-border md:caret-transparent md:gap-x-2.5 md:flex md:flex-col md:shrink-0 md:h-min md:justify-center md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:gap-y-2.5 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:overflow-hidden md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
            <div className="static box-content caret-black block flex-row shrink justify-normal min-h-0 min-w-0 outline-0 w-auto break-normal md:relative md:aspect-auto md:box-border md:caret-transparent md:flex md:flex-col md:shrink-0 md:justify-start md:min-h-auto md:min-w-auto md: md:wrap-break-word md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
               <p className="text-black text-base box-content caret-black leading-[normal] min-h-0 min-w-0 outline-0 break-normal font-times md:text-zinc-600 md:text-2xl md:aspect-auto md:box-border md:caret-transparent md:leading-[28.8px] md:min-h-auto md:min-w-auto md: md:wrap-break-word md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:font-hanken_grotesk">
                  <strong className="font-bold box-content caret-black outline-0 break-normal md:font-medium md:aspect-auto md:box-border md:caret-transparent md: md:wrap-break-word md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                     {props.title}
                  </strong>
               </p>
            </div>
            <div className="static box-content caret-black block flex-row shrink justify-normal min-h-0 min-w-0 outline-0 w-auto break-normal md:relative md:aspect-auto md:box-border md:caret-transparent md:flex md:flex-col md:shrink-0 md:justify-start md:min-h-auto md:min-w-auto md: md:wrap-break-word md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
               <p className="text-black text-base box-content caret-black leading-[normal] min-h-0 min-w-0 outline-0 text-start break-normal font-times md:text-zinc-600 md:aspect-auto md:box-border md:caret-transparent md:leading-6 md:min-h-auto md:min-w-auto md: md:wrap-break-word md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:text-left md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:font-hanken_grotesk">
                  {props.description}
               </p>
            </div>
         </div>
      </div>
   );
};
