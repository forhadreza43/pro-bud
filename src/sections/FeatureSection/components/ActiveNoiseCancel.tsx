import { BadgeCheck, Settings2, Speaker } from 'lucide-react';

const ActiveNoiseCancel = () => {
   return (
      <section className="relative content-center items-center box-border caret-transparent gap-x-12.5 flex flex-col shrink-0 h-min justify-center min-h-auto min-w-auto  gap-y-12.5 w-full overflow-hidden px-5 py-6.25 md:px-6.25 md:py-12.5">
         <div className="relative content-center items-center box-border caret-transparent gap-x-12.5 flex flex-col shrink-0 h-min justify-center max-w-300 min-h-auto min-w-auto  gap-y-12.5 w-full overflow-clip">
            <div className="relative content-start items-start box-border caret-transparent gap-x-12.5 flex flex-col shrink-0 h-min justify-start min-h-auto min-w-auto  gap-y-12.5 w-full overflow-hidden rounded-6.25">
               <div className="relative content-start items-start box-border caret-transparent gap-x-6.25 flex flex-col shrink-0 h-min justify-center min-h-auto min-w-auto order-1  gap-y-6.25 w-full overflow-hidden md:gap-x-12.5 md:order-0 md:gap-y-12.5">
                  <div className="relative content-center items-center box-border caret-transparent gap-x-6.25 flex flex-col shrink-0 h-min justify-center min-h-auto min-w-auto  gap-y-6.25 w-full md:content-start md:items-start md:gap-x-3.75 md:gap-y-3.75">
                     <div className="box-content caret-black block outline-0 md:aspect-auto md:box-border md:caret-transparent md:contents  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                        <div className="static box-content caret-black shrink min-h-0 min-w-0 outline-0 md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:min-h-auto md:min-w-auto  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                           <div className="static [align-items:normal] bg-transparent shadow-none box-content caret-black gap-x-[normal] block h-auto justify-normal outline-0 gap-y-[normal] w-auto p-0 rounded-none md:relative md:content-center md:items-center md:aspect-auto md:bg-white md:shadow-[rgba(0,0,0,0.18)_0px_0.602187px_0.602187px_-1.25px,rgba(0,0,0,0.16)_0px_2.28853px_2.28853px_-2.5px,rgba(0,0,0,0.06)_0px_10px_10px_-3.75px] md:box-border md:caret-transparent md:gap-x-2.5 md:flex md:h-min md:justify-center  md:overscroll-x-auto md:overscroll-y-auto md:gap-y-2.5 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-min md:overflow-hidden md:mask-[0%] md:bg-top-left md:pl-3.75 md:pr-5 md:py-2 md:scroll-m-0 md:scroll-p-auto md:rounded-[100px] after:md:accent-auto after:md:aspect-auto after:md:box-border after:md:caret-transparent after:md:text-black after:md:block after:md:text-xs after:md:not-italic after:md:normal-nums after:md:font-normal after:md:h-full after:md:tracking-[normal] after:md:leading-[normal] after:md:list-outside after:md:list-disc after: after:md:overscroll-x-auto after:md:overscroll-y-auto after:md:pointer-events-none after:md:absolute after:md:snap-align-none after:md:snap-normal after:md:snap-none after:md:text-start after:md:no-underline after:md:decoration-auto after:md:indent-0 after:md:normal-case after:md:underline-offset-auto after:md:visible after:md:w-full after:md:border after:md:border-zinc-50 after:md:scroll-m-0 after:md:scroll-p-auto after:md:rounded-[100px] after:md:border-separate after:md:border-solid after:md:left-0 after:md:top-0 after:md:font-sans_serif">
                              <div className="static box-content caret-black shrink h-auto min-h-0 min-w-0 outline-0 w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:h-5 md:min-h-auto md:min-w-auto  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-5 md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                                 <div className="box-content caret-black block outline-0 md:aspect-auto md:box-border md:caret-transparent md:contents  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                                    <Speaker />
                                 </div>
                              </div>
                              <div className="static box-content caret-black block flex-row shrink justify-normal min-h-0 min-w-0 outline-0 text-wrap md:relative md:aspect-auto md:box-border md:caret-transparent md:flex md:flex-col md:shrink-0 md:justify-start md:min-h-auto md:min-w-auto  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:text-nowrap md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                                 <p className="text-black text-base box-content caret-black leading-[normal] min-h-0 min-w-0 outline-0 text-start text-wrap font-times md:text-neutral-800 md:aspect-auto md:box-border md:caret-transparent md:leading-6 md:min-h-auto md:min-w-auto  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:text-left md:decoration-auto md:underline-offset-auto md:text-nowrap md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:font-hanken_grotesk">
                                    Silence the noise, feel the music
                                 </p>
                              </div>
                           </div>
                        </div>
                     </div>
                     <div className="relative content-center items-center box-border caret-transparent gap-x-2.5 flex flex-col shrink-0 h-min justify-center min-h-auto min-w-auto  gap-y-2.5 w-full overflow-clip">
                        <div className="box-content caret-black block outline-0 md:aspect-auto md:box-border md:caret-transparent md:contents  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                           <div className="static box-content caret-black block flex-row shrink justify-normal min-h-0 min-w-0 outline-0 w-auto break-normal md:relative md:aspect-auto md:box-border md:caret-transparent md:flex md:flex-col md:shrink-0 md:justify-start md:min-h-auto md:min-w-auto  md:wrap-break-word md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                              <h2 className="text-black text-2xl font-bold box-content caret-black leading-[normal] min-h-0 min-w-0 outline-0 text-start break-normal font-times md:text-neutral-800 md:text-[29px] md:font-medium md:aspect-auto md:box-border md:caret-transparent md:leading-[34.8px] md:min-h-auto md:min-w-auto  md:wrap-break-word md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:text-left md:decoration-auto md:underline-offset-auto md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:font-cabinet_grotesk">
                                 Active Noise Cancellation (ANC)
                              </h2>
                           </div>
                        </div>
                        <div className="box-content caret-black block outline-0 md:aspect-auto md:box-border md:caret-transparent md:contents  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                           <div className="static box-content caret-black block flex-row shrink justify-normal min-h-0 min-w-0 outline-0 w-auto break-normal md:relative md:aspect-auto md:box-border md:caret-transparent md:flex md:flex-col md:shrink-0 md:justify-start md:min-h-auto md:min-w-auto  md:wrap-break-word md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                              <p className="text-black text-base box-content caret-black leading-[normal] min-h-0 min-w-0 outline-0 text-start break-normal font-times md:text-zinc-600 md:text-lg md:aspect-auto md:box-border md:caret-transparent md:leading-[28.8px] md:min-h-auto md:min-w-auto  md:wrap-break-word md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:text-left md:decoration-auto md:underline-offset-auto md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:font-hanken_grotesk">
                                 Turn the world off with Probuds’ smart ANC.
                                 Whether you’re on a crowded train or in a noisy
                                 café, immerse yourself in pure sound without
                                 distraction.
                              </p>
                           </div>
                        </div>
                     </div>
                  </div>
                  <div className="relative content-center items-center box-border caret-transparent gap-x-3.75 flex flex-col shrink-0 h-min justify-start min-h-auto min-w-auto  gap-y-3.75 w-full md:gap-x-6.25 md:flex-row md:gap-y-6.25">
                     <div className="box-content caret-black block outline-0 md:aspect-auto md:box-border md:caret-transparent md:contents  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                        <div className="static box-content caret-black basis-auto grow-0 shrink min-h-0 min-w-0 outline-0 w-auto z-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:basis-0 md:grow md:shrink-0 md:min-h-auto md:min-w-auto  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-px md:z-7 md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                           <div className="static [align-items:normal] bg-transparent box-content caret-black block h-auto justify-normal outline-0 w-auto p-0 rounded-none md:relative md:content-center md:items-center md:aspect-auto md:bg-white md:box-border md:caret-transparent md:flex md:h-min md:justify-between  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:overflow-hidden md:mask-[0%] md:bg-top-left md:pl-5 md:pr-6.25 md:py-5 md:scroll-m-0 md:scroll-p-auto md:rounded-6.25">
                              <BadgeCheck />
                              <div className="static [align-items:normal] box-content caret-black gap-x-[normal] block flex-row shrink h-auto justify-normal min-h-0 min-w-0 outline-0 gap-y-[normal] w-auto md:relative md:content-end md:items-end md:aspect-auto md:box-border md:caret-transparent md:gap-x-5 md:flex md:flex-col md:shrink-0 md:h-min md:justify-center md:min-h-auto md:min-w-auto  md:overscroll-x-auto md:overscroll-y-auto md:gap-y-5 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-min md:overflow-clip md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                                 <div className="static box-content caret-black block flex-row shrink justify-normal min-h-0 min-w-0 outline-0 text-wrap md:relative md:aspect-auto md:box-border md:caret-transparent md:flex md:flex-col md:shrink-0 md:justify-start md:min-h-auto md:min-w-auto  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:text-nowrap md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                                    <p className="text-black text-base font-normal box-content caret-black leading-[normal] min-h-0 min-w-0 outline-0 text-start text-wrap font-times md:text-zinc-600 md:text-lg md:font-semibold md:aspect-auto md:box-border md:caret-transparent md:leading-[28.8px] md:min-h-auto md:min-w-auto  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:text-left md:decoration-auto md:underline-offset-auto md:text-nowrap md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:font-hanken_grotesk">
                                       Smart ANC
                                    </p>
                                 </div>
                                 <div className="static box-content caret-black block flex-row shrink justify-normal min-h-0 min-w-0 outline-0 text-wrap md:relative md:aspect-auto md:box-border md:caret-transparent md:flex md:flex-col md:shrink-0 md:justify-start md:min-h-auto md:min-w-auto  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:text-nowrap md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                                    <p className="text-black text-base box-content caret-black leading-[normal] min-h-0 min-w-0 outline-0 text-start text-wrap font-times md:text-stone-500 md:aspect-auto md:box-border md:caret-transparent md:leading-6 md:min-h-auto md:min-w-auto  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:text-left md:decoration-auto md:underline-offset-auto md:text-nowrap md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:font-hanken_grotesk">
                                       Less Noise
                                    </p>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                     <div className="box-content caret-black block outline-0 md:aspect-auto md:box-border md:caret-transparent md:contents  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                        <div className="static box-content caret-black basis-auto grow-0 shrink min-h-0 min-w-0 outline-0 w-auto z-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:basis-0 md:grow md:shrink-0 md:min-h-auto md:min-w-auto  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-px md:z-7 md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                           <div className="static [align-items:normal] bg-transparent box-content caret-black block h-auto justify-normal outline-0 w-auto p-0 rounded-none md:relative md:content-center md:items-center md:aspect-auto md:bg-white md:box-border md:caret-transparent md:flex md:h-min md:justify-between  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:overflow-hidden md:mask-[0%] md:bg-top-left md:pl-5 md:pr-6.25 md:py-5 md:scroll-m-0 md:scroll-p-auto md:rounded-6.25">
                              <Settings2 />
                              <div className="static [align-items:normal] box-content caret-black gap-x-[normal] block flex-row shrink h-auto justify-normal min-h-0 min-w-0 outline-0 gap-y-[normal] w-auto md:relative md:content-end md:items-end md:aspect-auto md:box-border md:caret-transparent md:gap-x-5 md:flex md:flex-col md:shrink-0 md:h-min md:justify-center md:min-h-auto md:min-w-auto  md:overscroll-x-auto md:overscroll-y-auto md:gap-y-5 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-min md:overflow-clip md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                                 <div className="static box-content caret-black block flex-row shrink justify-normal min-h-0 min-w-0 outline-0 text-wrap md:relative md:aspect-auto md:box-border md:caret-transparent md:flex md:flex-col md:shrink-0 md:justify-start md:min-h-auto md:min-w-auto  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:text-nowrap md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                                    <p className="text-black text-base font-normal box-content caret-black leading-[normal] min-h-0 min-w-0 outline-0 text-start text-wrap font-times md:text-zinc-600 md:text-lg md:font-semibold md:aspect-auto md:box-border md:caret-transparent md:leading-[28.8px] md:min-h-auto md:min-w-auto  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:text-left md:decoration-auto md:underline-offset-auto md:text-nowrap md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:font-hanken_grotesk">
                                       40 dB
                                    </p>
                                 </div>
                                 <div className="static box-content caret-black block flex-row shrink justify-normal min-h-0 min-w-0 outline-0 text-wrap md:relative md:aspect-auto md:box-border md:caret-transparent md:flex md:flex-col md:shrink-0 md:justify-start md:min-h-auto md:min-w-auto  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:text-nowrap md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                                    <p className="text-black text-base box-content caret-black leading-[normal] min-h-0 min-w-0 outline-0 text-start text-wrap font-times md:text-stone-500 md:aspect-auto md:box-border md:caret-transparent md:leading-6 md:min-h-auto md:min-w-auto  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:text-left md:decoration-auto md:underline-offset-auto md:text-nowrap md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:font-hanken_grotesk">
                                       Reduction
                                    </p>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
               <div className="relative content-start items-start aspect-[0.958_/_1] box-border caret-transparent gap-x-6.25 flex shrink-0 justify-center min-h-auto min-w-auto  gap-y-6.25 w-full overflow-hidden rounded-6.25">
                  <div className="box-content caret-black block outline-0 md:aspect-auto md:box-border md:caret-transparent md:contents  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                     <div className="static box-content caret-black gap-x-[normal] shrink h-auto min-h-0 min-w-0 outline-0 gap-y-[normal] w-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:gap-x-6.25 md:shrink-0 md:h-full md:min-h-auto md:min-w-auto  md:overscroll-x-auto md:overscroll-y-auto md:gap-y-6.25 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:overflow-hidden md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
                        <div className="static box-content caret-black outline-0 inset-auto md:absolute md:aspect-auto md:box-border md:caret-transparent  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:inset-0">
                           <img
                              sizes="min(100vw - 50px, 1200px)"
                              src="https://c.animaapp.com/mp1hg228Bt7PEI/assets/42.png"
                              alt=""
                              className="box-content caret-black h-auto object-fill outline-0 align-middle w-auto md:aspect-[auto_1024_/_1536] md:box-border md:caret-transparent md:h-full md:object-cover  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto"
                           />
                        </div>
                        <div className="static box-content caret-black shrink h-auto opacity-100 outline-0 transform-none w-auto left-auto top-auto md:absolute md:aspect-auto md:box-border md:caret-transparent md:shrink-0 md:h-[342px] md:opacity-[0.62]  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[296px] md:overflow-clip md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:scale-90 md:left-[277px] md:top-[185px]">
                           <div className="static box-content caret-black outline-0 inset-auto md:absolute md:aspect-auto md:box-border md:caret-transparent  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto md:inset-0">
                              <img
                                 sizes="296px"
                                 src="https://c.animaapp.com/mp1hg228Bt7PEI/assets/9.avif"
                                 alt=""
                                 className="box-content caret-black h-auto object-fill outline-0 align-middle w-auto md:aspect-[auto_488_/_676] md:box-border md:caret-transparent md:h-full md:object-contain  md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:mask-[0%] md:bg-top-left md:scroll-m-0 md:scroll-p-auto"
                              />
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
};

export default ActiveNoiseCancel;
