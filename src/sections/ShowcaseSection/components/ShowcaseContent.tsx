import { useState } from 'react';

type Slide = {
   image: string;
   title: string;
   description: string;
};

const slide: Record<number, Slide> = {
   1: {
      image: 'slider-1.png',
      title: 'Move without limits with Airbuds',
      description:
         'Probuds stay secure and deliver uninterrupted sound no matter where life takes you.',
   },
   2: {
      image: 'slider-2.png',
      title: 'Experience crystal clear sound',
      description:
         'Our advanced audio technology delivers stunning clarity and depth.',
   },
   3: {
      image: 'slider-3.png',
      title: 'Stay connected anywhere',
      description: 'Seamlessly switch between devices and never miss a beat.',
   },
};

export const ShowcaseContent = () => {
   const [currentSlide, setCurrentSlide] = useState(1);
   return (
      <div className="relative w-full z-1 overflow-hidden rounded-3xl">
         <div className="w-full min-w-full max-w-full h-140 md:h-150 lg:h-150  overflow-hidden">
            <img
               key={currentSlide}
               src={slide[currentSlide].image}
               alt={slide[currentSlide].title}
               className="block w-full min-w-full max-w-full h-full min-h-full object-cover transition-opacity duration-300"
            />
         </div>

         <div className="absolute top-0 flex flex-col gap-1 p-10 md:flex-row items-center md:items-start justify-between w-full">
            <div className="flex items-center justify-center text-center md:text-left lg:max-w-sm md:max-w-xs z-10">
               <h2 className="text-xl font-semibold md:font-normal lg:text-4xl md:text-3xl text-white rounded drop-shadow-md">
                  {slide[currentSlide].title}
               </h2>
            </div>
            <div className=" flex items-center justify-center text-center lg:max-w-md md:max-w-xs md:text-right z-10">
               <h2 className="text-xl md:text-xl text-white rounded drop-shadow-md">
                  {slide[currentSlide].description}
               </h2>
            </div>
         </div>

         {/* 5. Controls */}
         <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex items-center justify-center gap-3 w-full max-w-md z-10">
            <button
               className={`w-12 h-12 rounded-full border-2 border-white flex items-center justify-center overflow-hidden transition-all ${currentSlide === 1 ? 'opacity-100' : 'opacity-50'}`}
               onClick={() => setCurrentSlide(1)}
            >
               <img
                  src="slider-1.png"
                  alt=""
                  className="w-full h-full object-cover"
               />
            </button>
            <button
               className={`w-12 h-12 rounded-full border-2 border-white flex items-center justify-center overflow-hidden transition-all ${currentSlide === 2 ? 'opacity-100' : 'opacity-50'}`}
               onClick={() => setCurrentSlide(2)}
            >
               <img
                  src="slider-2.png"
                  alt=""
                  className="w-full h-full object-cover"
               />
            </button>
            <button
               className={`w-12 h-12 rounded-full border-2 border-white flex items-center justify-center overflow-hidden transition-all ${currentSlide === 3 ? 'opacity-100' : 'opacity-50'}`}
               onClick={() => setCurrentSlide(3)}
            >
               <img
                  src="slider-3.png"
                  alt=""
                  className="w-full h-full object-cover"
               />
            </button>
         </div>
      </div>
   );
};
