import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import CaseStudyHero from './components/CaseStudyHero';
import CaseStudiesInteractive from './components/CaseStudiesInteractive';
import ClientLogos from './components/ClientLogos';

export const metadata: Metadata = {
  title: 'Case Studies - Parvam TechSolutions',
  description: 'Explore our client success stories with immersive case study presentations, interactive ROI data, and measurable transformation outcomes across diverse industries.',
};

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <CaseStudyHero className="pt-16" />
      
      {/* Interactive Case Studies */}
      <CaseStudiesInteractive />
      
      {/* Client Logos & Trust Signals */}
      <ClientLogos className="bg-muted/20" />
    </main>
  );
}