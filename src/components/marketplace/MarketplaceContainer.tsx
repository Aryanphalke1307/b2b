import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Opportunity, OpportunityType } from '../../types';
import { OpportunityCard } from './OpportunityCard';
import { OpportunityDetail } from './OpportunityDetail';
import { PostModal } from './PostModal';
import { FilterBar } from './FilterBar';
import { Plus, Loader2, SearchX } from 'lucide-react';
import { useUser } from '../../App';

export function MarketplaceContainer() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState<OpportunityType | 'All'>('All');
  const [selectedOp, setSelectedOp] = useState<Opportunity | null>(null);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const { user } = useUser();

  const fetchOpportunities = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/opportunities');
      const data = await response.json();
      setOpportunities(data);
    } catch (error) {
      console.error('Error fetching opportunities:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOpportunities();
  }, []);

  const filtered = opportunities.filter(op => 
    filterType === 'All' ? true : op.type === filterType
  );

  return (
    <div className="relative">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 mt-4">
        <div className="title-area">
          <h1 className="text-2xl font-bold text-primary tracking-tight">Opportunities Feed</h1>
          <p className="text-text-muted text-sm mt-1">Discover strategic business requirements and partnerships.</p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <FilterBar activeFilter={filterType} onFilterChange={setFilterType} />
          <button 
            onClick={() => setIsPostModalOpen(true)}
            className="bg-primary text-white px-5 py-2.5 rounded-lg font-semibold text-sm flex items-center gap-2 hover:opacity-90 transition-all w-full sm:w-auto justify-center whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            Post Opportunity
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-10">
        <div className={`col-span-1 lg:col-span-8 space-y-6 ${selectedOp ? 'hidden lg:block' : ''}`}>
          {loading ? (
            <div className="flex flex-col items-center justify-center py-24 bg-white rounded-xl border border-border">
              <Loader2 className="w-8 h-8 animate-spin text-accent mb-4" />
              <p className="text-text-muted font-medium text-sm">Loading opportunities...</p>
            </div>
          ) : filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5">
              {filtered.map((op, idx) => (
                <OpportunityCard 
                  key={op._id} 
                  opportunity={op} 
                  onClick={() => setSelectedOp(op)}
                  isSelected={selectedOp?._id === op._id}
                  index={idx}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-24 bg-white rounded-xl border border-border text-center px-10">
              <div className="w-14 h-14 bg-[#F1F5F9] rounded-2xl flex items-center justify-center text-text-muted mb-4">
                <SearchX className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-primary">No opportunities found</h3>
              <p className="text-text-muted text-sm max-w-xs mx-auto mt-1">Try adjusting your filters or be the first to post a new requirement!</p>
            </div>
          )}
        </div>

        <div className={`col-span-1 lg:col-span-4 ${!selectedOp ? 'hidden lg:block' : ''}`}>
          <AnimatePresence mode="wait">
            {selectedOp ? (
              <OpportunityDetail 
                opportunity={selectedOp} 
                onClose={() => setSelectedOp(null)} 
              />
            ) : (
              <div className="bg-white rounded-xl border border-border p-8 text-center h-[500px] flex flex-col items-center justify-center hidden lg:flex sticky top-28">
                <div className="w-16 h-16 bg-bg rounded-full flex items-center justify-center text-[#E2E8F0] mb-6">
                  <Plus className="w-8 h-8 rotate-45" />
                </div>
                <h3 className="text-lg font-bold text-primary mb-2">Select an opportunity</h3>
                <p className="text-text-muted text-sm leading-relaxed">Click on any post to view complete details and apply directly.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <PostModal 
        isOpen={isPostModalOpen} 
        onClose={() => setIsPostModalOpen(false)} 
        onSuccess={fetchOpportunities}
      />
    </div>
  );
}
