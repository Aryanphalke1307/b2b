import { Calendar, DollarSign, ArrowRight, Briefcase, Handshake, Landmark, Wrench } from 'lucide-react';
import { Opportunity } from '../../types';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const typeConfig = {
  Job: { color: 'text-tag-job-text', bg: 'bg-tag-job' },
  Service: { color: 'text-tag-service-text', bg: 'bg-tag-service' },
  Funding: { color: 'text-tag-funding-text', bg: 'bg-tag-funding' },
  Collaboration: { color: 'text-tag-collab-text', bg: 'bg-tag-collab' },
};

interface Props {
  opportunity: Opportunity;
  onClick: () => void;
  isSelected: boolean;
  index: number;
}

export function OpportunityCard({ opportunity, onClick, isSelected, index }: Props) {
  const config = typeConfig[opportunity.type];

  const date = new Date(opportunity.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      onClick={onClick}
      className={cn(
        "group p-5 bg-white rounded-xl border cursor-pointer transition-all duration-200 relative",
        isSelected 
          ? "border-accent ring-1 ring-accent shadow-sm" 
          : "border-border hover:border-text-muted/30"
      )}
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between">
          <span className={cn("text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded", config.bg, config.color)}>
            {opportunity.type}
          </span>
          <span className="text-[12px] text-text-muted font-medium">{date} ago</span>
        </div>

        <div>
          <h3 className="text-base font-bold text-primary group-hover:text-accent transition-colors line-clamp-1">
            {opportunity.title}
          </h3>
          <p className="text-text-muted text-[13px] mt-1 line-clamp-2 leading-relaxed h-10">
            {opportunity.description}
          </p>
        </div>

        <div className="border-t border-[#F1F5F9] pt-4 mt-1 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[#E2E8F0] rounded-full flex items-center justify-center font-bold text-[10px] text-text-muted uppercase">
              {opportunity.companyName.charAt(0)}
            </div>
            <span className="text-[13px] font-medium text-text-main">{opportunity.companyName}</span>
          </div>
          {opportunity.budget && (
            <div className="text-sm font-semibold text-primary">
              {opportunity.budget}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
