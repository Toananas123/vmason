import { Phone, MapPin, Clock, Star, ArrowRight } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import { CITIES } from '../data/citiesData';

interface FooterProps {
  onNavigate: (route: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const linkClick = (e: React.MouseEvent, route: string) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-neutral-950 text-neutral-300 border-t-4 border-red-600 pb-16 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Col 1: Brand & NAP */}
          <div>
            <a
              href="/"
              onClick={(e) => linkClick(e, '/')}
              aria-label={SITE_INFO.brandName}
              className="inline-block mb-4"
            >
              <img
                src="/assets/aistudio/image_e1591851.png"
                alt={SITE_INFO.brandName}
                className="h-28 sm:h-32 w-auto object-contain"
              />
            </a>
            <p className="text-sm leading-relaxed text-neutral-400 mb-5">
              {SITE_INFO.slogan}
            </p>
            <div className="space-y-2.5 text-sm">
              <a
                href={SITE_INFO.phoneHref}
                className="flex items-center gap-2.5 text-white font-bold text-base hover:text-red-400 transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-red-500 shrink-0" />
                {SITE_INFO.phoneDisplay}
              </a>
              <p className="flex items-start gap-2.5 text-neutral-300">
                <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>
                  {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}
                </span>
              </p>
              <p className="flex items-start gap-2.5 text-neutral-400">
                <Clock className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span className="tabular-nums">{SITE_INFO.hoursDetail}</span>
              </p>
              <p className="flex items-center gap-2 text-amber-400 font-semibold pt-1 tabular-nums">
                <Star className="w-4 h-4 fill-amber-400 shrink-0" />
                {SITE_INFO.ratingValue}/5 · {SITE_INFO.reviewCount} avis affichés (Google)
              </p>
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <h3 className="font-display font-bold text-white text-base mb-4">
              Nos prestations
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/couverture-toiture" onClick={(e) => linkClick(e, '/couverture-toiture')} className="hover:text-white transition-colors">
                  Pose et travaux de couverture
                </a>
              </li>
              <li>
                <a href="/couverture-toiture" onClick={(e) => linkClick(e, '/couverture-toiture')} className="hover:text-white transition-colors">
                  Réparation de toiture
                </a>
              </li>
              <li>
                <a href="/couverture-toiture" onClick={(e) => linkClick(e, '/couverture-toiture')} className="hover:text-white transition-colors">
                  Entretien, nettoyage et démoussage
                </a>
              </li>
              <li>
                <a href="/couverture-toiture" onClick={(e) => linkClick(e, '/couverture-toiture')} className="hover:text-white transition-colors">
                  Peinture de toiture
                </a>
              </li>
              <li>
                <a href="/couverture-toiture" onClick={(e) => linkClick(e, '/couverture-toiture')} className="hover:text-white transition-colors">
                  Pose de fenêtres de toit (Velux)
                </a>
              </li>
              <li className="pt-2 border-t border-neutral-800">
                <a href="/travaux-facade" onClick={(e) => linkClick(e, '/travaux-facade')} className="hover:text-white transition-colors">
                  Ravalement &amp; nettoyage de façade
                </a>
              </li>
              <li>
                <a href="/travaux-facade" onClick={(e) => linkClick(e, '/travaux-facade')} className="hover:text-white transition-colors">
                  Peinture et enduit de façade
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: SEO Cities Mesh */}
          <div>
            <h3 className="font-display font-bold text-white text-base mb-4">
              Zone d’intervention locale
            </h3>
            <ul className="grid grid-cols-1 gap-2 text-sm">
              {CITIES.map((city) => (
                <li key={city.slug}>
                  <a
                    href={city.route}
                    onClick={(e) => linkClick(e, city.route)}
                    className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-red-400 transition-colors"
                  >
                    <span>Couvreur {city.name}</span>
                    <span className="text-neutral-500 text-xs tabular-nums">({city.postalCode})</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Navigation & CTA */}
          <div>
            <h3 className="font-display font-bold text-white text-base mb-4">
              Devis gratuit &amp; rapide
            </h3>
            <p className="text-sm text-neutral-400 leading-relaxed mb-4">
              Particuliers et professionnels du Val d’Yerres : déplacement et diagnostic gratuits avant tout engagement.
            </p>
            <div className="space-y-2.5">
              <a
                href="/contact-devis"
                onClick={(e) => linkClick(e, '/contact-devis')}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-red-600 hover:bg-red-700 text-white text-sm font-bold rounded transition-colors"
              >
                Demander un devis gratuit
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={SITE_INFO.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-neutral-800 hover:bg-neutral-700 text-white text-sm font-semibold rounded transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-red-400" />
                {SITE_INFO.phoneDisplay}
              </a>
            </div>
            <ul className="mt-6 space-y-1.5 text-xs text-neutral-400">
              <li>
                <a href="/realisations" onClick={(e) => linkClick(e, '/realisations')} className="hover:text-white transition-colors">
                  Galerie de réalisations
                </a>
              </li>
              <li>
                <a href="/zone-intervention" onClick={(e) => linkClick(e, '/zone-intervention')} className="hover:text-white transition-colors">
                  Carte de la zone d’intervention
                </a>
              </li>
              <li>
                <a href="/mentions-legales" onClick={(e) => linkClick(e, '/mentions-legales')} className="hover:text-white transition-colors">
                  Mentions légales &amp; confidentialité
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-400">
          <p>© {new Date().getFullYear()} {SITE_INFO.legalName} — Brunoy (91800), Essonne.</p>
          <p>{SITE_INFO.addressNote}</p>
        </div>
      </div>
    </footer>
  );
}
