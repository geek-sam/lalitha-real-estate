import Hero from "../components/sections/home/Hero";
import Introduction from "../components/sections/home/Introduction";
import WhatWeDo from "../components/sections/home/WhatWeDo";
import ContactSection from "../components/sections/home/ContactSection";
import FAQ from "../components/sections/common/FAQ";
import FeaturedProperties from "../components/sections/home/FeaturedProperties";

const Homepage: React.FC = () => {
  return (
    <>
      {/* Hero */}
      <Hero />
      <Introduction />
      <FeaturedProperties />
      <WhatWeDo />
      <FAQ />
      <ContactSection />
    </>
  );
};

export default Homepage;
