import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import SolutionsInteractive from './components/SolutionsInteractive';

export const metadata: Metadata = {
  title: 'Solutions - Parvam TechSolutions',
  description: 'Explore our comprehensive technology solutions including cloud infrastructure, AI analytics, cybersecurity, and digital transformation services tailored for modern enterprises.',
};

export default function SolutionsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <SolutionsInteractive />
    </main>
  );
}
