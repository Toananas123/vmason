import { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { CertificationsStrip } from './components/CertificationsStrip';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServiceAreaPage } from './pages/ServiceAreaPage';
import { CitySeoPageView } from './pages/CitySeoPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { getCityByRoute } from './data/citiesData';
import { HOME_FAQS } from './data/siteData';
import { applyPageSeo } from './utils/seo';

function normalizeRoute(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

export default function App() {
  const [route, setRoute] = useState<string>(() => normalizeRoute(window.location.pathname));

  const navigate = useCallback((nextRoute: string) => {
    const normalized = normalizeRoute(nextRoute);
    if (normalized !== window.location.pathname) {
      window.history.pushState({}, '', normalized);
    }
    setRoute(normalized);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Dynamically update document title, meta description, OpenGraph, canonical & Schema.org JSON-LD
  useEffect(() => {
    const cityPage = getCityByRoute(route);

    if (cityPage) {
      applyPageSeo({
        title: cityPage.seoTitle,
        description: cityPage.metaDescription,
        route: cityPage.route,
        city: cityPage,
        breadcrumbs: [
          { name: 'Accueil', route: '/' },
          { name: 'Zone d’intervention', route: '/zone-intervention' },
          { name: `Couvreur ${cityPage.name}`, route: cityPage.route },
        ],
        faqs: cityPage.faqs,
      });
      return;
    }

    switch (route) {
      case '/couverture-toiture':
        applyPageSeo({
          title: 'Couverture & Toiture à Brunoy (91) | V.Mason',
          description:
            'Pose et réparation de toiture, nettoyage, démoussage, peinture de toiture et pose de Velux à Brunoy et dans le Val d’Yerres. Devis gratuit au 06 98 15 43 65.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Couverture et toiture', route: '/couverture-toiture' },
          ],
        });
        break;
      case '/travaux-facade':
        applyPageSeo({
          title: 'Ravalement & Travaux de Façade Brunoy (91) | V.Mason',
          description:
            'Ravalement, nettoyage, peinture et enduit de façade à Brunoy, Yerres, Montgeron et alentours. Artisan de proximité, devis gratuit : 06 98 15 43 65.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Travaux de façade', route: '/travaux-facade' },
          ],
        });
        break;
      case '/realisations':
        applyPageSeo({
          title: 'Réalisations Toiture & Façade (91) | V.Mason',
          description:
            'Découvrez nos chantiers de couverture, démoussage, peinture de toiture, pose de Velux et ravalement de façade réalisés à Brunoy et dans le Val d’Yerres.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Réalisations', route: '/realisations' },
          ],
        });
        break;
      case '/zone-intervention':
        applyPageSeo({
          title: 'Zone d’Intervention Couvreur Brunoy (91) | V.Mason',
          description:
            'V.Mason intervient à Brunoy, Yerres, Épinay-sous-Sénart, Boussy-Saint-Antoine, Quincy-sous-Sénart, Montgeron, Périgny-sur-Yerres et Varennes-Jarcy.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Zone d’intervention', route: '/zone-intervention' },
          ],
        });
        break;
      case '/contact-devis':
        applyPageSeo({
          title: 'Contact & Devis Gratuit – V.Mason Couverture Brunoy',
          description:
            'Demandez votre devis gratuit en couverture, démoussage, Velux ou façade à Brunoy (91800). Appelez directement le 06 98 15 43 65 (Lun–Sam 08h00–19h30).',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Contact & Devis', route: '/contact-devis' },
          ],
        });
        break;
      case '/mentions-legales':
        applyPageSeo({
          title: 'Mentions légales | V.Mason Artisan-Couverture',
          description:
            'Mentions légales et politique de confidentialité de V.Mason Artisan-Couverture, couvreur et façadier à Brunoy (91800).',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Mentions légales', route: '/mentions-legales' },
          ],
        });
        break;
      default:
        applyPageSeo({
          title: 'V.Mason Couverture – Couvreur & Façade à Brunoy (91)',
          description:
            'Artisan couvreur à Brunoy et dans le Val d’Yerres (91) : pose, réparation, démoussage, peinture de toiture, Velux et ravalement de façade. Devis gratuit : 06 98 15 43 65.',
          route: '/',
          faqs: HOME_FAQS,
        });
        break;
    }
  }, [route]);

  const renderPage = () => {
    const cityPage = getCityByRoute(route);
    if (cityPage) {
      return <CitySeoPageView city={cityPage} onNavigate={navigate} />;
    }

    switch (route) {
      case '/couverture-toiture':
        return <ServicesPage mode="couverture" onNavigate={navigate} />;
      case '/travaux-facade':
        return <ServicesPage mode="facade" onNavigate={navigate} />;
      case '/realisations':
        return <ProjectsPage onNavigate={navigate} />;
      case '/zone-intervention':
        return <ServiceAreaPage onNavigate={navigate} />;
      case '/contact-devis':
        return <ContactPage onNavigate={navigate} />;
      case '/mentions-legales':
        return <LegalPage onNavigate={navigate} />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900">
      <Header currentRoute={route} onNavigate={navigate} overlay={route === '/'} />
      <main className="flex-1">{renderPage()}</main>
      <CertificationsStrip />
      <Footer onNavigate={navigate} />
      <MobileStickyBar onNavigate={navigate} />
    </div>
  );
}
