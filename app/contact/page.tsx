import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import EmergencyFloatingButton from '@/components/common/EmergencyFloatingButton';
import ContactInteractive from './components/ContactInteractive';
import { useLanguage } from '@/context/LanguageContext';
import Footer from '../homepage/components/Footer';
export const metadata: Metadata = {
  title: 'Contact & Localisation - Dr Nadia Khabthani',
  description: 'Contactez la clinique veterinaire Dr Nadia Khabthani. Urgences 24/7, prise de rendez-vous, directions et informations pratiques. Service bilingue français-arabe.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-32 pb-16">
        <div className="container mx-auto px-4">
          <ContactInteractive />
        </div>
      </main>

      <EmergencyFloatingButton />

     
    </div>
  );
}