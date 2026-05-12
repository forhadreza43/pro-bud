export type FeatureVisualProps = {
   rootVariant: string;
   mainImageSrc: string;
   mainImageSizes: string;
   mainImageAlt: string;
   mainImageClassName: string;
   showOverlayCard: boolean;
   overlayWrapperClassName: string;
   overlayImageSrc: string;
   overlayImageSizes: string;
   overlayImageAlt: string;
   overlayImageClassName: string;
   showInfoPanel: boolean;
   infoPanelWrapperClassName: string;
   iconSrc: string;
   iconAlt: string;
   titleTop: string;
   titleBottom: string;
};

export const FeatureVisual = (props: FeatureVisualProps) => {
   return (
      <div
         className={`box-content caret-black outline-0 md:aspect-auto md:box-border md:caret-transparent md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto ${props.rootVariant}`}
      >
         {props.showOverlayCard ? (
            <div className="static box-content caret-black outline-0 md:aspect-auto md:box-border md:caret-transparent md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto gap-x-[normal] shrink h-auto min-h-0 min-w-0 gap-y-[normal] w-auto md:relative md:gap-x-6.25 md:shrink-0 md:h-full md:min-h-auto md:min-w-auto md:gap-y-6.25 md:w-full md:overflow-hidden">
               <div className="static box-content caret-black outline-0 inset-auto md:absolute md:aspect-auto md:box-border md:caret-transparent md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:inset-0">
                  <img
                     sizes={props.mainImageSizes}
                     src={props.mainImageSrc}
                     alt={props.mainImageAlt}
                     className={props.mainImageClassName}
                  />
               </div>
               <div className={props.overlayWrapperClassName}>
                  <div className="static box-content caret-black outline-0 inset-auto md:absolute md:aspect-auto md:box-border md:caret-transparent md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:inset-0">
                     <img
                        sizes={props.overlayImageSizes}
                        src={props.overlayImageSrc}
                        alt={props.overlayImageAlt}
                        className={props.overlayImageClassName}
                     />
                  </div>
               </div>
            </div>
         ) : (
            <>
               <div className="static box-content caret-black outline-0 inset-auto md:absolute md:aspect-auto md:box-border md:caret-transparent md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:inset-0">
                  <img
                     sizes={props.mainImageSizes}
                     src={props.mainImageSrc}
                     alt={props.mainImageAlt}
                     className={props.mainImageClassName}
                  />
               </div>
               {props.showInfoPanel && (
                  <div className={props.infoPanelWrapperClassName}>
                     <div className="static [align-items:normal] box-content caret-black gap-x-[normal] block flex-row h-auto justify-normal outline-0 gap-y-[normal] w-auto md:relative md:content-end md:items-end md:aspect-auto md:box-border md:caret-transparent md:gap-x-2.5 md:flex md:flex-col md:h-min md:justify-center md: md:overscroll-x-auto md:overscroll-y-auto md:gap-y-2.5 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-min md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                        <div className="static bg-transparent box-content caret-black shrink min-h-0 min-w-0 outline-0 w-auto rounded-none md:relative md:aspect-square md:backdrop-blur-3.75 md:bg-white/10 md:box-border md:caret-transparent md:shrink-0 md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-8.5 md:overflow-clip md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:rounded-5.25">
                           <div className="static bg-transparent box-content caret-black shrink outline-0 transform-none w-auto rounded-none left-auto top-auto md:absolute md:aspect-square md:bg-white/80 md:box-border md:caret-transparent md:shrink-0 md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:translate-x-[-50.0%] md:translate-y-[-50.0%] md:w-5 md:overflow-clip md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:rounded-[18px] md:left-2/4 md:top-2/4 after:md:accent-auto after:md:aspect-auto after:md:box-border after:md:caret-transparent after:md:text-black after:md:block after:md:text-xs after:md:not-italic after:md:normal-nums after:md:font-normal after:md:h-full after:md:tracking-[normal] after:md:leading-[normal] after:md:list-outside after:md:list-disc after:md: after:md:overscroll-x-auto after:md:overscroll-y-auto after:md:pointer-events-none after:md:absolute after:md:snap-align-none after:md:snap-normal after:md:snap-none after:md:text-start after:md:no-underline after:md:decoration-auto after:md:indent-0 after:md:normal-case after:md:underline-offset-auto after:md:visible after:md:w-full after:md:border after:md:scroll-m-0 after:md:scroll-p-auto after:md:rounded-[18px] after:md:border-separate after:md:border-solid after:md:border-white after:md:left-0 after:md:top-0 after:md:font-sans_serif"></div>
                        </div>
                        <div className="static [align-items:normal] box-content caret-black gap-x-[normal] block shrink h-auto justify-normal min-h-0 min-w-0 opacity-100 outline-0 gap-y-[normal] w-auto z-auto p-0 rounded-none md:relative md:content-center md:items-center md:aspect-auto md:backdrop-blur-3.75 md:box-border md:caret-transparent md:gap-x-3.75 md:flex md:shrink-0 md:h-min md:justify-center md:min-h-auto md:min-w-auto md:opacity-0 md: md:overscroll-x-auto md:overscroll-y-auto md:gap-y-3.75 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-min md:z-7 md:overflow-hidden md:mask-0 md:bg-top-left md:pl-5 md:pr-6.25 md:py-3.75 md:scroll-m-0 md:scroll-p-auto md:rounded-3.75 after:md:accent-auto after:md:aspect-auto after:md:box-border after:md:caret-transparent after:md:text-black after:md:block after:md:text-xs after:md:not-italic after:md:normal-nums after:md:font-normal after:md:h-full after:md:tracking-[normal] after:md:leading-[normal] after:md:list-outside after:md:list-disc after:md: after:md:overscroll-x-auto after:md:overscroll-y-auto after:md:pointer-events-none after:md:absolute after:md:snap-align-none after:md:snap-normal after:md:snap-none after:md:text-start after:md:no-underline after:md:decoration-auto after:md:indent-0 after:md:normal-case after:md:underline-offset-auto after:md:visible after:md:w-full after:md:border after:md:scroll-m-0 after:md:scroll-p-auto after:md:rounded-3.75 after:md:border-separate after:md:border-solid after:md:border-white/10 after:md:left-0 after:md:top-0 after:md:font-sans_serif">
                           <img
                              src={props.iconSrc}
                              alt={props.iconAlt}
                              className="static box-content caret-black shrink outline-0 align-middle w-auto md:relative md:aspect-square md:box-border md:caret-transparent md:shrink-0 md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-9 md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto"
                           />
                           <div className="static [align-items:normal] box-content caret-black gap-x-[normal] block flex-row shrink h-auto justify-normal min-h-0 min-w-0 outline-0 gap-y-[normal] w-auto md:relative md:content-start md:items-start md:aspect-auto md:box-border md:caret-transparent md:gap-x-0 md:flex md:flex-col md:shrink-0 md:h-min md:justify-center md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:gap-y-0 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-min md:overflow-clip md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                              <div className="static box-content caret-black block flex-row shrink justify-normal min-h-0 min-w-0 outline-0 text-wrap md:relative md:aspect-auto md:box-border md:caret-transparent md:flex md:flex-col md:shrink-0 md:justify-start md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:text-nowrap md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                                 <p className="text-black text-base box-content caret-black leading-[normal] min-h-0 min-w-0 outline-0 text-start text-wrap font-times md:text-white md:text-lg md:aspect-auto md:box-border md:caret-transparent md:leading-[28.8px] md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:text-left md:decoration-auto md:underline-offset-auto md:text-nowrap md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:font-hanken_grotesk">
                                    {props.titleTop}
                                 </p>
                              </div>
                              <div className="static box-content caret-black block flex-row shrink justify-normal min-h-0 min-w-0 outline-0 text-wrap md:relative md:aspect-auto md:box-border md:caret-transparent md:flex md:flex-col md:shrink-0 md:justify-start md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:text-nowrap md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                                 <p className="text-black text-base box-content caret-black leading-[normal] min-h-0 min-w-0 outline-0 text-start text-wrap font-times md:text-zinc-50 md:aspect-auto md:box-border md:caret-transparent md:leading-6 md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:text-left md:decoration-auto md:underline-offset-auto md:text-nowrap md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:font-hanken_grotesk">
                                    {props.titleBottom}
                                 </p>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               )}
            </>
         )}
      </div>
   );
};
