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
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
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
