import { useState } from 'react';
import { EnrollmentModal } from '../components/modals/EnrollmentModal';
import { VideoModal } from '../components/modals/VideoModal';
import { CareerSection } from '../components/sections/CareerSection';
import { CurriculumSection } from '../components/sections/CurriculumSection';
import { FaqSection } from '../components/sections/FaqSection';
import { FinalCtaSection } from '../components/sections/FinalCtaSection';
import { Footer } from '../components/sections/Footer';
import { HeroSection } from '../components/sections/HeroSection';
import { InstructorSection } from '../components/sections/InstructorSection';
import { Navbar } from '../components/sections/Navbar';
import { PricingSection } from '../components/sections/PricingSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { WhatYouWillLearnSection } from '../components/sections/WhatYouWillLearnSection';
import { WhyChooseSection } from '../components/sections/WhyChooseSection';
import { useSiteData } from '../context/SiteDataContext';

export function LandingPage() {
  const { data } = useSiteData();
  const [enrollOpen, setEnrollOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<string>('Free 90-Min Live Masterclass');
  const [videoState, setVideoState] = useState<{
    open: boolean;
    title: string;
    url?: string;
    poster?: string;
    subtitle?: string;
  }>({ open: false, title: '' });

  const openEnroll = (tier?: string) => {
    setSelectedTier(tier || 'Free 90-Min Live Masterclass');
    setEnrollOpen(true);
  };

  const openHeroVideo = () => {
    const { hero } = data.settings;
    setVideoState({
      open: true,
      title: hero.heroVideoTitle,
      url: hero.heroVideoUrl,
      poster: hero.heroVideoThumbnail,
      subtitle: `${hero.courseTitle} · ${hero.heroVideoDuration}`,
    });
  };

  const openPreviewVideo = (title: string, url?: string, subtitle?: string) => {
    setVideoState({
      open: true,
      title,
      url,
      poster: data.settings.hero.heroVideoThumbnail,
      subtitle,
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar onEnroll={() => openEnroll('Free 90-Min Live Masterclass')} />

      <main>
        <HeroSection onEnroll={() => openEnroll('Free 90-Min Live Masterclass')} onPlayVideo={openHeroVideo} />
        <InstructorSection />
        <WhatYouWillLearnSection />
        <CurriculumSection onPreviewVideo={openPreviewVideo} />
        <ProjectsSection />
        <WhyChooseSection />
        <TestimonialsSection onPlayVideo={openPreviewVideo} />
        <CareerSection />
        <PricingSection onEnroll={(tier) => openEnroll(tier)} />
        <FaqSection />
        <FinalCtaSection onEnroll={() => openEnroll('Free 90-Min Live Masterclass')} />
      </main>

      <Footer />

      <EnrollmentModal open={enrollOpen} onClose={() => setEnrollOpen(false)} selectedTier={selectedTier} />
      <VideoModal
        open={videoState.open}
        onClose={() => setVideoState((s) => ({ ...s, open: false }))}
        title={videoState.title}
        url={videoState.url}
        poster={videoState.poster}
        subtitle={videoState.subtitle}
        onEnroll={() => openEnroll('Free 90-Min Live Masterclass')}
      />
    </div>
  );
}
