import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import PartnershipPortalInteractive from './components/PartnershipPortalInteractive';

export const metadata: Metadata = {
  title: 'Partnership Portal - Parvam TechSolutions',
  description: 'Access our collaborative partnership portal for project management, document sharing, and real-time collaboration tools designed for seamless team coordination.',
};

export default function PartnershipPortalPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <PartnershipPortalInteractive />
    </main>
  );
}
