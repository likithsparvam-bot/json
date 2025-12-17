import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import ContactInteractive from './components/ContactInteractive';
import Contact3DModel from './components/Contact3DModel';

export const metadata: Metadata = {
  title: 'Contact - Parvam TechSolutions',
  description: 'Connect with our technology experts through multiple channels. Get strategic consultation, technical discussions, and partnership opportunities with real-time availability indicators.',
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <ContactInteractive />
        <Contact3DModel />
      </div>
    </main>
  );
}
