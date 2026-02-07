import React, { useState } from 'react';
import { FileText, Loader2, Send } from 'lucide-react';

interface AnalysisInputProps {
    onAnalyze: (pitch: string) => void;
    isLoading: boolean;
}

const AnalysisInput: React.FC<AnalysisInputProps> = ({ onAnalyze, isLoading }) => {
    const [pitch, setPitch] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (pitch.trim()) {
            onAnalyze(pitch);
        }
    };

    return (
        <div className="w-full max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-lg border border-slate-200">
            <div className="flex items-center space-x-3 mb-6">
                <div className="p-3 bg-indigo-50 rounded-lg">
                    <FileText className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-slate-800">Girişim Analizi Başlat</h2>
                    <p className="text-slate-500 text-sm">Fikrinizi detaylıca anlatın, yatırımcı gözüyle inceleyelim.</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                    <textarea
                        value={pitch}
                        onChange={(e) => setPitch(e.target.value)}
                        placeholder="Örn: 2025'te büyümesi beklenen evcil hayvan pazarı için bir uygulama: Köpek sahiplerini güvenilir gezdiricilerle buluşturan, GPS takipli ve sigortalı bir platform. Hedef kitlemiz..."
                        className="w-full h-48 p-4 text-slate-700 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none transition-all placeholder:text-slate-400"
                        disabled={isLoading}
                    />
                </div>

                <div className="flex justify-end pt-2">
                    <button
                        type="submit"
                        disabled={!pitch.trim() || isLoading}
                        className={`flex items-center space-x-2 px-8 py-3 rounded-lg font-semibold text-white transition-all
              ${!pitch.trim() || isLoading
                                ? 'bg-slate-300 cursor-not-allowed'
                                : 'bg-indigo-600 hover:bg-indigo-700 shadow-md hover:shadow-lg active:transform active:scale-95'
                            }`}
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                <span>Analiz Yapılıyor...</span>
                            </>
                        ) : (
                            <>
                                <Send className="w-5 h-5" />
                                <span>Analizi Başlat</span>
                            </>
                        )}
                    </button>
                </div>
            </form>

            {/* Info Warning */}
            <div className="mt-6 p-4 bg-amber-50 rounded-lg border border-amber-100 flex items-start space-x-3">
                <div className="text-amber-600 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                        <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm8.486-4.75a.75.75 0 00-1.293.7l.707.635c.273.245.485.6.485 1.165 0 1.05-1.125 1.5-1.125 1.5a.75.75 0 00.75 1.348c.036-.02.435-.246.643-.538.204.28.58.53.645.54a.75.75 0 00.748-1.348S11.25 10.75 11.25 9.7c0-.566.212-.92.484-1.165l.707-.635a.75.75 0 00-1.292-.701l-.646.58-.646-.58zM12 15.75a.75.75 0 100 1.5.75.75 0 000-1.5z" clipRule="evenodd" />
                    </svg>
                </div>
                <div className="text-sm text-amber-800">
                    <p className="font-semibold mb-1">Analiz Süreci</p>
                    <p>Sistem, pazar veritabanımızda <strong>RAG (Retrieval-Augmented Generation)</strong> teknolojisi ile gerçek verileri tarayarak fikrinizi kıyaslayacaktır. Bu işlem 30-60 saniye sürebilir.</p>
                </div>
            </div>
        </div>
    );
};

export default AnalysisInput;
