export function CertificationsStrip() {
  return (
    <section
      aria-label="Certifications et garanties"
      className="bg-white border-b border-neutral-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-9">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-neutral-200">
          {/* 1. Artisan couvreur */}
          <div className="flex items-center justify-center md:justify-start gap-5 py-5 md:py-2 md:pr-8">
            <svg
              viewBox="0 0 88 68"
              className="w-20 h-16 shrink-0"
              role="img"
              aria-label="Logo Artisan couvreur"
            >
              {/* Diamond plinth */}
              <polygon
                points="44,31 84,48 44,65 4,48"
                fill="#94A3B8"
                stroke="#0B4A8B"
                strokeWidth="1.2"
              />
              {/* Stylized blue silhouette */}
              <circle cx="34" cy="18" r="9.5" fill="#0B4A8B" />
              <path
                d="M35 8.5C47 8.5 55 17 55 28L55 41L30 41C30 34 33 27 39 24C42 22 43 17 35 16Z"
                fill="#0B4A8B"
              />
              <path
                d="M30 41L55 41L52 46L27 46Z"
                fill="#083A6E"
              />
              {/* Artisan label on plinth */}
              <text
                x="44"
                y="54.5"
                textAnchor="middle"
                fill="#083A6E"
                fontSize="8"
                fontWeight="800"
                letterSpacing="0.8"
                fontFamily="Manrope, sans-serif"
              >
                ARTISAN
              </text>
            </svg>
            <div>
              <p className="font-bold text-lg sm:text-xl text-neutral-900 leading-snug">
                Artisan couvreur
              </p>
              <p className="text-sm text-neutral-600 mt-0.5">
                Savoir-faire professionnel
              </p>
            </div>
          </div>

          {/* 2. Garantie décennale 10 ans */}
          <div className="flex items-center justify-center gap-5 py-5 md:py-2 md:px-8">
            <svg
              viewBox="0 0 92 92"
              className="w-[74px] h-[74px] shrink-0"
              role="img"
              aria-label="Sceau Garantie décennale 10 ans"
            >
              <defs>
                <path
                  id="decennale-top"
                  d="M 18 46 A 28 28 0 0 1 74 46"
                />
                <path
                  id="decennale-bottom"
                  d="M 14 46 A 32 32 0 0 0 78 46"
                />
              </defs>
              {/* Scalloped outer seal */}
              <circle
                cx="46"
                cy="46"
                r="40"
                fill="#F8FAFC"
                stroke="#171717"
                strokeWidth="2.5"
                strokeDasharray="6 3"
              />
              <circle
                cx="46"
                cy="46"
                r="35"
                fill="#FFFFFF"
                stroke="#171717"
                strokeWidth="1.5"
              />
              {/* Curved top label */}
              <text
                fill="#171717"
                fontSize="7.4"
                fontWeight="800"
                letterSpacing="0.6"
                fontFamily="Manrope, sans-serif"
              >
                <textPath href="#decennale-top" startOffset="50%" textAnchor="middle">
                  GARANTIE
                </textPath>
              </text>
              {/* Curved bottom label */}
              <text
                fill="#171717"
                fontSize="7"
                fontWeight="800"
                letterSpacing="0.5"
                fontFamily="Manrope, sans-serif"
              >
                <textPath href="#decennale-bottom" startOffset="50%" textAnchor="middle">
                  DÉCENNALE
                </textPath>
              </text>
              {/* Ribbon tails */}
              <polygon points="8,40 16,36 16,56 8,52 11,46" fill="#991B1B" />
              <polygon points="84,40 76,36 76,56 84,52 81,46" fill="#991B1B" />
              {/* Center red ribbon */}
              <rect x="13" y="34" width="66" height="24" rx="2" fill="#DC2626" />
              <rect x="15" y="36" width="62" height="20" rx="1.5" fill="none" stroke="#FCA5A5" strokeWidth="0.7" />
              <text
                x="46"
                y="50.5"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="12.5"
                fontWeight="800"
                letterSpacing="0.6"
                fontFamily="Manrope, sans-serif"
              >
                10 ANS
              </text>
            </svg>
            <div>
              <p className="font-bold text-lg sm:text-xl text-neutral-900 leading-snug">
                Garantie décennale
              </p>
              <p className="text-sm text-neutral-600 mt-0.5">
                Travaux couverts
              </p>
            </div>
          </div>

          {/* 3. Urgence toiture 24h/24 et 7j/7 */}
          <div className="flex items-center justify-center md:justify-end gap-5 py-5 md:py-2 md:pl-8">
            <svg
              viewBox="0 0 92 92"
              className="w-[74px] h-[74px] shrink-0"
              role="img"
              aria-label="Tampon Urgence fuite 24h/24 et 7j/7"
            >
              <defs>
                <path
                  id="urgence-top"
                  d="M 19 46 A 27 27 0 0 1 73 46"
                />
                <path
                  id="urgence-bottom"
                  d="M 17 46 A 29 29 0 0 0 75 46"
                />
              </defs>
              {/* Rough stamp outer ring */}
              <circle
                cx="46"
                cy="46"
                r="39"
                fill="none"
                stroke="#DC2626"
                strokeWidth="3"
                strokeDasharray="12 2.2 5 2 18 2"
              />
              <circle
                cx="46"
                cy="46"
                r="33.5"
                fill="#FFFFFF"
                stroke="#DC2626"
                strokeWidth="1.5"
              />
              <g transform="rotate(-10 46 46)">
                <text
                  fill="#B91C1C"
                  fontSize="8"
                  fontWeight="800"
                  letterSpacing="0.5"
                  fontFamily="Manrope, sans-serif"
                >
                  <textPath href="#urgence-top" startOffset="50%" textAnchor="middle">
                    24/24
                  </textPath>
                </text>
                <text
                  fill="#B91C1C"
                  fontSize="8"
                  fontWeight="800"
                  letterSpacing="0.6"
                  fontFamily="Manrope, sans-serif"
                >
                  <textPath href="#urgence-bottom" startOffset="50%" textAnchor="middle">
                    7/7
                  </textPath>
                </text>
                <rect x="6" y="31" width="80" height="30" rx="2" fill="#DC2626" />
                <text
                  x="46"
                  y="44.5"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="10.2"
                  fontWeight="800"
                  letterSpacing="0.5"
                  fontFamily="Manrope, sans-serif"
                >
                  URGENCE
                </text>
                <text
                  x="46"
                  y="56.5"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="10.2"
                  fontWeight="800"
                  letterSpacing="0.8"
                  fontFamily="Manrope, sans-serif"
                >
                  FUITE
                </text>
              </g>
            </svg>
            <div>
              <p className="font-bold text-lg sm:text-xl text-neutral-900 leading-snug">
                Urgence toiture
              </p>
              <p className="text-sm text-neutral-600 mt-0.5 tabular-nums">
                24 h/24 et 7 j/7
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
