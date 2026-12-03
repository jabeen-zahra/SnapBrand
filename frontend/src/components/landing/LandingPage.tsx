import React, { useEffect } from "react";
import { Hero } from "./Hero";
import {
  Features,
  PlatformMarquee,
  StudioShowcase,
  TemplateRing,
} from "./Sections";
import {
  Faq,
  FinalCta,
  Gallery,
  PhotoWall,
  Pricing,
  Stats,
  Steps,
} from "./Sections2";
import { Footer } from "./Footer";
import { useSmoothScroll } from "../../lib/scroll";

interface LandingPageProps {
  onLaunchStudio: (templateId?: string) => void;
  onOpenAuth: (mode?: "signin" | "signup") => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onLaunchStudio,
  onOpenAuth,
}) => {
  useSmoothScroll(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative overflow-x-clip bg-[#F7F6F2] text-gray-950 dark:bg-[#07080D] dark:text-white">
      <Hero onLaunchStudio={onLaunchStudio} onOpenAuth={onOpenAuth} />
      <PlatformMarquee />
      <TemplateRing onOpen={(id) => onLaunchStudio(id)} />
      <Features />
      <StudioShowcase onOpen={(id) => onLaunchStudio(id)} />
      <Gallery onOpen={(id) => onLaunchStudio(id)} />
      <Steps />
      <PhotoWall />
      <Stats />
      <Pricing onOpenAuth={onOpenAuth} />
      <Faq />
      <FinalCta
        onLaunchStudio={() => onLaunchStudio()}
        onOpenAuth={onOpenAuth}
      />
      <Footer onLaunchStudio={() => onLaunchStudio()} onOpenAuth={onOpenAuth} />
    </div>
  );
};

export default LandingPage;
