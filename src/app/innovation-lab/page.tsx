import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import InnovationLabInteractive from './components/InnovationLabInteractive';

export const metadata: Metadata = {
  title: 'Innovation Lab - Parvam TechSolutions',
  description: 'Explore our virtual laboratory showcasing cutting-edge research projects, breakthrough technologies, and R&D initiatives that are shaping the future of technology.',
};

export default function InnovationLabPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <InnovationLabInteractive />
    </main>
  );
}