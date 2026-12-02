import snackConfig from "../../config/snack.config";
import { getVisibleSections } from "../../utils/layout";

import Hero from "./Hero";
import Categories from "./Categories";
import FeaturedProducts from "./FeaturedProducts";
import About from "./About";
import Contact from "./Contact";

const sectionComponents = {
  hero: Hero,
  categories: Categories,
  featuredProducts: FeaturedProducts,
  about: About,
  contact: Contact,
};

function HomepageRenderer() {
  const sections = getVisibleSections(snackConfig.layout);

  return (
    <>
      {sections.map((section) => {
        const SectionComponent = sectionComponents[section];

        if (!SectionComponent) {
          return null;
        }

        return <SectionComponent key={section} />;
      })}
    </>
  );
}

export default HomepageRenderer;