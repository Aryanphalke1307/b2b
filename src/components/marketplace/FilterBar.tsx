import { OpportunityType } from '../../types';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface Props {
  activeFilter: OpportunityType | 'All';
  onFilterChange: (filter: OpportunityType | 'All') => void;
}

const filters: (OpportunityType | 'All')[] = ['All', 'Job', 'Service', 'Funding', 'Collaboration'];

export function FilterBar({ activeFilter, onFilterChange }: Props) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className={cn(
            "px-4 py-1.5 rounded-full text-[13px] font-semibold border transition-all whitespace-nowrap",
            activeFilter === filter
              ? "bg-primary border-primary text-white"
              : "bg-white border-border text-text-muted hover:border-text-muted hover:text-text-main"
          )}
        >
          {filter === 'All' ? 'All' : filter}
        </button>
      ))}
    </div>
  );
}
