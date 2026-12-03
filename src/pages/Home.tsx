import "./Home.scss";
import { HeroCarousel } from "../components/HeroCarousel";
import { JourneyStages } from "../components/JourneyStages";
import { BenefitsBentoGrid } from "../components/BenefitsBentoGrid";
import { PodcastSection } from "../components/PodcastSection";
import { CommunitySection } from "../components/CommunitySection";
import { usePageTitle } from "../usePageTitle";
import { HOME_VARIANT } from "../config/homeVariant";
import HomeWaitlist from "./HomeWaitlist";

/** The original home page — shown when the home switch is set to "classic". */
function HomeClassic() {
  usePageTitle("Women's Wellness Platform");
  return (
    <div className="home">
      <HeroCarousel />
      <JourneyStages />
      <BenefitsBentoGrid />
      <PodcastSection />
      <CommunitySection />
    </div>
  );
}

/** Home page switch — see src/config/homeVariant.ts. */
export default function Home() {
  return HOME_VARIANT === "waitlist" ? <HomeWaitlist /> : <HomeClassic />;
}
