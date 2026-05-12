import FeatureHighlightCard from './FeatureHighlightCard';

const FeatureHighlightGrid = () => {
   return (
      <div>
         <div
            className="grid 
               grid-cols-1 
               md:grid-cols-2 
               lg:grid-cols-4 
               gap-4 
               max-w-345 
               mx-auto 
               px-10 
               lg:auto-rows-[110px]"
         >
            
            <div className="md:col-span-2 lg:row-span-5">
               <FeatureHighlightCard
                  title="Immersive Sound"
                  subtitle="Hear music the way it was meant to be heard."
                  imageSrc="immersive.png"
               />
            </div>

            
            <div className="md:col-span-2 lg:row-span-2 lg:col-start-3">
               <FeatureHighlightCard
                  imageSrc="open-air.webp"
                  className="pb-7"
               />
            </div>

            
            <div className="md:row-start-3 lg:col-start-3 lg:row-start-3 lg:row-span-3">
               <FeatureHighlightCard
                  title="Powerful"
                  subtitle="Enjoy up to 30 hours of total playtime."
                  imageSrc="air-case.png"
               />
            </div>

            
            <div className="md:row-start-3 lg:col-start-4 lg:row-start-3 lg:row-span-3">
               <FeatureHighlightCard
                  title="Maximum Comfort"
                  subtitle="So light, you'll forget they're there."
                  imageSrc="air-on-fingure.png"
               />
            </div>
         </div>
      </div>
   );
};

export default FeatureHighlightGrid;
