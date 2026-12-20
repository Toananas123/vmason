import { useState } from 'react';
import { Home as HomeIcon, ChevronRight, ArrowRight, Phone } from 'lucide-react';
import { PROJECTS, SITE_INFO, ProjectItem } from '../data/siteData';
import { SafeImage } from '../components/SafeImage';

interface ProjectsPageProps {
  onNavigate: (route: string) => void;
}

const FILTERS: { id: 'all' | ProjectItem['category']; label: string }[] = [
  { id: 'all', label: 'Tous les chantiers' },
  { id: 'couverture', label: 'Couverture' },
  { id: 'demoussage', label: 'Démoussage & Peinture' },
  { id: 'velux', label: 'Velux' },
  { id: 'facade', label: 'Façade' },
];

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const [filter, setFilter] = useState<'all' | ProjectItem['category']>('all');

  const filtered =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div>
      <section className="bg-neutral-950 text-white border-b-4 border-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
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
            <span className="text-red-400 font-semibold">Réalisations</span>
          </nav>

          <h1 className="font-display font-black text-3xl sm:text-5xl tracking-tight mb-4 max-w-3xl">
            Nos réalisations de couverture et de façade autour de Brunoy
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
            Découvrez un aperçu de nos interventions en tuiles terre cuite, démoussage, peinture de toiture, pose de fenêtres de toit Velux et ravalement de façade dans le Val d’Yerres.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interactive Filter Controls */}
          <div className="flex flex-wrap items-center gap-2 mb-10">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-red-600 text-white border-red-600 shadow-sm'
                      : 'bg-white text-neutral-700 border-neutral-300 hover:border-red-400 hover:text-neutral-900'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <article
                key={project.id}
                className="bg-white border border-neutral-200 rounded-lg overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden bg-neutral-100">
                    <SafeImage
                      src={project.image}
                      alt={project.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-semibold text-neutral-500 mb-2">
                      <span className="text-red-700 font-bold">{project.categoryLabel}</span>
                      <span aria-hidden="true"> · </span>
                      <a
                        href={`/couvreur-${project.citySlug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/couvreur-${project.citySlug}`);
                        }}
                        className="hover:text-red-700 hover:underline"
                      >
                        {project.city}
                      </a>
                    </p>
                    <h2 className="font-display font-bold text-xl text-neutral-900 mb-2">
                      {project.title}
                    </h2>
                    <p className="text-sm text-neutral-600 leading-relaxed mb-4">
                      {project.summary}
                    </p>
                    <p className="text-xs font-semibold text-neutral-800 bg-neutral-50 border border-neutral-200 rounded px-3 py-2">
                      Résultat : {project.beforeAfterNote}
                    </p>
                  </div>
                </div>
                <div className="px-6 py-4 bg-neutral-50 border-t border-neutral-100 flex items-center justify-between text-xs">
                  <span className="text-neutral-600">{project.details[0]}</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact-devis')}
                    className="font-bold text-red-700 hover:text-red-800 inline-flex items-center gap-1"
                  >
                    Devis similaire
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-red-700 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl mb-1.5">
              Un projet similaire à Brunoy ou dans le Val d’Yerres ?
            </h2>
            <p className="text-red-100 text-sm sm:text-base">
              Visite sur place et devis écrit gratuit avant tout engagement.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-neutral-950 hover:bg-neutral-900 text-white font-bold text-sm rounded tabular-nums"
            >
              <Phone className="w-4 h-4 text-red-500" />
              {SITE_INFO.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => onNavigate('/contact-devis')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-sm rounded"
            >
              Devis gratuit
              <ArrowRight className="w-4 h-4 text-red-600" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
