import Icon from '@/components/ui/AppIcon';

interface LocationInfoCardProps {
  currentLanguage: 'fr' | 'ar';
}

interface LocationDetail {
  icon: string;
  title: string;
  titleAr: string;
  content: string;
  contentAr: string;
}

export default function LocationInfoCard({ currentLanguage }: LocationInfoCardProps) {
  const locationDetails: LocationDetail[] = [
    {
      icon: "MapPinIcon",
      title: "Adresse",
      titleAr: "العنوان",
      content: "39, Avenue de l’indépendance Essaïdia (en face de la maison des jeunes Khaznadar), Le Bardo, Tunis",
      contentAr: "39 شارع الاستقلال السعيدة (قبالة دار الشباب خزندر)، باردو، تونس"
    },
    {
      icon: "EnvelopeIcon",
      title: "Email",
      titleAr: "البريد الإلكتروني",
      content: "contact@drmaroua.tn",
      contentAr: "contact@drmaroua.tn"
    },
    {
      icon: "PhoneIcon",
      title: "Télephone",
      titleAr: "الهاتف",
      content: "+21620405925",
      contentAr: "+21620405925"
    }
  ];

  return (
    <div className="bg-card rounded-card p-6 shadow-card">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-secondary rounded-button flex items-center justify-center">
          <Icon name="BuildingOffice2Icon" size={24} className="text-white" />
        </div>
        <h3 className="font-heading font-semibold text-xl text-foreground">
          {currentLanguage === 'fr' ? 'Informations Pratiques' : 'معلومات عملية'}
        </h3>
      </div>

      <div className="space-y-4">
        {locationDetails.map((detail, index) => (
          <div key={index} className="flex items-start space-x-4">
            <div className="w-10 h-10 bg-muted rounded-button flex items-center justify-center flex-shrink-0">
              <Icon name={detail.icon as any} size={20} className="text-primary" />
            </div>
            <div className="flex-1">
              <h4 className="font-heading font-semibold text-sm text-foreground mb-1">
                {currentLanguage === 'fr' ? detail.title : detail.titleAr}
              </h4>
              <p className="text-sm text-muted-foreground">
                {currentLanguage === 'fr' ? detail.content : detail.contentAr}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-border">
        <a
          href="https://www.google.com/maps/place/Cabinet+v%C3%A9t%C3%A9rinaire+Dr.Maroua+Oueslati/@36.8054328,10.0876735,14z/data=!4m10!1m2!2m1!1zdsOpdMOpcmluYWlyZQ!3m6!1s0x12fd331073655353:0x19b71f96bdcb33f6!8m2!3d36.8053171!4d10.1274199!15sCg12w6l0w6lyaW5haXJlkgEMdmV0ZXJpbmFyaWFu4AEA!16s%2Fg%2F11s9j_stf4?entry=ttu&g_ep=EgoyMDI2MDEwNy4wIKXMDSoASAFQAw%3D%3D"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center space-x-2 w-full px-6 py-3 gradient-primary text-white font-heading font-semibold rounded-button hover:gradient-primary-hover transition-all shadow-interactive"
        >
          <Icon name="MapIcon" size={20} />
          <span className="text-sm">
            {currentLanguage === 'fr' ? 'Obtenir l\'itinéraire' : 'احصل على الاتجاهات'}
          </span>
        </a>
      </div>
    </div>
  );
}