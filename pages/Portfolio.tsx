import React, { useState, useEffect } from 'react';
import { FileText, ChevronRight, Database } from 'lucide-react';
import { api } from '../services/djangoApi';
import { SavedAnalysis } from '../types';
import { DashboardLayout } from '../components/DashboardLayout';
import { useNavigate } from 'react-router-dom';

export const Portfolio: React.FC = () => {
    const [savedAnalyses, setSavedAnalyses] = useState<SavedAnalysis[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        api.getAnalyses()
            .then(setSavedAnalyses)
            .catch(console.error);
    }, []);

    const handleSelectAnalysis = (analysis: SavedAnalysis) => {
        // Navigate to dashboard with this analysis pre-loaded (needs implementation in Dashboard to accept state)
        // Or better, create a separate AnalysisView page. 
        // For now, let's navigate to dashboard and pass the analysis in state
        navigate('/dashboard', { state: { selectedAnalysis: analysis } });
    };

    return (
        <DashboardLayout>
            <div className="space-y-10 animate-in fade-in slide-in-from-right-8 duration-500">
                <div>
                    <h2 className="text-4xl font-black text-white tracking-tighter mb-2 uppercase">Portföy</h2>
                    <p className="text-slate-400 text-lg font-medium">Kaydedilen tüm girişim analizleri.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {savedAnalyses.map((analysis) => (
                        <div key={analysis.id} className="bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] hover:border-cyan-500/50 transition-all group cursor-pointer" onClick={() => handleSelectAnalysis(analysis)}>
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 bg-cyan-500/10 rounded-2xl text-cyan-500"><FileText size={20} /></div>
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{new Date(analysis.timestamp).toLocaleDateString('tr-TR')}</p>
                            </div>
                            <h3 className="text-white font-bold text-lg mb-4 line-clamp-2">{analysis.title}</h3>
                            <div className="flex items-center gap-2 text-cyan-400 text-xs font-black uppercase tracking-widest">
                                <span>İncele</span>
                                <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                            </div>
                        </div>
                    ))}
                    {savedAnalyses.length === 0 && (
                        <div className="col-span-full py-24 text-center bg-slate-900/50 rounded-[3rem] border border-dashed border-slate-800">
                            <Database size={48} className="mx-auto text-slate-700 mb-6" />
                            <p className="text-slate-500 font-bold">Henüz kaydedilmiş bir analiz bulunmuyor.</p>
                        </div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
};
