import { Phone, FileText } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

interface MobileStickyBarProps {
  onNavigate: (route: string) => void;
}

export function MobileStickyBar({ onNavigate }: MobileStickyBarProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-neutral-950/95 backdrop-blur-sm border-t border-red-600/80 px-3 py-2 flex items-center gap-2.5 shadow-[0_-4px_20px_rgba(15,23,42,0.3)]">
      <a
        href={SITE_INFO.phoneHref}
        className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-3 bg-red-600 active:bg-red-700 text-white text-sm font-bold rounded tabular-nums whitespace-nowrap"
      >
        <Phone className="w-4 h-4 shrink-0" />
        <span>Appeler</span>
      </a>
      <button
        type="button"
        onClick={() => onNavigate('/contact-devis')}
        className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-3 bg-white active:bg-neutral-100 text-neutral-950 text-sm font-bold rounded whitespace-nowrap"
      >
        <FileText className="w-4 h-4 text-red-600 shrink-0" />
        <span>Devis gratuit</span>
      </button>
    </div>
  );
}
