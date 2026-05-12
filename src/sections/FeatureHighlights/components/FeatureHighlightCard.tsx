const FeatureHighlightCard = ({
   title,
   subtitle,
   imageSrc,
   className,
}: {
   title?: string;
   subtitle?: string;
   imageSrc: string;
   className?: string;
}) => {
   return (
      <div
         className={`bg-white px-7 pt-7 rounded-3xl h-full flex flex-col gap-5 overflow-hidden ${className || ''}`}
      >
         {title || subtitle ? (
            <div>
               {title && (
                  <h3 className="text-xl font-semibold text-gray-700">
                     {title}
                  </h3>
               )}

               {subtitle && <p className="text-lg text-gray-500">{subtitle}</p>}
            </div>
         ) : null}

         {imageSrc && (
            <div className="flex-1 min-h-0 flex items-end justify-center">
               <img
                  src={imageSrc}
                  alt=""
                  className="max-h-full w-auto object-contain"
               />
            </div>
         )}
      </div>
   );
};

export default FeatureHighlightCard;
