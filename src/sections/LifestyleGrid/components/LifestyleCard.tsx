export type LifestyleCardProps = {
   containerVariant?: string;
   imageSrc: string;
   imageSizes: string;
   imageAlt?: string;
   imageVariant: string;
   title: string;
   description: string;
};

export const LifestyleCard = (props: LifestyleCardProps) => {
   return (
      <div
         className={`static [align-items:normal] box-content caret-black gap-x-[normal] block flex-row h-auto justify-normal outline-0 gap-y-[normal] w-auto rounded-none md:relative md:content-center md:items-center md:aspect-auto md:box-border md:caret-transparent md:gap-x-8 md:flex md:flex-col md:h-full md:justify-end md: md:overscroll-x-auto md:overscroll-y-auto md:gap-y-8 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:overflow-hidden md:mask-0 md:bg-top-left md:p-12.5 md:scroll-m-0 md:scroll-p-auto md:rounded-6.25 ${props.containerVariant ?? ''}`.trim()}
      >
         <div className="static box-content caret-black outline-0 rounded-none inset-auto md:absolute md:aspect-auto md:box-border md:caret-transparent md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:rounded-6.25 md:inset-0">
            <img
               sizes={props.imageSizes}
               src={props.imageSrc}
               alt={props.imageAlt ?? ''}
               className={`box-content caret-black h-auto object-fill outline-0 align-middle w-auto rounded-none md:box-border md:caret-transparent md:h-full md:object-cover md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:rounded-6.25 ${props.imageVariant}`}
            />
         </div>
         <div className="static bg-none box-content caret-black shrink outline-0 z-auto inset-auto md:absolute md:aspect-auto md:bg-[linear-gradient(rgba(84,84,84,0)_45%,rgb(0,0,0)_100%)] md:box-border md:caret-transparent md:shrink-0 md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:z-0 md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:inset-0"></div>
         <div className="static [align-items:normal] box-content caret-black gap-x-[normal] block flex-row shrink h-auto justify-normal min-h-0 min-w-0 outline-0 gap-y-[normal] w-auto z-auto md:relative md:content-center md:items-center md:aspect-auto md:box-border md:caret-transparent md:gap-x-1.25 md:flex md:flex-col md:shrink-0 md:h-min md:justify-center md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:gap-y-1.25 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:z-1 md:overflow-clip md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
            <div className="static box-content caret-black block flex-row shrink justify-normal max-w-none min-h-0 min-w-0 outline-0 w-auto break-normal md:relative md:aspect-auto md:box-border md:caret-transparent md:flex md:flex-col md:shrink-0 md:justify-start md:max-w-75 md:min-h-auto md:min-w-auto md: md:wrap-break-word md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
               <h2 className="text-black text-2xl font-bold box-content caret-black leading-[normal] min-h-0 min-w-0 outline-0 text-start break-normal font-times md:text-white md:font-medium md:aspect-auto md:box-border md:caret-transparent md:leading-[33.6px] md:min-h-auto md:min-w-auto md: md:wrap-break-word md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:text-center md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:font-cabinet_grotesk">
                  {props.title}
               </h2>
            </div>
            <div className="static box-content caret-black block flex-row shrink justify-normal max-w-none min-h-0 min-w-0 outline-0 w-auto break-normal md:relative md:aspect-auto md:box-border md:caret-transparent md:flex md:flex-col md:shrink-0 md:justify-start md:max-w-75 md:min-h-auto md:min-w-auto md: md:wrap-break-word md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
               <p className="text-black text-base box-content caret-black leading-[normal] min-h-0 min-w-0 outline-0 text-start break-normal font-times md:text-white md:aspect-auto md:box-border md:caret-transparent md:leading-6 md:min-h-auto md:min-w-auto md: md:wrap-break-word md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:text-center md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:font-hanken_grotesk">
                  {props.description}
               </p>
            </div>
         </div>
      </div>
   );
};
