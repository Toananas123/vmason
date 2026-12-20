import { Phone, ArrowRight, Star, MapPin } from 'lucide-react';
import {
  SITE_INFO,
  IMAGES,
  ROOFING_SERVICES,
  FACADE_SERVICES,
  PROJECTS,
  REVIEWS,
  PROCESS_STEPS,
  HOME_FAQS,
} from '../data/siteData';
import { CITIES } from '../data/citiesData';
import { SafeImage } from '../components/SafeImage';
import { InteractiveZoneMap } from '../components/InteractiveZoneMap';
import { FaqAccordion } from '../components/FaqAccordion';
import { QuoteForm } from '../components/QuoteForm';

interface HomePageProps {
  onNavigate: (route: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const scrollToDevis = () => {
    const el = document.getElementById('devis-rapide');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* 1. HERO FULL-BLEED (englobant le header transparent en haut) */}
      <section className="relative bg-neutral-950 text-white overflow-hidden min-h-[640px] lg:min-h-[720px] flex items-center">
        <SafeImage
          src={IMAGES.heroRoof}
          alt="Maison rénovée à Brunoy avec toiture en tuiles terre cuite rouge et façade blanche"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Voile sombre neutre (sans teinte bleue) pour une lisibilité nette */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/62 to-black/28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/65 via-transparent to-black/45"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-32 pb-16 sm:pt-40 sm:pb-24">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-red-400 tracking-wide mb-4">
              Brunoy &amp; Val d’Yerres (91)
            </p>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[58px] leading-[1.08] tracking-tight text-white mb-6">
              Votre toiture et vos façades entre de bonnes mains à Brunoy.
            </h1>

            <p className="text-base sm:text-lg text-neutral-100 leading-relaxed max-w-xl mb-9 font-normal">
              Pose, réparation, démoussage, peinture de toiture, pose de Velux et ravalement de façade.
              Un artisan de proximité pour particuliers et professionnels, avec devis gratuit et déplacement offert.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={scrollToDevis}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-medium text-base rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0"
              >
                <span>Demander un devis gratuit</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-base rounded-sm transition-colors tabular-nums whitespace-nowrap shrink-0"
              >
                <Phone className="w-5 h-5 text-red-600" />
                <span>{SITE_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. NOS DEUX MÉTIERS */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-neutral-900 tracking-tight leading-tight">
              Couverture de toiture et rénovation de façade
            </h2>
            <p className="text-base text-neutral-600 mt-3 leading-relaxed">
              Une seule entreprise pour entretenir, réparer et embellir l’ensemble de l’enveloppe extérieure de votre maison dans le Val d’Yerres.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
            {/* Couverture & Toiture */}
            <article className="flex flex-col border-b border-neutral-200 pb-8 lg:border-b-0 lg:pb-0">
              <div className="aspect-[16/10] overflow-hidden bg-neutral-100 mb-6">
                <SafeImage
                  src={IMAGES.roofingWork}
                  alt="Artisan couvreur posant des tuiles terre cuite"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-neutral-900 mb-3">
                Couverture et toiture
              </h3>
              <p className="text-neutral-600 text-sm sm:text-base leading-relaxed mb-5">
                Interventions sur tuiles terre cuite, béton ou ardoise, du simple remplacement de tuiles abîmées à la réfection complète d’un versant.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-neutral-800 border-t border-neutral-200 pt-5 mb-7">
                {ROOFING_SERVICES.map((s) => (
                  <li key={s.id} className="py-1 border-b border-neutral-100">
                    {s.title}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate('/couverture-toiture')}
                className="self-start inline-flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-medium text-sm rounded-sm transition-colors"
              >
                <span>Découvrir nos prestations toiture</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </article>

            {/* Travaux de façade */}
            <article className="flex flex-col">
              <div className="aspect-[16/10] overflow-hidden bg-neutral-100 mb-6">
                <SafeImage
                  src={IMAGES.facade}
                  alt="Ravalement, nettoyage et enduit de façade sur maison en Essonne"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-neutral-900 mb-3">
                Travaux de façade
              </h3>
              <p className="text-neutral-600 text-sm sm:text-base leading-relaxed mb-5">
                Remise en propreté et protection durable des murs extérieurs en crépi, enduit minéral ou pierre, avec finitions harmonisées à votre toiture.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-neutral-800 border-t border-neutral-200 pt-5 mb-7">
                {FACADE_SERVICES.map((s) => (
                  <li key={s.id} className="py-1 border-b border-neutral-100">
                    {s.title}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate('/travaux-facade')}
                className="self-start inline-flex items-center gap-2 px-6 py-3 bg-neutral-900 hover:bg-red-700 text-white font-medium text-sm rounded-sm transition-colors"
              >
                <span>Voir les travaux de façade</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* 4. BANDEAU D'APPEL ROUGE */}
      <section className="bg-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl mb-1.5">
              Devis et déplacement gratuits avant tout engagement
            </h2>
            <p className="text-red-100 text-sm sm:text-base tabular-nums">
              Joignable du lundi au samedi de 08h00 à 19h30 · {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}
            </p>
          </div>
          <a
            href={SITE_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-base rounded-sm transition-colors tabular-nums whitespace-nowrap shrink-0"
          >
            <Phone className="w-5 h-5 text-red-600" />
            <span>{SITE_INFO.phoneDisplay}</span>
          </a>
        </div>
      </section>

      {/* 5. RÉALISATIONS */}
      <section className="py-16 sm:py-24 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-neutral-900 tracking-tight">
                Chantiers réalisés autour de Brunoy
              </h2>
              <p className="text-base text-neutral-600 mt-2">
                Couverture en tuiles terre cuite, démoussage, peinture de toiture, pose de Velux et ravalement de façade.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/realisations')}
              className="inline-flex items-center gap-2 text-sm font-medium text-red-700 hover:text-red-800 whitespace-nowrap shrink-0"
            >
              <span>Toutes nos réalisations</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
            {PROJECTS.map((project) => (
              <article key={project.id} className="group flex flex-col">
                <div className="aspect-[4/3] overflow-hidden bg-neutral-200 mb-4">
                  <SafeImage
                    src={project.image}
                    alt={project.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="text-xs font-medium text-neutral-500 mb-1.5">
                  <span className="text-red-700">{project.categoryLabel}</span>
                  <span aria-hidden="true"> · </span>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/couvreur-${project.citySlug}`)}
                    className="hover:text-red-700 hover:underline transition-colors"
                  >
                    {project.city}
                  </button>
                </p>
                <h3 className="font-display font-bold text-xl text-neutral-900 leading-snug mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {project.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. DÉROULEMENT & AVIS CLIENTS */}
      <section className="py-16 sm:py-24 bg-neutral-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Déroulement */}
          <div className="lg:col-span-5">
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight mb-8">
              Comment se déroule votre projet
            </h2>
            <ol className="divide-y divide-neutral-800 border-t border-b border-neutral-800">
              {PROCESS_STEPS.map((step) => (
                <li key={step.number} className="py-5 flex gap-5">
                  <span className="font-display font-bold text-xl text-red-500 tabular-nums shrink-0 w-8">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-medium text-base text-white mb-1">{step.title}</h3>
                    <p className="text-sm text-neutral-300 leading-relaxed">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Avis clients */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-3 mb-8">
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">
                Avis clients
              </h2>
              <p className="text-sm text-amber-400 font-medium inline-flex items-center gap-1.5 tabular-nums">
                <Star className="w-4 h-4 fill-amber-400" />
                {SITE_INFO.ratingValue}/5 sur {SITE_INFO.reviewCount} avis Google
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {REVIEWS.map((review) => (
                <figure
                  key={review.author}
                  className="bg-neutral-900 border border-neutral-800 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-0.5 mb-3" aria-label={`Note ${review.rating} sur 5`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating ? 'text-amber-400 fill-amber-400' : 'text-neutral-700'
                          }`}
                        />
                      ))}
                    </div>
                    <blockquote className="text-sm text-neutral-200 leading-relaxed mb-4">
                      « {review.text} »
                    </blockquote>
                  </div>
                  <figcaption className="text-xs text-neutral-400 pt-3 border-t border-neutral-800">
                    <span className="text-white font-medium">{review.author}</span> · {review.city} · {review.service}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. ZONE D'INTERVENTION & PAGES LOCALES */}
      <section className="py-16 sm:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-neutral-900 tracking-tight">
              Zone d’intervention autour de Brunoy
            </h2>
            <p className="text-base text-neutral-600 mt-3 leading-relaxed">
              Consultez la page dédiée à votre commune pour retrouver nos services, quartiers couverts et modalités de déplacement.
            </p>
          </div>

          <InteractiveZoneMap onNavigate={onNavigate} />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-neutral-200">
            {CITIES.map((city) => (
              <a
                key={city.slug}
                href={city.route}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(city.route);
                }}
                className="group p-5 border-r border-b border-neutral-200 hover:bg-red-50/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-neutral-500 tabular-nums mb-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-red-600 shrink-0" />
                    {city.postalCode} · {city.driveTime}
                  </p>
                  <h3 className="font-display font-bold text-lg text-neutral-900 group-hover:text-red-700 transition-colors">
                    Couvreur {city.name}
                  </h3>
                </div>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-red-700">
                  Consulter la page
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="py-16 sm:py-20 bg-neutral-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-neutral-900 tracking-tight mb-8">
            Questions fréquentes
          </h2>
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>

      {/* 9. CONTACT & DEVIS */}
      <section id="devis-rapide" className="py-16 sm:py-24 bg-red-700 text-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight leading-tight mb-5">
              Un projet de toiture ou de façade ?
            </h2>
            <p className="text-base text-red-100 leading-relaxed mb-8">
              Contactez directement V.Mason pour convenir d’une visite gratuite à Brunoy ou dans l’une des communes voisines du Val d’Yerres.
            </p>

            <div className="space-y-3 border-t border-red-500/60 pt-6">
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center gap-3 text-white font-display font-bold text-3xl sm:text-4xl hover:text-red-100 transition-colors tabular-nums"
              >
                <Phone className="w-7 h-7 shrink-0" />
                {SITE_INFO.phoneDisplay}
              </a>
              <p className="text-sm text-red-100 tabular-nums">{SITE_INFO.hoursDetail}</p>
              <p className="text-sm text-red-100">
                {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 text-neutral-900">
            <QuoteForm
              title="Recevoir mon devis gratuit"
              subtitle="Déplacement et diagnostic offerts, sans engagement."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
