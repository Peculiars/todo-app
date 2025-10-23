import { NavItemProps } from "../../../lib/types";

export function NavItem({ label, count, isActive, onClick }: NavItemProps) {
  return (
    <div className="relative">
      <div className="absolute left-[-12px] top-1/2 w-3 h-px bg-gray-200" />
      
      <button
        onClick={onClick}
        className={`w-full flex items-center space-x-2 px-3 py-2 text-base rounded-lg font-semibold transition-colors ${
          isActive
            ? 'dark:bg-[#FFFFFF0A] bg-[#1C1D220A] dark:text-[#FFFFFF]'
            : 'text-[#1C1D2280] dark:text-[#FFFFFF80] hover:bg-gray-50 dark:hover:bg-transparent'
        }`}
    >
        <span>{label}</span>
        {count && <span className="text-gray-500">({count})</span>}
      </button>
    </div>
  );
}