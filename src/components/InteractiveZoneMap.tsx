import { useState } from 'react';
import { MapPin, ArrowRight, Clock } from 'lucide-react';
import { CITIES, CitySeoPage } from '../data/citiesData';

interface InteractiveZoneMapProps {
  onNavigate: (route: string) => void;
  activeCitySlug?: string;
}

export function InteractiveZoneMap({ onNavigate, activeCitySlug = 'brunoy' }: InteractiveZoneMapProps) {
  const [selectedSlug, setSelectedSlug] = useState(activeCitySlug);
  const selectedCity: CitySeoPage = CITIES.find((c) => c.slug === selectedSlug) || CITIES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Interactive SVG Map */}
      <div className="lg:col-span-7 bg-neutral-950 rounded-lg border border-neutral-800 p-4 sm:p-6 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between gap-4 mb-3">
          <div>
            <p className="font-display font-bold text-white text-base">
              Secteur Val d’Yerres &amp; Essonne
            </p>
            <p className="text-xs text-neutral-400">
              Cliquez sur une commune pour consulter la page locale dédiée
            </p>
          </div>
          <span className="text-xs text-red-400 font-semibold whitespace-nowrap shrink-0 tabular-nums">
            8 communes
          </span>
        </div>

        <div className="relative w-full aspect-[540/380] bg-neutral-900 rounded-md border border-neutral-800 overflow-hidden">
          <svg
            viewBox="0 0 540 380"
            className="w-full h-full"
            role="img"
            aria-label="Carte interactive des 8 communes desservies autour de Brunoy"
          >
            {/* Subtle background grid */}
            <defs>
              <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse">
                <path d="M 36 0 L 0 0 0 36" fill="none" stroke="rgba(148,163,184,0.08)" strokeWidth="1" />
              </pattern>
              <radialGradient id="brunoyRadius" cx="250" cy="175" r="220" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#DC2626" stopOpacity="0.28" />
                <stop offset="60%" stopColor="#DC2626" stopOpacity="0.09" />
                <stop offset="100%" stopColor="#DC2626" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="540" height="380" fill="url(#grid)" />

            {/* Forest of Sénart stylized patch */}
            <path
              d="M 20 275 Q 110 250 185 280 Q 250 305 290 360 L 20 365 Z"
              fill="#1E293B"
              stroke="#334155"
              strokeWidth="1"
            />
            <text x="80" y="330" fill="#64748B" fontSize="11" fontWeight="600" letterSpacing="0.04em">
              Forêt de Sénart
            </text>

            {/* Yerres river stylized curve */}
            <path
              d="M 35 160 Q 115 110 170 120 Q 230 135 250 175 Q 300 225 355 205 Q 405 180 430 120 Q 475 75 520 65"
              fill="none"
              stroke="#38BDF8"
              strokeOpacity="0.32"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <text x="415" y="96" fill="#7DD3FC" fontSize="10" fontWeight="600" opacity="0.65">
              L’Yerres
            </text>

            {/* Service coverage radius rings centered on Brunoy */}
            <circle cx="250" cy="175" r="210" fill="url(#brunoyRadius)" />
            <circle cx="250" cy="175" r="110" fill="none" stroke="#EF4444" strokeOpacity="0.28" strokeDasharray="4 4" strokeWidth="1.2" />
            <circle cx="250" cy="175" r="195" fill="none" stroke="#EF4444" strokeOpacity="0.18" strokeDasharray="4 6" strokeWidth="1" />

            {/* Connection lines from Brunoy */}
            {CITIES.filter((c) => c.slug !== 'brunoy').map((city) => (
              <line
                key={`line-${city.slug}`}
                x1="250"
                y1="175"
                x2={city.mapPos.x}
                y2={city.mapPos.y}
                stroke={selectedSlug === city.slug ? '#EF4444' : '#64748B'}
                strokeOpacity={selectedSlug === city.slug ? 0.9 : 0.3}
                strokeWidth={selectedSlug === city.slug ? 2 : 1}
              />
            ))}

            {/* City markers */}
            {CITIES.map((city) => {
              const isSelected = selectedSlug === city.slug;
              const isBrunoy = city.slug === 'brunoy';
              const labelOffsetY = city.slug === 'brunoy' ? -18 : city.mapPos.y > 240 ? 22 : -15;

              return (
                <g
                  key={city.slug}
                  transform={`translate(${city.mapPos.x}, ${city.mapPos.y})`}
                  onClick={() => setSelectedSlug(city.slug)}
                  className="cursor-pointer focus:outline-none"
                  role="button"
                  tabIndex={0}
                  aria-label={`Sélectionner ${city.name} (${city.postalCode})`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedSlug(city.slug);
                    }
                  }}
                >
                  {isSelected && (
                    <circle r={isBrunoy ? 18 : 15} fill="#DC2626" fillOpacity="0.28" />
                  )}
                  <circle
                    r={isBrunoy ? 9 : isSelected ? 8 : 6.5}
                    fill={isSelected ? '#DC2626' : isBrunoy ? '#EF4444' : '#F8FAFC'}
                    stroke={isSelected ? '#FFFFFF' : '#0F172A'}
                    strokeWidth={isSelected ? 2.5 : 2}
                  />
                  <rect
                    x={city.name.length > 14 ? -66 : -44}
                    y={labelOffsetY - 11}
                    width={city.name.length > 14 ? 132 : 88}
                    height={19}
                    rx="3"
                    fill={isSelected ? '#C81E1E' : '#0F172A'}
                    fillOpacity={isSelected ? 1 : 0.85}
                    stroke={isSelected ? '#FCA5A5' : '#334155'}
                    strokeWidth="0.75"
                  />
                  <text
                    y={labelOffsetY + 2}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize={isSelected ? '10.5' : '9.5'}
                    fontWeight={isSelected || isBrunoy ? '700' : '600'}
                  >
                    {city.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400">
          <span>Base principale : Brunoy (91800)</span>
          <span>Axe Val d’Yerres · Essonne (91) &amp; Val-de-Marne (94)</span>
        </div>
      </div>

      {/* Selected City Panel */}
      <div className="lg:col-span-5 bg-white border border-neutral-200 rounded-lg p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-red-700 mb-2">
            <MapPin className="w-4 h-4 shrink-0" />
            <span>{selectedCity.department} · {selectedCity.postalCode}</span>
          </div>

          <h3 className="font-display font-extrabold text-2xl text-neutral-900 mb-2">
            Couvreur à {selectedCity.name}
          </h3>

          <p className="text-xs font-medium text-neutral-500 flex items-center gap-2 mb-4 tabular-nums">
            <Clock className="w-3.5 h-3.5 text-neutral-400" />
            <span>{selectedCity.distanceFromBrunoy}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedCity.driveTime}</span>
          </p>

          <p className="text-sm text-neutral-600 leading-relaxed mb-5">
            {selectedCity.heroIntro}
          </p>

          <div className="border-t border-neutral-200 pt-4 mb-5">
            <p className="text-xs font-semibold text-neutral-900 mb-2.5">
              Quartiers fréquemment desservis :
            </p>
            <p className="text-sm text-neutral-600 leading-relaxed">
              {selectedCity.neighborhoods.join(' · ')}
            </p>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate(selectedCity.route)}
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-red-600 hover:bg-red-700 text-white font-bold text-sm rounded transition-colors"
          >
            <span>Voir la page {selectedCity.name}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* Quick switcher list */}
          <div className="flex flex-wrap gap-x-3 gap-y-1.5 pt-2 border-t border-neutral-100">
            {CITIES.map((city) => (
              <button
                key={city.slug}
                type="button"
                onClick={() => setSelectedSlug(city.slug)}
                className={`text-xs font-semibold transition-colors ${
                  selectedSlug === city.slug
                    ? 'text-red-700 underline underline-offset-4'
                    : 'text-neutral-500 hover:text-neutral-900'
                }`}
              >
                {city.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
