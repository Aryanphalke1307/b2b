import { X, Send, MapPin, Building2, Calendar, DollarSign, CheckCircle2, Loader2 } from 'lucide-react';
import { Opportunity } from '../../types';
import { motion } from 'motion/react';
import { useState } from 'react';
import { useUser } from '../../App';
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
  onClose: () => void;
}

export function OpportunityDetail({ opportunity, onClose }: Props) {
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);
  const { user } = useUser();

  const handleApply = async () => {
    if (!user) return;
    setApplying(true);
    try {
      const response = await fetch(`/api/opportunities/${opportunity._id}/apply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, userName: user.name }),
      });
      if (response.ok) {
        setApplied(true);
      }
    } catch (error) {
      console.error('Apply error:', error);
    } finally {
      setApplying(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="bg-white rounded-xl border border-border shadow-sm overflow-hidden flex flex-col h-full sticky top-24"
    >
      <div className="p-6 border-b border-border flex items-center justify-between bg-white/50 backdrop-blur-sm sticky top-0 z-10">
        <h2 className="font-bold text-lg text-primary">Opportunity Details</h2>
        <button onClick={onClose} className="p-2 hover:bg-bg rounded-xl transition-all">
          <X className="w-5 h-5 text-text-muted" />
        </button>
      </div>

      <div className="p-8 overflow-y-auto">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <span className={cn("text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded", typeConfig[opportunity.type].bg, typeConfig[opportunity.type].color)}>
              {opportunity.type}
            </span>
          </div>
          <h1 className="text-2xl font-bold mb-4 text-primary">{opportunity.title}</h1>
          
          <div className="flex flex-wrap gap-4 text-sm text-text-muted font-medium">
            <div className="flex items-center gap-1.5">
              <Building2 className="w-4 h-4" />
              {opportunity.companyName}
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {new Date(opportunity.createdAt).toLocaleDateString()}
            </div>
            {opportunity.budget && (
              <div className="flex items-center gap-1.5 text-text-main">
                <DollarSign className="w-4 h-4" />
                {opportunity.budget}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-8">
          <section>
            <h3 className="text-[11px] font-bold uppercase tracking-widest text-text-muted mb-3">Description</h3>
            <p className="text-text-main leading-relaxed text-[15px] whitespace-pre-wrap">
              {opportunity.description}
            </p>
          </section>

          {opportunity.requirements && opportunity.requirements.length > 0 && (
            <section>
              <h3 className="text-[11px] font-bold uppercase tracking-widest text-text-muted mb-3">Requirements</h3>
              <ul className="grid grid-cols-1 gap-2">
                {opportunity.requirements.map((req, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-text-main bg-bg p-3 rounded-lg border border-border">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    {req}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>

      <div className="p-6 bg-white border-t border-border mt-auto">
        {applied ? (
          <div className="bg-emerald-50 text-emerald-700 p-4 rounded-lg flex items-center justify-center gap-2 font-bold transition-all border border-emerald-100">
            <CheckCircle2 className="w-5 h-5" />
            Interest Sent Successfully
          </div>
        ) : (
          <button 
            onClick={handleApply}
            disabled={applying}
            className="w-full bg-accent text-white py-3.5 rounded-lg font-bold flex items-center justify-center gap-2 hover:opacity-90 disabled:bg-gray-400 transition-all font-sans"
          >
            {applying ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
            Express Interest Now
          </button>
        )}
      </div>
    </motion.div>
  );
}
