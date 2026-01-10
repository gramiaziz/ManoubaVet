'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface EmergencyFloatingButtonProps {
  className?: string;
}

const EmergencyFloatingButton = ({ className = '' }: EmergencyFloatingButtonProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const emergencyContacts = [
    {
      type: 'phone',
      label: 'Appeler',
      labelAr: 'اتصل',
      icon: 'PhoneIcon',
      href: 'tel:+21620405925',
      color: 'bg-error hover:bg-error/90',
    },
    {
      type: 'whatsapp',
      label: 'WhatsApp',
      labelAr: 'واتساب',
      icon: 'ChatBubbleLeftRightIcon',
      href: 'https://wa.me/21620405925?text=Urgence%20vétérinaire',
      color: 'bg-whatsapp hover:bg-whatsapp/90',
    },
    {
      type: 'location',
      label: 'Directions',
      labelAr: 'الاتجاهات',
      icon: 'MapPinIcon',
    href:'https://www.google.com/maps/place/Cabinet+v%C3%A9t%C3%A9rinaire+Dr.Maroua+Oueslati/@36.8054328,10.0876735,14z/data=!4m10!1m2!2m1!1zdsOpdMOpcmluYWlyZQ!3m6!1s0x12fd331073655353:0x19b71f96bdcb33f6!8m2!3d36.8053171!4d10.1274199!15sCg12w6l0w6lyaW5haXJlkgEMdmV0ZXJpbmFyaWFu4AEA!16s%2Fg%2F11s9j_stf4?entry=ttu&g_ep=EgoyMDI2MDEwNy4wIKXMDSoASAFQAw%3D%3D',
      color: 'bg-primary hover:bg-primary/90',
    },
  ];

  return (
    <div className={`fixed bottom-6 right-6 z-50 ${className}`}>
      {/* Expanded Contact Options */}
      {isExpanded && (
        <div className="absolute bottom-20 right-0 flex flex-col space-y-3 mb-2 animate-in slide-in-from-bottom-4 duration-300">
          {emergencyContacts.map((contact) => (
            <a
              key={contact.type}
              href={contact.href}
              target={contact.type === 'location' || contact.type === 'whatsapp' ? '_blank' : undefined}
              rel={contact.type === 'location' || contact.type === 'whatsapp' ? 'noopener noreferrer' : undefined}
              className={`flex items-center gap-3 px-4 py-3 ${contact.color} text-white rounded-button shadow-interactive transition-all hover:scale-105`}
            >
              <Icon name={contact.icon as any} size={20} />
              <span className="font-heading font-semibold text-sm whitespace-nowrap">
                {contact.label}
              </span>
            </a>
          ))}
        </div>
      )}

      {/* Main Emergency Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-16 h-16 bg-error text-white rounded-full shadow-emergency hover:shadow-interactive transition-all hover:scale-110 animate-pulse-emergency flex items-center justify-center"
        aria-label="Emergency contact options"
      >
        <Icon 
          name={isExpanded ? 'XMarkIcon' : 'ExclamationTriangleIcon'} 
          size={28} 
          variant="solid"
        />
      </button>

      {/* Pulse Ring Effect */}
      <div className="absolute inset-0 rounded-full bg-error opacity-20 animate-ping pointer-events-none" />
    </div>
  );
};

export default EmergencyFloatingButton;