import { ChevronRight } from 'lucide-react';
import { NavSectionProps } from '../../../lib/types';

export function NavSection({ label, isExpanded, onToggle, children }: NavSectionProps) {
  return (
    <div className="mb-2">
      <button onClick={onToggle} className="w-full flex items-center justify-between px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 dark:hover:bg-transparent rounded-lg transition-colors">
        <span className={` font-exo2 font-bold ${isExpanded ? 'text-black dark:text-[#FFFFFF]' : 'text-[#1C1D2280] dark:text-[#FFFFFF80]'}`}>{label}</span>
        <ChevronRight className={`w-4 h-4 dark:text-[#FFFFFF80] transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
      </button>
      {isExpanded && (
        <div className="relative ml-4 mt-1 space-y-1 pl-3">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gray-200" />
          {children}
        </div>
      )}
    </div>
  );
}