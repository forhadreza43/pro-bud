import { FooterBrand } from './components/FooterBrand';

export const Footer = () => {
   return (
      <footer className="static [align-items:normal] bg-transparent box-content caret-black gap-x-[normal] block flex-row h-auto justify-normal outline-0 gap-y-[normal] w-auto p-0 md:relative md:content-center md:items-center md:aspect-auto md:bg-zinc-950 md:box-border md:caret-transparent md:gap-x-12.5 md:flex md:flex-col md:h-min md:justify-center md: md:overscroll-x-auto md:overscroll-y-auto md:gap-y-12.5 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:overflow-hidden md:mask-0 md:bg-top-left md:px-6.25 md:py-37.5 md:scroll-m-0 md:scroll-p-auto">
         <div className="static [align-items:normal] box-content caret-black gap-x-[normal] block flex-row shrink h-auto justify-normal max-w-none min-h-0 min-w-0 outline-0 gap-y-[normal] w-auto z-auto md:relative md:content-start md:items-start md:aspect-auto md:box-border md:caret-transparent md:gap-x-5 md:flex md:flex-col md:shrink-0 md:h-min md:justify-center md:max-w-300 md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:gap-y-5 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:z-2 md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
            <div className="static [align-items:normal] box-content caret-black gap-x-[normal] block flex-row shrink h-auto justify-normal min-h-0 min-w-0 outline-0 gap-y-[normal] w-auto md:relative md:content-center md:items-center md:aspect-auto md:box-border md:caret-transparent md:gap-x-12.5 md:flex md:flex-col md:shrink-0 md:h-min md:justify-center md:min-h-auto md:min-w-auto md: md:overscroll-x-auto md:overscroll-y-auto md:gap-y-12.5 md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-full md:mask-0 md:bg-top-left md:scroll-m-0 md:scroll-p-auto">
               <FooterBrand />
            </div>
         </div>
      </footer>
   );
};
