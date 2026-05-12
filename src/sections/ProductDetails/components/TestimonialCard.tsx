export type TestimonialCardProps = {
   ariaLabel: string;
   imageSrc: string;
   imageClassName: string;
   ratingText: string;
   name: string;
   testimonial: string;
};

export const TestimonialCard = (props: TestimonialCardProps) => {
   return (
      <li
         aria-label={props.ariaLabel}
         className="box-content caret-black shrink min-h-0 min-w-0 outline-0 md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:snap-center md:snap-always md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto"
      >
         <div className="static box-content caret-black outline-0 md:relative md:aspect-auto md:box-border md:caret-transparent md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
            <div className="static [align-items:normal] bg-transparent box-content caret-black gap-x-[normal] block flex-row h-auto justify-normal outline-0 gap-y-[normal] w-auto rounded-none md:relative md:content-start md:items-start md:aspect-auto md:bg-white md:box-border md:caret-transparent md:gap-x-20 md:flex md:flex-col md:h-min md:justify-center md: md:overscroll-x-auto md:overscroll-y-auto md:gap-y-20 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-min md:overflow-hidden md:mask-0 md:bg-top-left md:p-8 md:scroll-m-0 md:scroll-p-auto md:rounded-6.25">
               <div className="static [align-items:normal] box-content caret-black gap-x-[normal] block flex-row shrink h-auto justify-normal min-h-0 min-w-0 outline-0 gap-y-[normal] w-auto md:relative md:content-start md:items-start md:aspect-auto md:box-border md:caret-transparent md:gap-x-3.75 md:flex md:flex-col md:shrink-0 md:h-min md:justify-center md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:gap-y-3.75 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-72.25 md:overflow-hidden md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                  <div className="static [align-items:normal] box-content caret-black block shrink h-auto justify-normal min-h-0 min-w-0 outline-0 w-auto md:relative md:content-center md:items-center md:aspect-auto md:box-border md:caret-transparent md:flex md:shrink-0 md:h-min md:justify-between md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                     <div className="static box-content caret-black shrink min-h-0 min-w-0 outline-0 w-auto rounded-none md:relative md:aspect-square md:box-border md:caret-transparent md:shrink-0 md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-11.5 md:overflow-clip md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:rounded-5.5">
                        <div className="static box-content caret-black outline-0 rounded-none inset-auto md:absolute md:aspect-auto md:box-border md:caret-transparent md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:rounded-5.5 md:inset-0">
                           <img
                              sizes="46px"
                              src={props.imageSrc}
                              alt=""
                              className={`box-content caret-black h-auto object-fill outline-0 align-middle w-auto rounded-none md:box-border md:caret-transparent md:h-full md:object-cover md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:rounded-5.5 ${props.imageClassName}`}
                           />
                        </div>
                     </div>
                     <div className="static [align-items:normal] box-content caret-black gap-x-[normal] block basis-auto flex-row grow-0 shrink h-auto justify-normal min-h-0 min-w-0 outline-0 gap-y-[normal] w-auto md:relative md:content-end md:items-end md:aspect-auto md:box-border md:caret-transparent md:gap-x-1.25 md:flex md:basis-0 md:flex-col md:grow md:shrink-0 md:h-min md:justify-start md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:gap-y-1.25 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-px md:overflow-clip md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                        <figure className="static [align-items:normal] box-content caret-black gap-x-[normal] block shrink h-auto justify-normal min-h-0 min-w-0 outline-0 gap-y-[normal] w-auto md:relative md:content-center md:items-center md:aspect-auto md:box-border md:caret-transparent md:gap-x-1.75 md:flex md:shrink-0 md:h-min md:justify-center md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:gap-y-1.75 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-min md:overflow-clip md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                           <div className="static box-content caret-black shrink h-auto min-h-0 min-w-0 outline-0 w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:h-4 md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-4 md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                              <div className="box-content caret-black block outline-0 md:aspect-auto md:box-border md:caret-transparent md:contents md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                                 <img
                                    src="https://c.animaapp.com/mp1hg228Bt7PEI/assets/icon-25.svg"
                                    alt="Icon"
                                    className="text-black box-content caret-black block shrink h-auto outline-0 align-middle w-auto md:text-orange-600 md:aspect-auto md:box-border md:caret-transparent md:inline-block md:shrink-0 md:h-full md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto"
                                 />
                              </div>
                           </div>
                           <div className="static box-content caret-black shrink h-auto min-h-0 min-w-0 outline-0 w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:h-4 md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-4 md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                              <div className="box-content caret-black block outline-0 md:aspect-auto md:box-border md:caret-transparent md:contents md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                                 <img
                                    src="https://c.animaapp.com/mp1hg228Bt7PEI/assets/icon-25.svg"
                                    alt="Icon"
                                    className="text-black box-content caret-black block shrink h-auto outline-0 align-middle w-auto md:text-orange-600 md:aspect-auto md:box-border md:caret-transparent md:inline-block md:shrink-0 md:h-full md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto"
                                 />
                              </div>
                           </div>
                           <div className="static box-content caret-black shrink h-auto min-h-0 min-w-0 outline-0 w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:h-4 md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-4 md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                              <div className="box-content caret-black block outline-0 md:aspect-auto md:box-border md:caret-transparent md:contents md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                                 <img
                                    src="https://c.animaapp.com/mp1hg228Bt7PEI/assets/icon-25.svg"
                                    alt="Icon"
                                    className="text-black box-content caret-black block shrink h-auto outline-0 align-middle w-auto md:text-orange-600 md:aspect-auto md:box-border md:caret-transparent md:inline-block md:shrink-0 md:h-full md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto"
                                 />
                              </div>
                           </div>
                           <div className="static box-content caret-black shrink h-auto min-h-0 min-w-0 outline-0 w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:h-4 md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-4 md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                              <div className="box-content caret-black block outline-0 md:aspect-auto md:box-border md:caret-transparent md:contents md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                                 <img
                                    src="https://c.animaapp.com/mp1hg228Bt7PEI/assets/icon-25.svg"
                                    alt="Icon"
                                    className="text-black box-content caret-black block shrink h-auto outline-0 align-middle w-auto md:text-orange-600 md:aspect-auto md:box-border md:caret-transparent md:inline-block md:shrink-0 md:h-full md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto"
                                 />
                              </div>
                           </div>
                           <div className="static box-content caret-black shrink h-auto min-h-0 min-w-0 outline-0 w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:h-4 md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-4 md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                              <div className="box-content caret-black block outline-0 md:aspect-auto md:box-border md:caret-transparent md:contents md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                                 <img
                                    src="https://c.animaapp.com/mp1hg228Bt7PEI/assets/icon-25.svg"
                                    alt="Icon"
                                    className="text-black box-content caret-black block shrink h-auto outline-0 align-middle w-auto md:text-orange-600 md:aspect-auto md:box-border md:caret-transparent md:inline-block md:shrink-0 md:h-full md: md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto"
                                 />
                              </div>
                           </div>
                        </figure>
                        <div className="static [align-items:normal] box-content caret-black gap-x-[normal] block shrink h-auto justify-normal min-h-0 min-w-0 outline-0 gap-y-[normal] w-auto pt-0 md:relative md:content-center md:items-center md:aspect-auto md:box-border md:caret-transparent md:gap-x-2.5 md:flex md:shrink-0 md:h-min md:justify-center md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:gap-y-2.5 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:overflow-clip md:mask-0 md:bg-top-left md:pt-0.75 md:scroll-m-0 md:scroll-p-auto">
                           <div className="static box-content caret-black block basis-auto flex-row grow-0 shrink justify-normal min-h-0 min-w-0 outline-0 w-auto break-normal md:relative md:aspect-auto md:box-border md:caret-transparent md:flex md:basis-0 md:flex-col md:grow md:shrink-0 md:justify-start md:min-h-auto md:min-w-auto md: md:wrap-break-word md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-px md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                              <p className="text-black text-base box-content caret-black leading-[normal] min-h-0 min-w-0 outline-0 text-start break-normal font-times md:text-neutral-800 md:aspect-auto md:box-border md:caret-transparent md:leading-6 md:min-h-auto md:min-w-auto md: md:wrap-break-word md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:text-right md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:font-hanken_grotesk">
                                 {props.ratingText}
                              </p>
                           </div>
                        </div>
                     </div>
                  </div>
                  <div className="static [align-items:normal] box-content caret-black gap-x-[normal] block flex-row shrink h-auto justify-normal min-h-0 min-w-0 outline-0 gap-y-[normal] w-auto md:relative md:content-center md:items-center md:aspect-auto md:box-border md:caret-transparent md:gap-x-1.25 md:flex md:flex-col md:shrink-0 md:h-min md:justify-center md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:gap-y-1.25 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:overflow-clip md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                     <div className="static box-content caret-black block flex-row shrink justify-normal min-h-0 min-w-0 outline-0 w-auto break-normal md:relative md:aspect-auto md:box-border md:caret-transparent md:flex md:flex-col md:shrink-0 md:justify-start md:min-h-auto md:min-w-auto md: md:wrap-break-word md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                        <p className="text-black text-base box-content caret-black leading-[normal] min-h-0 min-w-0 outline-0 break-normal font-times md:text-neutral-800 md:text-xl md:aspect-auto md:box-border md:caret-transparent md:leading-7 md:min-h-auto md:min-w-auto md: md:wrap-break-word md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:font-cabinet_grotesk">
                           <strong className="font-bold box-content caret-black outline-0 break-normal md:aspect-auto md:box-border md:caret-transparent md: md:wrap-break-word md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                              {props.name}
                           </strong>
                        </p>
                     </div>
                     <div className="static box-content caret-black block flex-row shrink justify-normal min-h-0 min-w-0 outline-0 w-auto break-normal md:relative md:aspect-auto md:box-border md:caret-transparent md:flex md:flex-col md:shrink-0 md:justify-start md:min-h-auto md:min-w-auto md: md:wrap-break-word md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                        <p className="text-black text-base box-content caret-black leading-[normal] min-h-0 min-w-0 outline-0 text-start break-normal font-times md:text-zinc-600 md:aspect-auto md:box-border md:caret-transparent md:leading-6 md:min-h-auto md:min-w-auto md: md:wrap-break-word md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:text-left md:decoration-auto md:underline-offset-auto md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:font-hanken_grotesk">
                           {props.testimonial}
                        </p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </li>
   );
};
