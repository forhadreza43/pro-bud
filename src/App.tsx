import { Footer } from './sections/Footer';
import { HeroSection } from './sections/HeroSection';
import { Navbar } from './sections/Navbar';
import { ProductDetails } from './sections/ProductDetails';
import { FaqSection } from './sections/FaqSection';
import { FeatureHighlights } from './sections/FeatureHighlights/index';
import { FeatureSection } from './sections/FeatureSection';
import { LifestyleGrid } from './sections/LifestyleGrid';
import { ProductOverview } from './sections/ProductOverview';
import { PromoBanner } from './sections/PromoBanner';
import { ShowcaseSection } from './sections/ShowcaseSection';
import PromoCardCar from './sections/PromoBanner/components/PromoCardCar';
import PromoCard from './sections/PromoBanner/components/PromoCard';

export const App = () => {
   return (
      <body className="bg-gray-50">
         <div className="">
            <Navbar />
            <HeroSection />
            <FeatureHighlights />
            <ShowcaseSection />
            <FeatureSection />
            <PromoBanner />
            <ProductOverview />
            <PromoCardCar />
            <ProductDetails />
            <LifestyleGrid />
            <FaqSection />
            <PromoCard />
            <Footer />
         </div>
      </body>
   );
};
