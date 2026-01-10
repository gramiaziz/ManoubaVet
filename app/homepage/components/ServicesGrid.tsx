import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';



interface ServicesGridProps {
  currentLanguage: 'fr' | 'ar';
}

interface Service {
  id: string;
  icon: string;
  titleFr: string;
  titleAr: string;
  descriptionFr: string;
  descriptionAr: string;
  image: string;
  imageAlt: string;
  color: string;
  featured?: boolean;
}

const ServicesGrid = ({ currentLanguage }: ServicesGridProps) => {
const services: Service[] = [
  {
    id: 'consultation',
    icon: 'HeartIcon',
    titleFr: 'Consultation',
    titleAr: 'استشارة',
    descriptionFr: 'Consultation vétérinaire, examen clinique et suivi de santé de votre animal.',
    descriptionAr: 'استشارة بيطرية وفحص صحي شامل ومتابعة طبية للحيوان.',
    image: "https://images.unsplash.com/photo-1551884170-09fb70a3a2ed",
    imageAlt: 'Veterinarian performing a general consultation with a dog in clinic',
    color: 'from-primary to-secondary',
    featured: true
  },
  {
    id: 'medecine-interne',
    icon: 'BeakerIcon',
    titleFr: 'Médecine Interne',
    titleAr: 'الطب الباطني',
    descriptionFr: 'Diagnostic et traitement des maladies internes et chroniques.',
    descriptionAr: 'تشخيص وعلاج الأمراض الداخلية والمزمنة.',
    image: "https://images.unsplash.com/photo-1596272875729-ed2ff7d6d9c5",
    imageAlt: 'Veterinary internal medicine examination using diagnostic tools',
    color: 'from-success to-primary'
  },
  {
    id: 'chirurgie',
    icon: 'ScissorsIcon',
    titleFr: 'Chirurgie',
    titleAr: 'الجراحة',
    descriptionFr: 'Interventions chirurgicales vétérinaires réalisées en toute sécurité.',
    descriptionAr: 'عمليات جراحية بيطرية تُجرى وفق أعلى معايير السلامة.',
    image: "https://images.unsplash.com/photo-1664902276790-90624a60ff47",
    imageAlt: 'Veterinary surgery in sterile operating room',
    color: 'from-accent to-error',

  },
  {
    id: 'anesthesie',
    icon: 'MoonIcon',
    titleFr: 'Anesthésie',
    titleAr: 'التخدير',
    descriptionFr: 'Protocoles anesthésiques adaptés et sécurisés pour chaque animal.',
    descriptionAr: 'بروتوكولات تخدير آمنة ومناسبة لكل حيوان.',
    image: "https://images.unsplash.com/photo-1733783489145-f3d3ee7a9ccf",
    imageAlt: 'Veterinary anesthesia monitoring during surgery',
    color: 'from-warning to-secondary'
  },
  {
    id: 'cardiologie',
    icon: 'HeartPulseIcon',
    titleFr: 'Cardiologie',
    titleAr: 'أمراض القلب',
    descriptionFr: 'Diagnostic et suivi des affections cardiaques chez l’animal.',
    descriptionAr: 'تشخيص ومتابعة أمراض القلب لدى الحيوانات.',
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837",
    imageAlt: 'Veterinary cardiology examination using ultrasound',
    color: 'from-primary to-accent'
  },
  {
    id: 'reproduction',
    icon: 'UsersIcon',
    titleFr: 'Reproduction',
    titleAr: 'التكاثر',
    descriptionFr: 'Suivi reproductif, fertilité et interventions de stérilisation.',
    descriptionAr: 'متابعة التكاثر والخصوبة وعمليات التعقيم.',
    image: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d",
    imageAlt: 'Veterinary reproductive consultation with small animals',
    color: 'from-secondary to-warning'
  },
  {
    id: 'petits-animaux',
    icon: 'PawPrintIcon',
    titleFr: 'Petits Animaux',
    titleAr: 'حيوانات أليفة',
    descriptionFr: 'Médecine et chirurgie des chiens et chats.',
    descriptionAr: 'الطب والجراحة للكلاب والقطط.',
    image: "https://images.unsplash.com/photo-1517849845537-4d257902454a",
    imageAlt: 'Veterinarian caring for dogs and cats in clinic',
    color: 'from-accent to-primary'
  },
  {
    id: 'urgences',
    icon: 'ExclamationTriangleIcon',
    titleFr: 'Urgences 24/7',
    titleAr: 'طوارئ 24/7',
    descriptionFr: 'Prise en charge rapide des urgences et soins intensifs.',
    descriptionAr: 'التكفل السريع بحالات الطوارئ والعناية المركزة.',
    image: "https://images.unsplash.com/photo-1629904853716-f0bc54eea481",
    imageAlt: 'Veterinary emergency and intensive care treatment',
    color: 'from-error to-warning',
    featured: true
  },
];



  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-accent/10 text-accent rounded-button mb-6">
            <Icon name="SparklesIcon" size={20} variant="solid" />
            <span className="text-sm font-heading font-semibold">
              {currentLanguage === 'fr' ? 'Nos Services' : 'خدماتنا'}
            </span>
          </div>
         <h2 className="font-heading font-bold text-3xl lg:text-4xl text-foreground mb-4">
  {currentLanguage === 'fr'
    ? 'Une prise en charge complète et spécialisée'
    : 'رعاية بيطرية متكاملة ومتخصصة'}
</h2>

<p className="text-lg text-muted-foreground">
  {currentLanguage === 'fr'
    ? 'Des soins vétérinaires adaptés à chaque animal, de la consultation aux urgences.'
    : 'رعاية بيطرية مخصصة لكل حيوان، من الاستشارة إلى الطوارئ.'}
</p>

        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) =>
          <Link
            key={service.id}
            href="/services"
            className={`group relative overflow-hidden rounded-card shadow-card hover:shadow-interactive transition-all hover:-translate-y-2 ${
            service.featured ? 'md:col-span-2 lg:col-span-2' : ''}`
            }>

              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <AppImage
                src={service.image}
                alt={service.imageAlt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />

                <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-60 group-hover:opacity-70 transition-opacity`} />
                
                {/* Featured Badge */}
                {service.featured &&
              <div className="absolute top-4 right-4 px-3 py-1 bg-gold text-gold-foreground text-xs font-heading font-bold rounded-button">
                    {currentLanguage === 'fr' ? 'POPULAIRE' : 'شائع'}
                  </div>
              }
              </div>

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                <div className="w-12 h-12 rounded-button bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4 group-hover:bg-white/30 transition-colors">
                  <Icon name={service.icon as any} size={24} variant="solid" />
                </div>
                <h3 className="font-heading font-bold text-xl lg:text-2xl mb-2">
                  {currentLanguage === 'fr' ? service.titleFr : service.titleAr}
                </h3>
                <p className="text-sm text-white/90 leading-relaxed mb-4">
                  {currentLanguage === 'fr' ? service.descriptionFr : service.descriptionAr}
                </p>
                <div className="flex items-center space-x-2 text-sm font-semibold">
                  <span>{currentLanguage === 'fr' ? 'En savoir plus' : 'اعرف المزيد'}</span>
                  <Icon name="ArrowRightIcon" size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          )}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <Link
            href="/services"
            className="inline-flex items-center space-x-2 px-8 py-4 gradient-primary text-white font-heading font-semibold rounded-button hover:gradient-primary-hover transition-all shadow-interactive hover:scale-105">

            <span>{currentLanguage === 'fr' ? 'Voir Tous les Services' : 'عرض جميع الخدمات'}</span>
            <Icon name="ArrowRightIcon" size={20} />
          </Link>
        </div>
      </div>
    </section>);

};

export default ServicesGrid;