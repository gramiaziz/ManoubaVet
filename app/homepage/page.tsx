import type { Metadata } from 'next';
import HomepageInteractive from './components/HomepageInteractive';

export const metadata: Metadata = {
  title: 'clinique Vétérinaire - Dr Nadia Khabthani',
  description: 'Contactez la clinique veterinaire Dr Nadia Khabthani. Urgences 24/7, prise de rendez-vous, directions et informations pratiques. Service bilingue français-arabe.',
};

export default function Homepage() {
  return <HomepageInteractive />;
}