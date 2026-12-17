import { PortfolioShell } from '@/components/PortfolioShell';
import { getPortfolioData } from '@/lib/portfolioService';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const bundle = await getPortfolioData();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: bundle.profile.name,
    jobTitle: bundle.profile.headline,
    email: bundle.profile.primaryEmail,
    affiliation: {
      '@type': 'Organization',
      name: 'University of Dhaka (CSEDU)',
    },
    sameAs: [
      bundle.profile.links.googleScholar,
      bundle.profile.links.researchGate,
      bundle.profile.links.linkedin,
      bundle.profile.links.github,
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PortfolioShell bundle={bundle} />
    </>
  );
}
