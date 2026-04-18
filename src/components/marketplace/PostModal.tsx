import { X, Send, Loader2, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, FormEvent } from 'react';
import { OpportunityType } from '../../types';
import { useUser } from '../../App';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function PostModal({ isOpen, onClose, onSuccess }: Props) {
  const [loading, setLoading] = useState(false);
  const { user } = useUser();
  const [formData, setFormData] = useState({
    title: '',
    type: 'Job' as OpportunityType,
    description: '',
    budget: '',
    requirements: '',
    companyName: ''
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setLoading(true);
    
    try {
      const payload = {
        ...formData,
        requirements: formData.requirements.split(',').map(r => r.trim()).filter(Boolean),
        createdBy: user.id
      };

      const response = await fetch('/api/opportunities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        onSuccess();
        onClose();
        setFormData({ title: '', type: 'Job', description: '', budget: '', requirements: '', companyName: '' });
      }
    } catch (error) {
      console.error('Post error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white rounded-[2rem] shadow-xl w-full max-w-2xl overflow-hidden relative z-10 border border-border"
          >
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h2 className="text-xl font-bold text-primary">Post New Opportunity</h2>
              <button onClick={onClose} className="p-2 hover:bg-bg rounded-xl transition-all text-text-muted">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 max-h-[80vh] overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="space-y-2 col-span-2 md:col-span-1">
                  <label className="text-[11px] font-bold uppercase tracking-widest text-text-muted">Opportunity Title</label>
                  <input 
                    required
                    value={formData.title}
                    onChange={e => setFormData(f => ({ ...f, title: e.target.value }))}
                    type="text" 
                    placeholder="e.g. Senior Mobile Architect" 
                    className="w-full bg-bg border-border rounded-lg p-3.5 focus:ring-1 focus:ring-primary transition-all text-text-main placeholder:text-text-muted text-sm border"
                  />
                </div>

                <div className="space-y-2 col-span-2 md:col-span-1">
                  <label className="text-[11px] font-bold uppercase tracking-widest text-text-muted">Type</label>
                  <select 
                    value={formData.type}
                    onChange={e => setFormData(f => ({ ...f, type: e.target.value as OpportunityType }))}
                    className="w-full bg-bg border-border rounded-lg p-3.5 focus:ring-1 focus:ring-primary transition-all appearance-none text-text-main text-sm border"
                  >
                    <option value="Job">Job Posting</option>
                    <option value="Service">Service Requirement</option>
                    <option value="Funding">Funding Opportunity</option>
                    <option value="Collaboration">Strategic Collaboration</option>
                  </select>
                </div>

                <div className="space-y-2 col-span-2 md:col-span-1">
                  <label className="text-[11px] font-bold uppercase tracking-widest text-text-muted">Company / Entity Name</label>
                  <input 
                    required
                    value={formData.companyName}
                    onChange={e => setFormData(f => ({ ...f, companyName: e.target.value }))}
                    type="text" 
                    placeholder="e.g. Acme Innovations" 
                    className="w-full bg-bg border-border rounded-lg p-3.5 focus:ring-1 focus:ring-primary transition-all text-text-main placeholder:text-text-muted text-sm border"
                  />
                </div>

                <div className="space-y-2 col-span-2 md:col-span-1">
                  <label className="text-[11px] font-bold uppercase tracking-widest text-text-muted">Budget Range (Optional)</label>
                  <input 
                    value={formData.budget}
                    onChange={e => setFormData(f => ({ ...f, budget: e.target.value }))}
                    type="text" 
                    placeholder="e.g. $10k - $15k" 
                    className="w-full bg-bg border-border rounded-lg p-3.5 focus:ring-1 focus:ring-primary transition-all text-text-main placeholder:text-text-muted text-sm border"
                  />
                </div>

                <div className="space-y-2 col-span-2">
                  <label className="text-[11px] font-bold uppercase tracking-widest text-text-muted">Detailed Description</label>
                  <textarea 
                    required
                    rows={4}
                    value={formData.description}
                    onChange={e => setFormData(f => ({ ...f, description: e.target.value }))}
                    placeholder="Describe the opportunity, goals, and expectations..." 
                    className="w-full bg-bg border-border rounded-lg p-3.5 focus:ring-1 focus:ring-primary transition-all resize-none text-text-main placeholder:text-text-muted text-sm border"
                  />
                </div>

                <div className="space-y-2 col-span-2">
                  <label className="text-[11px] font-bold uppercase tracking-widest text-text-muted">Key Requirements (Comma Separated)</label>
                  <input 
                    value={formData.requirements}
                    onChange={e => setFormData(f => ({ ...f, requirements: e.target.value }))}
                    type="text" 
                    placeholder="e.g. React, Docker, 5+ yrs exp" 
                    className="w-full bg-bg border-border rounded-lg p-3.5 focus:ring-1 focus:ring-primary transition-all text-text-main placeholder:text-text-muted text-sm border"
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <button 
                  type="button"
                  onClick={onClose}
                  className="flex-1 bg-white border border-border text-text-main py-3.5 rounded-lg font-bold hover:bg-bg transition-all"
                >
                  Cancel
                </button>
                <button 
                  disabled={loading}
                  className="flex-[2] bg-primary text-white py-3.5 rounded-lg font-bold flex items-center justify-center gap-2 hover:opacity-90 disabled:bg-gray-400 transition-all shadow-sm"
                >
                  {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  Publish Opportunity
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
