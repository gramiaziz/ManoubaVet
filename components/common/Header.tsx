'use client';

import { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';
import { useLanguage } from '@/context/LanguageContext';

interface HeaderProps {
  className?: string;
}

const Header = ({ className = '' }: HeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  /*const [currentLanguage, setCurrentLanguage] = useState<'fr' | 'ar'>('fr');*/

  const navigationItems = [
   /* { label: 'Accueil', labelAr: 'الرئيسية', href: '/homepage' },
    { label: 'Services', labelAr: 'الخدمات', href: '/services' },*/
    /*{ label: 'À Propos', labelAr: 'من نحن', href: '/about' },*/
    /*{ label: 'Témoignages', labelAr: 'الشهادات', href: '/testimonials' },*/
    /* { label: 'Ressources', labelAr: 'الموارد', href: '/resources' },*/
  ];

  {/*const toggleLanguage = () => {
    setCurrentLanguage(prev => prev === 'fr' ? 'ar' : 'fr');
  };*/}

  const { currentLanguage, toggleLang } = useLanguage();
  

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(prev => !prev);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 bg-card shadow-md ${className}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo Section */}
          <Link href="/homepage" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
            <div className="relative w-12 h-12">
              <AppImage
                src="/images/logo.png"
                alt="logovet"
                className="w-full h-[50px] lg:h-[60px] object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-lg text-primary leading-tight">
                Dr.Maroua Oueslati
              </span>
              <span className="text-xs text-muted-foreground font-medium">
                Cabinet Vétérinaire
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
         {/* <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-2 text-sm font-heading font-medium text-foreground hover:text-primary transition-colors rounded-button hover:bg-muted"
              >
                {currentLanguage === 'fr' ? item.label : item.labelAr}
              </Link>
            ))}
          </nav>*/}

          {/* Right Section - Desktop */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Language Toggle */}
            <button
              onClick={toggleLang}
              className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors rounded-button hover:bg-muted"
              aria-label="Toggle language"
            >
              <Icon name="LanguageIcon" size={20} />
              <span>{currentLanguage === 'fr' ? 'FR' : 'AR'}</span>
            </button>

            {/* Emergency Contact Button */}
            <Link
              href="/contact"
              className="flex items-center space-x-2 px-6 py-3 bg-error text-error-foreground font-heading font-semibold rounded-button hover:bg-error/90 transition-all shadow-emergency animate-pulse-emergency"
            >
              <Icon name="PhoneIcon" size={20} />
              <span className="text-sm">
                {currentLanguage === 'fr' ? 'Urgence 24/7' : 'طوارئ 24/7'}
              </span>
            </Link>

            {/* Primary CTA */}
            <Link
              href="/contact"
              className="px-6 py-3 gradient-primary text-white font-heading font-semibold rounded-button hover:gradient-primary-hover transition-all shadow-interactive"
            >
              <span className="text-sm">
                {currentLanguage === 'fr' ? 'Prendre Rendez-vous' : 'حجز موعد'}
              </span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-2 text-foreground hover:text-primary transition-colors"
            aria-label="Toggle mobile menu"
          >
            <Icon name={isMobileMenuOpen ? 'XMarkIcon' : 'Bars3Icon'} size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-card border-t border-border">
          <nav className="container mx-auto px-4 py-4 space-y-2">
            {/*{navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-4 py-3 text-sm font-heading font-medium text-foreground hover:text-primary hover:bg-muted rounded-button transition-colors"
              >
                {currentLanguage === 'fr' ? item.label : item.labelAr}
              </Link>
            ))}*/}

            {/* Mobile Language Toggle */}
            <button
              onClick={toggleLang}
              className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-foreground hover:text-primary hover:bg-muted rounded-button transition-colors"
            >
              <span>{currentLanguage === 'fr' ? 'Langue / اللغة' : 'اللغة / Langue'}</span>
              <Icon name="LanguageIcon" size={20} />
            </button>

            {/* Mobile Emergency Button */}
            <Link
              href="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-center space-x-2 w-full px-6 py-4 bg-error text-error-foreground font-heading font-semibold rounded-button hover:bg-error/90 transition-all shadow-emergency"
            >
              <Icon name="PhoneIcon" size={20} />
              <span className="text-sm">
                {currentLanguage === 'fr' ? 'Urgence 24/7' : 'طوارئ 24/7'}
              </span>
            </Link>

            {/* Mobile Primary CTA */}
            <Link
              href="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full px-6 py-4 gradient-primary text-white text-center font-heading font-semibold rounded-button hover:gradient-primary-hover transition-all shadow-interactive"
            >
              <span className="text-sm">
                {currentLanguage === 'fr' ? 'Prendre Rendez-vous' : 'حجز موعد'}
              </span>
            </Link>
          </nav>
        </div>
      )}


    </header>
  );
};

export default Header;