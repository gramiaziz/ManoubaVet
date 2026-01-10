import type { Metadata } from 'next';
import HomepageInteractive from './components/HomepageInteractive';

export const metadata: Metadata = {
  title: 'Cabinet Vétérinaire - Dr Marwa Ouesleti',
  description: 'Contactez la cabinet veterinaire Dr Marwa Ouesleti. Urgences 24/7, prise de rendez-vous, directions et informations pratiques. Service bilingue français-arabe.',
};

export default function Homepage() {
  return <HomepageInteractive />;
}