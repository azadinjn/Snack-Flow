import snackConfig from "../../config/snack.config";

import { getHeroVariant } from "../../utils/layout";

import SplitHero from "./hero/SplitHero";
import CenteredHero from "./hero/CenteredHero";
import FullImageHero from "./hero/FullImageHero";

function Hero() {
  const variant = getHeroVariant(snackConfig.layout);

  switch (variant) {
    case "split":
      return <SplitHero />;

    case "centered":
      return <CenteredHero />;

    case "full-image":
      return <FullImageHero />;

    default:
      return <SplitHero />;
  }
}

export default Hero;