import React, { useState, useCallback, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
    Zap,
    Loader2,
    ShieldAlert,
    Save,
    Download,
    Maximize2,
    Minimize2,
    Sparkles,
    Layers,
    Activity,
    BarChart,
    LineChart
} from 'lucide-react';
import { api } from '../services/djangoApi';
import { AnalysisResult, SavedAnalysis } from '../types';
import RadarChart from '../components/RadarChart';
import ComparativeChart from '../components/ComparativeChart';
import TrendChart from '../components/TrendChart';
import SWOTGrid from '../components/SWOTGrid';
import { useAuth } from '../context/AuthContext';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { pdf } from '@react-pdf/renderer';
import { ReportDocument } from '../components/ReportDocument';
import { DashboardLayout } from '../components/DashboardLayout';

export const Dashboard: React.FC = () => {
    const { user, loading } = useAuth();
    const location = useLocation();
    const [projectSummary, setProjectSummary] = useState('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState<AnalysisResult | null>(null);
    const [savedAnalyses, setSavedAnalyses] = useState<SavedAnalysis[]>([]);
    const [isInvestorMode, setIsInvestorMode] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const reportRef = useRef<HTMLDivElement>(null);
    const radarChartRef = useRef<any>(null);
    const comparativeChartRef = useRef<any>(null);
    const trendChartRef = useRef<any>(null);

    useEffect(() => {
        if (location.state && (location.state as any).selectedAnalysis) {
            const analysis = (location.state as any).selectedAnalysis as SavedAnalysis;
            setResult(analysis.result);
            setProjectSummary(analysis.summary);
        }
    }, [location]);

    const saveToHistory = useCallback(async () => {
        // ... (existing saveToHistory logic can stay or be updated if needed, but looks fine)
        if (!result || !projectSummary || !user) return;
        setIsSaving(true);
        try {
            const title = projectSummary.trim().slice(0, 40) + (projectSummary.trim().length > 40 ? '...' : '');
            const id = await api.saveAnalysis(title, projectSummary, result);

            const newEntry: SavedAnalysis = {
                id,
                timestamp: Date.now(),
                title,
                summary: projectSummary,
                result: result
            };
            setSavedAnalyses([newEntry, ...savedAnalyses]);
            alert("Investra portföyüne ve buluta kaydedildi.");
        } catch (e) {
            console.error(e);
            alert("Kaydetme işlemi başarısız oldu.");
        } finally {
            setIsSaving(false);
        }
    }, [result, projectSummary, user, savedAnalyses]);

    const handleGenerateAndSavePDF = async () => {
        if (!user || !result) return;
        setIsSaving(true);
        try {
            // Capture Charts
            const radarImg = radarChartRef.current?.toBase64Image();
            const trendImg = trendChartRef.current?.toBase64Image();
            const compImg = comparativeChartRef.current?.toBase64Image();

            // Generate PDF Blob
            const blob = await pdf(
                <ReportDocument
                    data={result}
                    title={projectSummary.trim().slice(0, 50) || "Investment Analysis"}
                    radarChartImage={radarImg}
                    trendChartImage={trendImg}
                    comparativeChartImage={compImg}
                />
            ).toBlob();

            // Create URL and Download
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `Investra_Memo_${Date.now()}.pdf`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            alert("Premium PDF Raporu başarıyla oluşturuldu.");

        } catch (e) {
            console.error(e);
            alert("PDF oluşturulurken hata meydana geldi.");
        } finally {
            setIsSaving(false);
        }
    };

    const handleAnalyze = useCallback(async () => {
        if (!projectSummary.trim()) return;
        setIsAnalyzing(true);
        setError(null);
        setResult(null);
        try {
            const data = await api.analyzeStartup(projectSummary);
            setResult(data);

            try {
                const title = projectSummary.trim().slice(0, 40) + (projectSummary.trim().length > 40 ? '...' : '');
                const id = await api.saveAnalysis(title, projectSummary, data);

                const newEntry: SavedAnalysis = {
                    id,
                    timestamp: Date.now(),
                    title,
                    summary: projectSummary,
                    result: data
                };
                setSavedAnalyses(prev => [newEntry, ...prev]);
                console.log("Auto-saved to portfolio");
            } catch (saveError) {
                console.error("Auto-save failed:", saveError);
            }

        } catch (err: any) {
            console.error(err);
            setError('Stratejik analiz motoru yoğunluk yaşıyor veya servis erişilemez durumda.');
        } finally {
            setIsAnalyzing(false);
        }
    }, [projectSummary]);

    if (loading) {
        return (
            <div className="h-screen w-full bg-[#020617] flex items-center justify-center">
                <Loader2 size={48} className="text-cyan-500 animate-spin" />
            </div>
        );
    }

    if (!user) {
        return null;
    }

    return (
        <DashboardLayout>
            <div className="space-y-10 pb-16">
                <section className="no-print">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                        <div>
                            <h2 className="text-4xl font-black tracking-tighter text-white mb-2 uppercase">Venture Hub</h2>
                            <p className="text-slate-400 text-lg font-medium">Girişimini profesyonel frameworkler ile scale et.</p>
                        </div>
                        <div className="flex gap-2">
                            {['SaaS', 'FinTech', 'AI-Ready'].map(tag => (
                                <span key={tag} className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-2xl text-[10px] font-black uppercase text-cyan-400 tracking-widest flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.5)]"></div> {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    {!result && (
                        <div className="bg-[#0f172a] border border-slate-800/50 rounded-[2.5rem] overflow-hidden focus-within:ring-2 focus-within:ring-cyan-500/20 transition-all duration-500 shadow-2xl relative group">
                            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-violet-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <textarea
                                value={projectSummary}
                                onChange={(e) => setProjectSummary(e.target.value)}
                                placeholder="Girişiminin vizyonunu, iş modelini ve teknik altyapısını buraya aktar..."
                                className="w-full h-64 bg-transparent p-12 outline-none resize-none text-slate-200 leading-relaxed placeholder:text-slate-600 text-xl font-medium relative z-10"
                            />
                            <div className="p-8 flex flex-col sm:flex-row justify-between items-center gap-6 bg-slate-900/50 border-t border-slate-800/50 relative z-10">
                                <div className="flex items-center gap-4 text-xs font-bold text-slate-500">
                                    <ShieldAlert size={18} className="text-cyan-500" />
                                    <span>Analizler kurumsal standartlarda şifreli gerçekleştirilir.</span>
                                </div>
                                <button
                                    onClick={handleAnalyze}
                                    disabled={isAnalyzing || !projectSummary.trim()}
                                    className="w-full sm:w-auto bg-gradient-to-r from-cyan-600 to-violet-600 hover:from-cyan-500 hover:to-violet-500 disabled:opacity-40 text-white px-12 py-5 rounded-2xl flex items-center justify-center gap-4 font-black text-xs uppercase tracking-[0.2em] transition-all duration-500 shadow-xl transform active:scale-95 btn-glow"
                                >
                                    {isAnalyzing ? <Loader2 size={20} className="animate-spin" /> : <Zap size={20} fill="white" />}
                                    {isAnalyzing ? "Analiz Motoru Çalışıyor" : "Stratejik Analiz Başlat"}
                                </button>
                            </div>
                        </div>
                    )}
                </section>

                {result && !isAnalyzing && (
                    <section className="animate-in fade-in slide-in-from-bottom-12 duration-1000" ref={reportRef}>
                        {/* Header Controls */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 no-print">
                            <div className="flex items-center gap-6">
                                <div className="w-1.5 h-12 bg-gradient-to-b from-cyan-500 to-violet-500 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.4)]"></div>
                                <div>
                                    <h2 className="text-3xl font-black text-white tracking-tighter uppercase">{isInvestorMode ? "Investor Deck" : "Stratejik Rapor"}</h2>
                                    <p className="text-[11px] text-slate-500 font-black uppercase tracking-[0.3em]">{new Date().toLocaleDateString('tr-TR')} • CORE V4.2_LLM</p>
                                </div>
                            </div>
                            <div className="flex gap-3" data-html2canvas-ignore>
                                <button onClick={() => setIsInvestorMode(!isInvestorMode)} className={`flex items-center gap-3 px-8 py-4 rounded-2xl text-xs font-black uppercase border transition-all ${isInvestorMode ? 'bg-cyan-600 border-cyan-500' : 'bg-slate-800 border-slate-700 text-slate-400'}`}>
                                    {isInvestorMode ? <Minimize2 size={18} /> : <Maximize2 size={18} />} {isInvestorMode ? "Normal" : "Sunum"}
                                </button>
                                <button onClick={saveToHistory} disabled={isSaving} className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 rounded-2xl text-xs font-black uppercase border border-slate-700 disabled:opacity-50">
                                    {isSaving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                                </button>
                                <button onClick={handleGenerateAndSavePDF} disabled={isSaving} className="bg-white text-slate-950 px-8 py-4 rounded-2xl text-xs font-black uppercase shadow-xl hover:bg-slate-100 disabled:opacity-50">
                                    <Download size={18} />
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                            {/* Insights */}
                            <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-[3rem] p-12 shadow-2xl relative overflow-hidden group">
                                <div className="absolute -top-10 -right-10 w-80 h-80 bg-cyan-600/5 rounded-full blur-[120px] group-hover:bg-cyan-600/10 transition-colors"></div>
                                <div className="flex items-center gap-4 text-cyan-400 mb-10">
                                    <Sparkles size={28} className="animate-pulse" />
                                    <h3 className="font-black uppercase tracking-[0.4em] text-[10px]">Stratejik Değerleme Tezi</h3>
                                </div>
                                <p className="text-slate-200 text-2xl font-bold leading-relaxed mb-16 italic tracking-tight">"{result.executiveSummary}"</p>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t border-slate-800/50">
                                    {[
                                        { label: "Değerleme", val: result.valuationRange, color: "text-white" },
                                        { label: "Hedef Pazar", val: result.tam2025, color: "text-white" },
                                        { label: "Nakit Verimi", val: result.burnRateFactor, color: result.burnRateFactor.includes('Risk') ? 'text-rose-500' : 'text-emerald-500' }
                                    ].map((s, i) => (
                                        <div key={i} className="p-6 bg-slate-950/50 rounded-[2rem] border border-slate-800/50">
                                            <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-2">{s.label}</p>
                                            <p className={`text-2xl font-black ${s.color}`}>{s.val}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Radar Matrix */}
                            <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-[3rem] p-10 shadow-2xl flex flex-col items-center">
                                <h3 className="w-full text-slate-400 font-black uppercase tracking-[0.2em] text-[10px] mb-12">Vektör Matrisi</h3>
                                <RadarChart ref={radarChartRef} scores={result.scores} />
                                <div className="mt-12 w-full grid grid-cols-2 gap-3">
                                    {Object.entries(result.scores).map(([k, v]) => (
                                        <div key={k} className="bg-slate-950 p-4 rounded-2xl border border-slate-800/50 text-center">
                                            <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">{k}</p>
                                            <p className="text-xl font-black text-white">{v}%</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* SWOT & Unit Economics Row */}
                            <div className="lg:col-span-12 grid grid-cols-1 xl:grid-cols-3 gap-8">
                                <div className="xl:col-span-2 bg-slate-900 border border-slate-800 rounded-[3rem] p-12 shadow-2xl">
                                    <div className="flex items-center gap-4 mb-10 text-cyan-400">
                                        <Layers size={24} />
                                        <h3 className="font-black uppercase tracking-[0.3em] text-xs">SWOT Matrisi</h3>
                                    </div>
                                    <SWOTGrid swot={result.swot} />
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-[3rem] p-12 shadow-2xl relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-8 opacity-5">
                                        <Activity size={120} className="text-cyan-500" />
                                    </div>
                                    <div className="flex items-center gap-4 mb-10 text-violet-400">
                                        <Activity size={24} />
                                        <h3 className="font-black uppercase tracking-[0.3em] text-xs">Unit Economics</h3>
                                    </div>
                                    <div className="space-y-6">
                                        {Object.entries(result.unitEconomics).map(([k, v]) => (
                                            <div key={k} className="flex justify-between items-center pb-4 border-b border-slate-800/50 last:border-0">
                                                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{k}</p>
                                                <p className="text-lg font-black text-white">{v}</p>
                                            </div>
                                        ))}
                                        <div className="mt-8 p-4 bg-cyan-500/10 rounded-2xl border border-cyan-500/20 text-center">
                                            <p className="text-[10px] font-black text-cyan-400 uppercase tracking-widest mb-1">Verimlilik Skoru</p>
                                            <p className="text-2xl font-black text-white">8.4 / 10</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Charts Row */}
                            <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="bg-slate-900 p-12 rounded-[3rem] border border-slate-800 shadow-2xl h-[450px]">
                                    <div className="flex items-center gap-4 mb-10 text-blue-500">
                                        <BarChart size={24} />
                                        <h3 className="font-black text-white uppercase text-xs tracking-widest">Sektörel Benchmark</h3>
                                    </div>
                                    <div className="h-64"><ComparativeChart ref={comparativeChartRef} scores={result.scores} industryAverage={result.industryAverage} /></div>
                                </div>
                                <div className="bg-slate-900 p-12 rounded-[3rem] border border-slate-800 shadow-2xl h-[450px]">
                                    <div className="flex items-center gap-4 mb-10 text-indigo-500">
                                        <LineChart size={24} />
                                        <h3 className="font-black text-white uppercase text-xs tracking-widest">Pazar Projeksiyonu</h3>
                                    </div>
                                    <div className="h-64"><TrendChart ref={trendChartRef} projections={result.growthProjections} /></div>
                                </div>
                            </div>
                        </div>
                    </section>
                )}
            </div>
        </DashboardLayout>
    );
};
