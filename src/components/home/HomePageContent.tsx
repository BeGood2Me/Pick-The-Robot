import dynamic from 'next/dynamic';
import { HomeBenefits } from '@/components/home/HomeBenefits';
import { HomeFinalCta } from '@/components/home/HomeFinalCta';
import { HomeHero } from '@/components/home/HomeHero';
import { HomeHowItWorks } from '@/components/home/HomeHowItWorks';
import { FaqBlock } from '@/components/content/FaqBlock';
import { HomeSeoGuides } from '@/components/content/HomeSeoGuides';
import { HomeExploreStrip } from '@/components/content/HomeExploreStrip';
import { HomeTracks } from '@/components/home-vacuums/HomeTracks';
import { StickyMatcherCta } from '@/components/layout/StickyMatcherCta';
import { HOME_FAQS } from '@/lib/content/faqs';
import { HOME_TAGLINE_LINES } from '@/lib/content/home-landing';

const HomeTaglineReveal = dynamic(
  () => import('@/components/home/HomeTaglineReveal').then((m) => ({ default: m.HomeTaglineReveal })),
  {
    loading: () => (
      <section
        className="mb-12 flex flex-col justify-center gap-3 py-12 sm:mb-16 sm:gap-4 sm:py-16"
        aria-label="PickTheRobot tagline"
      >
        {HOME_TAGLINE_LINES.map((line) => (
          <p key={line} className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            {line}
          </p>
        ))}
      </section>
    ),
  },
);

export function HomePageContent() {
  return (
    <div className="no-print">
      <HomeHero />
      <HomeTracks />
      <StickyMatcherCta href="#tracks" />
      <HomeBenefits />
      <HomeHowItWorks />
      <HomeTaglineReveal />
      <HomeExploreStrip />
      <HomeSeoGuides />
      <FaqBlock items={HOME_FAQS} title="Common questions" defaultOpen={null} />
      <HomeFinalCta />
    </div>
  );
}