import React, { useState, useRef } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import AnalysisInput from '../components/AnalysisInput';
import RadarChart from '../components/RadarChart';
import PDFReport from '../components/PDFReport';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { Download, AlertCircle } from 'lucide-react';

export const MarketIntelligence: React.FC = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);
    const chartRef = useRef<any>(null); // To capture chart image

    const handleAnalyze = async (pitch: string) => {
        setIsLoading(true);
        setError(null);
        setResult(null);

        try {
            const response = await fetch('http://localhost:3001/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ pitch })
            });

            if (!response.ok) {
                const errData = await response.json();
                throw new Error(errData.error || 'Analysis failed. Please try again.');
            }

            const data = await response.json();
            setResult(data);
        } catch (err: any) {
            console.error(err);
            setError(err.message || 'Server connection failed.');
        } finally {
            setIsLoading(false);
        }
    };

    // Helper to extract chart image
    const getChartImage = () => {
        // This is a simplified approach; getting canvas image often requires the chart to be fully rendered.
        // For now, we will assume a placeholder or simple logic.
        // In a real app, passing a ref to the RadarChart and calling toBase64Image() on the chart instance is better.
        // Since we can't easily ref the deep chart instance from here without forwardRef in RadarChart, 
        // we might skip the image in PDF for the first version or look for a canvas by ID.
        const canvas = document.querySelector('canvas');
        return canvas ? canvas.toDataURL('image/png') : undefined;
    };

    return (
        <DashboardLayout>
            <div className="space-y-8 pb-12">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">Yapay Zeka Destekli Girişim Analizi</h1>
                    <p className="text-slate-500 mt-2">Fikrinizi pazar verileriyle kıyaslayın, yatırımcı raporunuzu alın.</p>
                </div>

                {!result && (
                    <div className="flex flex-col items-center justify-center min-h-[400px]">
                        <AnalysisInput onAnalyze={handleAnalyze} isLoading={isLoading} />
                        {error && (
                            <div className="mt-4 p-4 bg-red-50 text-red-600 rounded-lg flex items-center space-x-2">
                                <AlertCircle className="w-5 h-5" />
                                <span>{error}</span>
                            </div>
                        )}
                    </div>
                )}

                {result && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        {/* Results Header */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                            <h2 className="text-2xl font-bold text-slate-800 mb-4">Analiz Tamamlandı</h2>
                            <div className="prose max-w-none text-slate-600">
                                <p className="font-medium text-lg text-indigo-900 bg-indigo-50 p-4 rounded-lg border border-indigo-100">
                                    {result.summary}
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {/* Chart Section */}
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                                <h3 className="text-lg font-semibold text-slate-800 mb-6">Venture Scorecard</h3>
                                <div className="h-[350px]">
                                    {result.scores && <RadarChart scores={result.scores} />}
                                </div>
                            </div>

                            {/* Risks Section */}
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                                <h3 className="text-lg font-semibold text-red-600 mb-4 flex items-center">
                                    <AlertCircle className="w-5 h-5 mr-2" />
                                    Stratejik Riskler
                                </h3>
                                <ul className="space-y-3">
                                    {result.risks?.map((risk: string, i: number) => (
                                        <li key={i} className="flex items-start space-x-2 text-slate-700">
                                            <span className="mt-1.5 w-1.5 h-1.5 bg-red-400 rounded-full flex-shrink-0" />
                                            <span>{risk}</span>
                                        </li>
                                    ))}
                                </ul>

                                <h3 className="text-lg font-semibold text-emerald-600 mt-8 mb-4 flex items-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
                                    Eylem Planı
                                </h3>
                                <ul className="space-y-3">
                                    {result.actions?.map((action: string, i: number) => (
                                        <li key={i} className="flex items-start space-x-2 text-slate-700">
                                            <span className="mt-1.5 w-1.5 h-1.5 bg-emerald-400 rounded-full flex-shrink-0" />
                                            <span>{action}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex space-x-4">
                            <button
                                onClick={() => setResult(null)}
                                className="px-6 py-3 bg-white border border-slate-300 text-slate-700 font-semibold rounded-lg hover:bg-slate-50 transition-colors"
                            >
                                Yeni Analiz Yap
                            </button>

                            <div className="flex-1"></div>

                            <PDFDownloadLink
                                document={<PDFReport data={result} chartImage={getChartImage()} />}
                                fileName="investra_analysis_report.pdf"
                                className="flex items-center space-x-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 shadow-md transition-all decoration-0 no-underline"
                            >
                                {({ blob, url, loading, error }) =>
                                    loading ? 'PDF Hazırlanıyor...' : (
                                        <>
                                            <Download className="w-5 h-5" />
                                            <span>Yatırımcı Raporunu İndir (PDF)</span>
                                        </>
                                    )
                                }
                            </PDFDownloadLink>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
};
