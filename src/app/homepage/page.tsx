import type { Metadata } from 'next';
import HomepageInteractive from './components/HomepageInteractive';

export const metadata: Metadata = {
  title: 'Homepage - Parvam TechSolutions',
  description: 'Transform your digital future with Parvam TechSolutions. We bridge ancient wisdom with cutting-edge technology through AI, cloud solutions, and strategic consulting for modern enterprises.',
};

export default function Homepage() {
  return (
    <main className="pt-16">
      <HomepageInteractive />
    </main>
  );
}