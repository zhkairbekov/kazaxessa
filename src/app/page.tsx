import { Suspense } from "react";
import { About } from "@/components/About";
import { CommunityBand } from "@/components/CommunityBand";
import { ContentArchive } from "@/components/ContentArchive";
import { DonateSection } from "@/components/DonateSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { SocialIndex } from "@/components/SocialIndex";
import { TwitchStatusProvider } from "@/components/TwitchStatusProvider";
import { TwitchTheater } from "@/components/TwitchTheater";
import { siteConfig } from "@/config/site";
import { fetchFaceitProfile } from "@/lib/faceit";
import { fetchYouTubeVideos } from "@/lib/youtube";

// В статическом экспорте выполняется один раз во время `next build`
async function StaticAbout() {
  const faceitProfile = await fetchFaceitProfile();
  return <About faceitProfile={faceitProfile} />;
}

// В статическом экспорте выполняется один раз во время `next build`
async function CachedContentArchive() {
  const { items } = await fetchYouTubeVideos();
  return <ContentArchive videos={items} />;
}

export default function HomePage() {
  return (
    <TwitchStatusProvider>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-[3px] focus:bg-[var(--accent-iris)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#130f1a]"
      >
        Перейти к содержанию
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <Suspense fallback={<About />}>
          <StaticAbout />
        </Suspense>
        <TwitchTheater />
        <Suspense
          fallback={<ContentArchive videos={[...siteConfig.videos.items]} />}
        >
          <CachedContentArchive />
        </Suspense>
        <SocialIndex />
        <DonateSection />
        <CommunityBand />
      </main>

      <Footer />
    </TwitchStatusProvider>
  );
}
