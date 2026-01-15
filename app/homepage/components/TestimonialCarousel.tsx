'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface TestimonialCarouselProps {
  currentLanguage: 'fr' | 'ar';
}

interface Testimonial {
  id: number;
  name: string;
  petName: string;
  petType: string;
  rating: number;
  textFr: string;
  textAr: string;
  image: string;
  imageAlt: string;
  service: string;
  date: string;
}

const TestimonialCarousel = ({ currentLanguage }: TestimonialCarouselProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Noura Grab',
    petName: 'Louna',
    petType: 'Chienne',
    rating: 5,
    textFr:
      "Un immense merci à la Docteure Nadia 🩺💖 qui a sauvé ma chienne Louna 🐶, atteinte d’un pyomètre. Malgré les risques liés à l’anesthésie et à son âge avancé, elle a fait preuve d’un professionnalisme, d’un courage et d’un dévouement remarquables ⭐🙏.",
    textAr:
      "أتقدم بجزيل الشكر للدكتورة نادية 🩺💖 التي أنقذت كلبتي لونا 🐶 رغم خطورة العملية بسبب سنها. احترافية عالية وتفانٍ كبير ⭐🙏.",
    image: "https://images.unsplash.com/photo-1517849845537-4d257902454a",
    imageAlt: 'Dog recovering after veterinary surgery',
    service: 'Chirurgie vétérinaire',
    date: '2025-10-01'
  },
  {
    id: 2,
    name: 'Naima Zguimi',
    petName: 'Chatons',
    petType: 'Chats',
    rating: 5,
    textFr:
      "Merci pour votre générosité 💖, votre grand cœur ❤️ et pour avoir soigné et sauvé tous les chatons abandonnés 🐱🐾 que je vous ai amenés. Une vraie vétérinaire humaine ⭐.",
    textAr:
      "شكراً على كرمك 💖 وقلبك الكبير ❤️ وعلى إنقاذ جميع القطط الصغيرة المتخلى عنها 🐱🐾. طبيبة إنسانية بامتياز ⭐.",
    image: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131",
    imageAlt: 'Veterinarian caring for kittens',
    service: 'Soins animaux abandonnés',
    date: '2025-11-01'
  },
  {
    id: 3,
    name: 'Emna Bentini',
    petName: 'Chatte',
    petType: 'Chat',
    rating: 5,
    textFr:
      "Excellente vétérinaire Dr Nadia ⭐🩺 ! Très professionnelle, douce avec les animaux 🐾 et toujours à l’écoute 😊. Ma chatte a été parfaitement prise en charge 🐱💖. Je recommande sans hésitation 👍.",
    textAr:
      "طبيبة بيطرية ممتازة د. نادية ⭐🩺، محترفة جداً ولطيفة مع الحيوانات 🐾. تم الاعتناء بقطتي بشكل رائع 🐱💖. أنصح بها بشدة 👍.",
    image: "https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a",
    imageAlt: 'Cat being examined by veterinarian',
    service: 'Consultation',
    date: '2026-01-08'
  },
  {
    id: 4,
    name: 'Omrani Souha',
    petName: 'Chat',
    petType: 'Chat',
    rating: 5,
    textFr:
      "Un immense merci à Dr Nadia 🙏🐾 qui a sauvé mon chat 🐱 ! Son expertise 🩺, sa douceur 💖 et son dévouement ont fait toute la différence. Aujourd’hui, mon compagnon est en pleine forme ⭐😊.",
    textAr:
      "شكراً جزيلاً للدكتورة نادية 🙏🐾 التي أنقذت قطّي 🐱. خبرتها 🩺 ولطفها 💖 وتفانيها أحدثوا فرقاً كبيراً، وهو اليوم بصحة ممتازة ⭐😊.",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba",
    imageAlt: 'Healthy cat after veterinary care',
    service: 'Urgence vétérinaire',
    date: '2026-01-10'
  },
  {
    id: 5,
    name: 'ISlem Nasri',
    petName: 'Chat',
    petType: 'Chat',
    rating: 5,
    textFr:
      "Une vétérinaire exceptionnelle ⭐🩺 : compétente, attentionnée 💖 et d’une grande douceur avec les animaux 🐾. Un professionnalisme et une humanité remarquables 🙏. Je recommande vivement ce cabinet 🐶🐱.",
    textAr:
      "طبيبة بيطرية متميزة ⭐🩺: كفؤة، عطوفة 💖، ولطيفة جداً مع الحيوانات 🐾. احترافية وإنسانية عالية 🙏. أنصح بهذا العيادة بشدة 🐶🐱.",
    image: "https://images.unsplash.com/photo-1543852786-1cf6624b9987",
    imageAlt: 'Veterinary clinic caring environment',
    service: 'Soins Vétérinaires',
    date: '2025-11-15'
  }
]





  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  if (!isHydrated) {
    return (
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="h-8 bg-muted rounded-button animate-pulse mb-6 w-48 mx-auto" />
            <div className="h-12 bg-muted rounded-button animate-pulse mb-4" />
            <div className="h-6 bg-muted rounded-button animate-pulse" />
          </div>
          <div className="h-96 bg-muted rounded-card animate-pulse" />
        </div>
      </section>);

  }

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gold/10 text-gold-foreground rounded-button mb-6">
            <Icon name="StarIcon" size={20} variant="solid" className="text-gold" />
            <span className="text-sm font-heading font-semibold">
              {currentLanguage === 'fr' ? 'Témoignages' : 'الشهادات'}
            </span>
          </div>
          <h2 className="font-heading font-bold text-3xl lg:text-4xl text-foreground mb-4">
            {currentLanguage === 'fr' ? 'Ce Que Disent Nos Clients' : 'ماذا يقول عملاؤنا'}
          </h2>
          <p className="text-lg text-muted-foreground">
            {currentLanguage === 'fr' ? 'Des centaines de propriétaires d\'animaux nous font confiance pour les soins de leurs compagnons' : 'مئات أصحاب الحيوانات يثقون بنا لرعاية رفاقهم'}
          </p>
        </div>

        {/* Carousel */}
        <div className="relative max-w-5xl mx-auto">
          <div className="bg-card rounded-card shadow-card overflow-hidden">
            <div className="grid lg:grid-cols-1 gap-8 p-8 lg:p-12">
              {/* Image Column */}
             

              {/* Content Column */}
              <div className="flex flex-col justify-center space-y-6">
                {/* Quote Icon */}
                <div className="w-12 h-12 rounded-button gradient-primary flex items-center justify-center">
                  <Icon name="ChatBubbleLeftRightIcon" size={24} className="text-white" variant="solid" />
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-lg text-foreground leading-relaxed">
                  "{currentLanguage === 'fr' ? currentTestimonial.textFr : currentTestimonial.textAr}"
                </blockquote>

                {/* Author Info */}
                <div className="space-y-3">
                  <div>
                    <h4 className="font-heading font-bold text-xl text-foreground">
                      {currentTestimonial.name}
                    </h4>
                    <p className="text-muted-foreground">
                      {currentLanguage === 'fr' ?
                      `Propriétaire de ${currentTestimonial.petName} (${currentTestimonial.petType})` :
                      `مالك ${currentTestimonial.petName} (${currentTestimonial.petType})`}
                    </p>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <Icon name="CheckBadgeIcon" size={16} className="text-success" variant="solid" />
                      <span>{currentTestimonial.service}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Icon name="CalendarIcon" size={16} />
                      <span>{currentTestimonial.date}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-16 w-12 h-12 rounded-full bg-white shadow-interactive hover:shadow-card transition-all hover:scale-110 flex items-center justify-center"
            aria-label="Previous testimonial">

            <Icon name="ChevronLeftIcon" size={24} className="text-foreground" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-16 w-12 h-12 rounded-full bg-white shadow-interactive hover:shadow-card transition-all hover:scale-110 flex items-center justify-center"
            aria-label="Next testimonial">

            <Icon name="ChevronRightIcon" size={24} className="text-foreground" />
          </button>

          {/* Dots Indicator */}
          <div className="flex items-center justify-center space-x-2 mt-8">
            {testimonials.map((_, index) =>
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
              index === currentIndex ?
              'w-8 bg-primary' : 'bg-border hover:bg-muted-foreground'}`
              }
              aria-label={`Go to testimonial ${index + 1}`} />

            )}
          </div>
        </div>

        {/* Bottom Link */}
        <div className="text-center mt-12">
          <a
            href="/testimonials"
            className="inline-flex items-center space-x-2 text-primary hover:text-primary/80 font-heading font-semibold transition-colors">

            <span>{currentLanguage === 'fr' ? 'Voir Tous les Témoignages' : 'عرض جميع الشهادات'}</span>
            <Icon name="ArrowRightIcon" size={20} />
          </a>
        </div>
      </div>
    </section>);

};

export default TestimonialCarousel;