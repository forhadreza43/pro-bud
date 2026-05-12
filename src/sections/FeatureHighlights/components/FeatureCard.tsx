export type FeatureCardProps = {
   containerVariant: string;
   textContainerVariant: string;
   imageWrapperVariant: string;
   title?: string;
   description?: string;
   imageSrc: string;
   imageAlt: string;
   imageClassName: string;
   imageSizes: string;
};

export const FeatureCard = (props: FeatureCardProps) => {
   return (
      <div
         className={`static [align-items:normal] bg-transparent box-content caret-black gap-x-[normal] block flex-row h-auto justify-normal outline-0 gap-y-[normal] w-auto rounded-none md:relative md:content-start md:items-start md:aspect-auto md:bg-white md:box-border md:caret-transparent md:gap-x-6.25 md:flex md:flex-col md:justify-center md: md:overscroll-x-auto md:overscroll-y-auto md:gap-y-6.25 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:overflow-hidden md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:rounded-6.25 after:md:accent-auto after:md:aspect-auto after:md:box-border after:md:caret-transparent after:md:text-black after:md:block after:md:text-xs after:md:not-italic after:md:normal-nums after:md:font-normal after:md:h-full after:md:tracking-[normal] after:md:leading-[normal] after:md:list-outside after:md:list-disc after:md: after:md:overscroll-x-auto after:md:overscroll-y-auto after:md:pointer-events-none after:md:absolute after:md:snap-align-none after:md:snap-normal after:md:snap-none after:md:text-start after:md:no-underline after:md:decoration-auto after:md:indent-0 after:md:normal-case after:md:underline-offset-auto after:md:visible after:md:w-full after:md:border after:md:border-zinc-50 after:md:scroll-m-0 after:md:scroll-p-auto after:md:rounded-6.25 after:md:border-separate after:md:border-solid after:md:left-0 after:md:top-0 after:md:font-sans_serif ${props.containerVariant}`}
      >
         <div
            className={`static box-content caret-black shrink h-auto min-h-0 min-w-0 outline-0 w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:overflow-clip md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto ${props.textContainerVariant}`}
         >
            {(props.title || props.description) && (
               <>
                  {props.title && (
                     <div className="static box-content caret-black block flex-row shrink justify-normal min-h-0 min-w-0 outline-0 w-auto break-normal md:relative md:aspect-auto md:box-border md:caret-transparent md:flex md:flex-col md:shrink-0 md:justify-start md:min-h-auto md:min-w-auto md: md:wrap-break-word md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                        <p className="text-black text-base box-content caret-black leading-[normal] min-h-0 min-w-0 outline-0 break-normal font-times md:text-neutral-900 md:text-2xl md:aspect-auto md:box-border md:caret-transparent md:leading-[28.8px] md:min-h-auto md:min-w-auto md: md:wrap-break-word md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:font-hanken_grotesk">
                           {props.title}
                        </p>
                     </div>
                  )}
                  {props.description && (
                     <div className="static box-content caret-black block flex-row shrink justify-normal min-h-0 min-w-0 outline-0 w-auto break-normal md:relative md:aspect-auto md:box-border md:caret-transparent md:flex md:flex-col md:shrink-0 md:justify-start md:min-h-auto md:min-w-auto md: md:wrap-break-word md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                        <p className="text-black text-base box-content caret-black leading-[normal] min-h-0 min-w-0 outline-0 text-start break-normal font-times md:text-zinc-600 md:text-lg md:aspect-auto md:box-border md:caret-transparent md:leading-[28.8px] md:min-h-auto md:min-w-auto md: md:wrap-break-word md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:text-left md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:font-hanken_grotesk">
                           {props.description}
                        </p>
                     </div>
                  )}
               </>
            )}
         </div>
         <div
            className={`static box-content caret-black shrink min-h-0 min-w-0 outline-0 w-auto z-auto md:relative md:box-border md:caret-transparent md:shrink-0 md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:z-1 md:overflow-clip md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto ${props.imageWrapperVariant}`}
         >
            <div className="static box-content caret-black outline-0 inset-auto md:absolute md:aspect-auto md:box-border md:caret-transparent md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:inset-0">
               <img
                  sizes={props.imageSizes}
                  src={props.imageSrc}
                  alt={props.imageAlt}
                  className={props.imageClassName}
               />
            </div>
         </div>
      </div>
   );
};
