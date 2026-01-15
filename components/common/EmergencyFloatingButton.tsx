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
      href: 'tel:+21622004462',
      color: 'bg-error hover:bg-error/90',
    },
    {
      type: 'whatsapp',
      label: 'WhatsApp',
      labelAr: 'واتساب',
      icon: 'ChatBubbleLeftRightIcon',
      href: 'https://wa.me/21622004462?text=Urgence%20vétérinaire',
      color: 'bg-whatsapp hover:bg-whatsapp/90',
    },
    {
      type: 'location',
      label: 'Directions',
      labelAr: 'الاتجاهات',
      icon: 'MapPinIcon',
    href:'https://www.google.com/maps/place/Manouba+Vet+(Cabinet+V%C3%A9t%C3%A9rinaire+Manouba)+%D8%A7%D9%84%D8%B9%D9%8A%D8%A7%D8%AF%D8%A9+%D8%A7%D9%84%D8%A8%D9%8A%D8%B7%D8%B1%D9%8A%D8%A9+%D8%A8%D9%85%D9%86%D9%88%D8%A8%D8%A9%E2%80%AD/@36.803255,10.1007588,18.5z/data=!4m12!1m2!2m1!1zdsOpdMOpcmluYWlyZQ!3m8!1s0x12fd330000076c1d:0xed7611e2221621b4!8m2!3d36.8028527!4d10.10213!9m1!1b1!15sCg12w6l0w6lyaW5haXJlkgEMdmV0ZXJpbmFyaWFu4AEA!16s%2Fg%2F11xnfgmm6m?entry=ttu&g_ep=EgoyMDI2MDExMS4wIKXMDSoASAFQAw%3D%3D',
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