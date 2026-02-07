import React, { useState, useEffect } from 'react';
import { Presentation, FileText, Download } from 'lucide-react';
import { api } from '../services/djangoApi';
import { SavedAnalysis } from '../types';
import { DashboardLayout } from '../components/DashboardLayout';
import { pdf } from '@react-pdf/renderer';
import PDFReport from '../components/PDFReport';

export const Reports: React.FC = () => {
    const [savedAnalyses, setSavedAnalyses] = useState<SavedAnalysis[]>([]);

    useEffect(() => {
        api.getAnalyses()
            .then(setSavedAnalyses)
            .catch(console.error);
    }, []);

    const handleDownloadReport = async (analysis: SavedAnalysis) => {
        try {
            // Generate PDF Blob client-side
            const blob = await pdf(
                <PDFReport
                    data={analysis.result}
                    title={analysis.title}
                    date={new Date(analysis.timestamp).toLocaleDateString('tr-TR')}
                />
            ).toBlob();

            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `Investra_Report_${analysis.id.slice(0, 8)}.pdf`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
        } catch (error) {
            console.error('Download error:', error);
            alert('Rapor oluşturulurken bir hata oluştu.');
        }
    };

    return (
        <DashboardLayout>
            <div className="space-y-10 animate-in fade-in slide-in-from-right-8 duration-500">
                <div>
                    <h2 className="text-4xl font-black text-white tracking-tighter mb-2 uppercase">Raporlar</h2>
                    <p className="text-slate-400 text-lg font-medium">Stratejik dokümanlar ve yatırımcı sunumları.</p>
                </div>
                {savedAnalyses.length === 0 ? (
                    <div className="bg-slate-900 border border-slate-800 p-16 rounded-[3.5rem] text-center">
                        <Presentation size={64} className="mx-auto text-violet-500 mb-8" />
                        <h3 className="text-2xl font-black text-white mb-4">Rapor Arşivi Boş</h3>
                        <p className="text-slate-500 max-w-md mx-auto">Girişim analizlerini tamamladıktan sonra PDF ve Sunum formatında dışa aktarabilirsiniz.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {savedAnalyses.map((analysis) => (
                            <div key={analysis.id} className="bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] hover:border-violet-500/50 transition-all group">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="p-3 bg-violet-500/10 rounded-2xl text-violet-500"><FileText size={20} /></div>
                                    <div className="flex flex-col items-end">
                                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{new Date(analysis.timestamp).toLocaleDateString('tr-TR')}</p>
                                        <p className="text-[9px] font-bold text-slate-600 uppercase tracking-widest mt-1">CORE_ID: {analysis.id.slice(0, 6)}</p>
                                    </div>
                                </div>
                                <h3 className="text-white font-bold text-lg mb-4 line-clamp-2">{analysis.title}</h3>
                                <button
                                    onClick={() => handleDownloadReport(analysis)}
                                    className="w-full bg-slate-800 hover:bg-slate-700 text-white py-3 rounded-2xl text-xs font-black uppercase tracking-widest border border-slate-700 transition-all flex items-center justify-center gap-2 group-hover:bg-violet-600 group-hover:border-violet-500"
                                >
                                    <Download size={14} /> PDF İndir (Güvenli)
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
};
