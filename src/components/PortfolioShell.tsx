'use client';

import React, { useEffect, useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { ResearchPillars } from '@/components/ResearchPillars';
import { PublicationList } from '@/components/PublicationList';
import { Timeline } from '@/components/Timeline';
import { TeachingSection } from '@/components/TeachingSection';
import { AwardsAndService } from '@/components/AwardsAndService';
import { TechnicalArtifacts } from '@/components/TechnicalArtifacts';
import { ContactSection } from '@/components/ContactSection';
import { BibtexModal } from '@/components/BibtexModal';
import { CvPrintModal } from '@/components/CvPrintModal';
import { Footer } from '@/components/Footer';
import type { PortfolioBundle, Publication } from '@/types/portfolio';

const SECTION_IDS = [
  'about',
  'research',
  'publications',
  'experience',
  'teaching',
  'awards',
  'artifacts',
  'contact',
];

interface PortfolioShellProps {
  bundle: PortfolioBundle;
}

export const PortfolioShell: React.FC<PortfolioShellProps> = ({ bundle }) => {
  const [activeSection, setActiveSection] = useState<string>('about');
  const [selectedInterest, setSelectedInterest] = useState<string | null>(null);
  const [activeBibtexPub, setActiveBibtexPub] = useState<Publication | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState<boolean>(false);

  useEffect(() => {
    let ticking = false;

    const updateActiveSection = () => {
      ticking = false;
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (docHeight - scrollBottom <= 48) {
        setActiveSection('contact');
        return;
      }

      let current = SECTION_IDS[0];
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 130) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-alabaster text-ink">
      <div className={cvModalOpen ? 'no-print' : ''}>
        <Navbar
          activeSection={activeSection}
          onOpenCv={() => setCvModalOpen(true)}
          name={bundle.profile.name}
        />

        <main>
          <Hero profile={bundle.profile} onOpenCv={() => setCvModalOpen(true)} />

          <ResearchPillars
            interests={bundle.researchInterests}
            selectedInterest={selectedInterest}
            onSelectInterest={setSelectedInterest}
          />

          <PublicationList
            publications={bundle.publications}
            interests={bundle.researchInterests}
            selectedInterest={selectedInterest}
            onClearInterest={() => setSelectedInterest(null)}
            onOpenBibtex={(pub) => setActiveBibtexPub(pub)}
          />

          <Timeline
            timelineItems={bundle.timelineItems}
            earlyEducation={bundle.profile.earlyEducation}
          />

          <TeachingSection
            courses={bundle.profile.teachingCourses}
            careerObjective={bundle.profile.careerObjective}
          />

          <AwardsAndService
            honors={bundle.honorsAwards}
            services={bundle.leadershipService}
          />

          <TechnicalArtifacts
            artifacts={bundle.technicalArtifacts}
            githubUrl={bundle.profile.links.github}
          />

          <ContactSection
            primaryEmail={bundle.profile.primaryEmail}
            location={bundle.profile.location}
          />
        </main>

        <Footer profile={bundle.profile} onOpenCv={() => setCvModalOpen(true)} />
      </div>

      <BibtexModal
        publication={activeBibtexPub}
        onClose={() => setActiveBibtexPub(null)}
      />

      <CvPrintModal
        isOpen={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
        bundle={bundle}
      />
    </div>
  );
};
