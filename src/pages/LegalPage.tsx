import { Home as HomeIcon, ChevronRight } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

interface LegalPageProps {
  onNavigate: (route: string) => void;
}

export function LegalPage({ onNavigate }: LegalPageProps) {
  return (
    <div>
      <section className="bg-neutral-950 text-white border-b-4 border-red-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <nav aria-label="Fil d'Ariane" className="flex items-center gap-1.5 text-xs text-neutral-400 mb-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-white inline-flex items-center gap-1"
            >
              <HomeIcon className="w-3.5 h-3.5" />
              Accueil
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
            <span className="text-red-400 font-semibold">Mentions légales</span>
          </nav>
          <h1 className="font-display font-black text-3xl sm:text-4xl tracking-tight">
            Mentions légales &amp; confidentialité
          </h1>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-neutral-700 leading-relaxed">
          <div>
            <h2 className="font-display font-bold text-xl text-neutral-900 mb-2">
              1. Identification de l’entreprise
            </h2>
            <p>
              <strong>Dénomination commerciale :</strong> {SITE_INFO.legalName}<br />
              <strong>Activité :</strong> Travaux de couverture, entretien et peinture de toiture, pose de fenêtres de toit (Velux) et travaux de façade (ravalement, nettoyage, peinture, enduit).<br />
              <strong>Adresse :</strong> {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}, France.<br />
              <strong>Téléphone :</strong> <a href={SITE_INFO.phoneHref} className="text-red-700 font-semibold tabular-nums">{SITE_INFO.phoneDisplay}</a><br />
              <strong>Horaires :</strong> {SITE_INFO.hoursDetail}.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-neutral-900 mb-2">
              2. Gestion des demandes de devis et données personnelles
            </h2>
            <p>
              Les informations saisies dans le formulaire de devis (nom, numéro de téléphone, e-mail facultatif, commune et description du projet) sont utilisées uniquement pour recontacter le demandeur et établir une proposition commerciale gratuite. Elles ne sont ni revendues ni cédées à des tiers.
            </p>
            <p className="mt-2">
              Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez d’un droit d’accès, de rectification et de suppression de vos données personnelles en nous contactant par téléphone au <span className="tabular-nums font-semibold">{SITE_INFO.phoneDisplay}</span>.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-neutral-900 mb-2">
              3. Propriété intellectuelle
            </h2>
            <p>
              L’ensemble des contenus rédactionnels, structures et éléments visuels présents sur ce site sont réservés à l’usage exclusif de {SITE_INFO.legalName}. Toute reproduction sans autorisation préalable est interdite.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-neutral-900 mb-2">
              4. Avis clients et informations affichées
            </h2>
            <p>
              La note affichée de {SITE_INFO.ratingValue}/5 sur {SITE_INFO.reviewCount} avis reprend l’évaluation publique attribuée à Google. Les visuels présentés illustrent les types de prestations réalisées en couverture, démoussage, Velux et façade.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
