import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";

interface FooterProps {
  currentLanguage: 'fr' | 'ar';
}

const Footer = ({ currentLanguage }: FooterProps) => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { labelFr: 'Consultation', labelAr: 'استشارة', href: '/services' },
      { labelFr: 'Vaccination', labelAr: 'التطعيم', href: '/services' },
      { labelFr: 'Chirurgie', labelAr: 'الجراحة', href: '/services' },
      { labelFr: 'Urgences 24/7', labelAr: 'طوارئ 24/7', href: '/contact' }
    ],
    company: [
      { labelFr: 'À Propos', labelAr: 'من نحن', href: '/about' },
      { labelFr: 'Témoignages', labelAr: 'الشهادات', href: '/testimonials' },
      { labelFr: 'Ressources', labelAr: 'الموارد', href: '/resources' },
      { labelFr: 'Contact', labelAr: 'اتصل', href: '/contact' }
    ]
  };

  const socialLinks = [
    { icon: 'facebook', href: 'https://facebook.com', label: 'Facebook' },
    { icon: 'instagram', href: 'https://instagram.com', label: 'Instagram' },
    { icon: 'whatsapp', href: 'https://wa.me/21622004462', label: 'WhatsApp' }
  ];

  return (
    <footer className="bg-trust text-trust-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
                    <div className="relative w-[48px] h-[48px] lg:w-[56px] lg:h-[56px] flex items-center justify-center">
  <AppImage
    src="/images/footerlogo.png"
    alt="Logo vétérinaire Dr Nadia Khabthani"
    className="w-full h-full object-contain"
    priority
  />
</div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-lg leading-tight">
                  Manouba Vet
                </span>
                <span className="text-xs opacity-80">
                  {currentLanguage === 'fr' ? 'Clinique Vétérinaire' : 'عيادة بيطرية'}
                </span>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              {currentLanguage === 'fr' ?'Votre partenaire de confiance pour la santé et le bien-être de vos animaux à manouba.' :'شريكك الموثوق لصحة ورفاهية حيواناتك في منوبة.'}
            </p>
            <div className="flex items-center space-x-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Icon key={star} name="StarIcon" size={16} className="text-gold" variant="solid" />
              ))}
              <span className="text-sm font-semibold ml-2">5.0 (76 {currentLanguage === 'fr' ? 'avis' : 'تقييم'})</span>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">
              {currentLanguage === 'fr' ? 'Services' : 'الخدمات'}
            </h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-sm opacity-80 hover:opacity-100 hover:text-primary transition-all inline-flex items-center space-x-2 group"
                  >
                    <Icon name="ChevronRightIcon" size={14} className="group-hover:translate-x-1 transition-transform" />
                    <span>{currentLanguage === 'fr' ? link.labelFr : link.labelAr}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">
              {currentLanguage === 'fr' ? 'Entreprise' : 'الشركة'}
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-sm opacity-80 hover:opacity-100 hover:text-primary transition-all inline-flex items-center space-x-2 group"
                  >
                    <Icon name="ChevronRightIcon" size={14} className="group-hover:translate-x-1 transition-transform" />
                    <span>{currentLanguage === 'fr' ? link.labelFr : link.labelAr}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">
              {currentLanguage === 'fr' ? 'Contact' : 'اتصل'}
            </h3>
            <div className="space-y-4">
              <a
                href="tel:+21622004462"
                className="flex items-start gap-3 text-sm opacity-80 hover:opacity-100 transition-opacity group"
              >
                <Icon name="PhoneIcon" size={18} className="text-primary-foreground mt-0.5 group-hover:scale-110 transition-transform" />
                <span>+216 22004462</span>
              </a>
              <a
                href="mailto:contact@manoubavet.tn"
                className="flex items-start gap-3 text-sm opacity-80 hover:opacity-100 transition-opacity group"
              >
                <Icon name="EnvelopeIcon" size={18} className="text-primary-foreground mt-0.5 group-hover:scale-110 transition-transform" />
                <span>contact@manoubavet.tn</span>
              </a>
              <div className="flex items-start gap-3 text-sm opacity-80">
                <Icon name="MapPinIcon" size={18} className="text-primary-foreground mt-0.5" />
                <span>
                  {currentLanguage === 'fr' ?'Impasse ennozha, Ibn Zaydoun, Manouba 2010' :'شارع النزهة، ابن زيدون، منوبة 2010'}
                </span>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-6">
              <h4 className="font-heading font-semibold text-sm mb-3">
                {currentLanguage === 'fr' ? 'Suivez-nous' : 'تابعنا'}
              </h4>
              <div className="flex items-center gap-3">
                <a
                  href="https://www.facebook.com/manoubavet/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-button bg-white/10 hover:bg-primary transition-all flex items-center justify-center group"
                  aria-label="Facebook"
                >
                 <FaFacebookF
                  size={18}
                  className="group-hover:scale-110 transition-transform"
                />
                </a>
                <a
                  href="https://www.instagram.com/manoubavet/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-button bg-white/10 hover:bg-accent transition-all flex items-center justify-center group"
                  aria-label="Instagram"
                >
                  <FaInstagram  size={18} className="group-hover:scale-110 transition-transform" />
                </a>
                <a
                  href="https://wa.me/21622004462"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-button bg-white/10 hover:bg-whatsapp transition-all flex items-center justify-center group"
                  aria-label="WhatsApp"
                >
                  <FaWhatsapp size={18} className="group-hover:scale-110 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-sm opacity-80 text-center md:text-left">
              &copy; {currentYear} Manouba Vet. {currentLanguage === 'fr' ? 'Tous droits réservés.' : 'جميع الحقوق محفوظة.'}
            </p>
            <div className="flex items-center space-x-6 text-sm">
              <Link href="/privacy" className="opacity-80 hover:opacity-100 transition-opacity">
                {currentLanguage === 'fr' ? 'Confidentialité' : 'الخصوصية'}
              </Link>
              <Link href="/terms" className="opacity-80 hover:opacity-100 transition-opacity">
                {currentLanguage === 'fr' ? 'Conditions' : 'الشروط'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;