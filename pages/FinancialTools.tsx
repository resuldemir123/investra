import React, { useState, useMemo } from 'react';
import { Calculator, PieChart, Target } from 'lucide-react';
import { DashboardLayout } from '../components/DashboardLayout';

export const FinancialTools: React.FC = () => {
    // Financial Tools State
    const [burnRate, setBurnRate] = useState(50000);
    const [cashOnHand, setCashOnHand] = useState(500000);
    const [monthlyRevenue, setMonthlyRevenue] = useState(10000);
    const [growthRate, setGrowthRate] = useState(5);

    // Cap Table State
    const [shareholders, setShareholders] = useState([
        { name: "Kurucu Ortaklar", shares: 1000000, color: "bg-cyan-500" },
        { name: "ESOP (Çalışan Payı)", shares: 100000, color: "bg-slate-600" }
    ]);
    const [preMoneyValuation, setPreMoneyValuation] = useState(4000000);
    const [investmentAmount, setInvestmentAmount] = useState(1000000);

    // Breakeven State
    const [fixedCosts, setFixedCosts] = useState(50000);
    const [unitPrice, setUnitPrice] = useState(100);
    const [unitCost, setUnitCost] = useState(40);

    // Calculate advanced runway
    const calculateAdvancedRunway = () => {
        let cash = cashOnHand;
        let revenue = monthlyRevenue;
        let month = 0;
        const maxMonths = 60; // Safety limit

        while (cash > 0 && month < maxMonths) {
            const netBurn = burnRate - revenue;
            cash -= netBurn;
            revenue *= (1 + growthRate / 100);
            month++;

            if (netBurn <= 0) return { months: Infinity, profitable: true };
        }

        return { months: month, profitable: false };
    };

    const runwayResult = calculateAdvancedRunway();

    // Calculate total shares
    const totalShares = shareholders.reduce((sum, sh) => sum + sh.shares, 0);

    // Simulate investment round
    const simulateInvestment = () => {
        const postMoneyValuation = preMoneyValuation + investmentAmount;
        const newInvestorShares = (investmentAmount / postMoneyValuation) * (totalShares / (1 - investmentAmount / postMoneyValuation));
        const newTotalShares = totalShares + newInvestorShares;

        const updatedShareholders = shareholders.map(sh => ({
            ...sh,
            shares: sh.shares // Existing shares stay the same, but % will dilute
        }));

        updatedShareholders.push({
            name: "Yeni Yatırımcı",
            shares: newInvestorShares,
            color: "bg-violet-500"
        });

        setShareholders(updatedShareholders);
        alert(`Yatırım tamamlandı! Yeni yatırımcı ${((newInvestorShares / newTotalShares) * 100).toFixed(2)}% hisse aldı.`);
    };

    // Calculate breakeven
    const contributionMargin = unitPrice - unitCost;
    const breakeven = contributionMargin > 0 ? Math.ceil(fixedCosts / contributionMargin) : 0;

    return (
        <DashboardLayout>
            <div className="space-y-10 animate-in fade-in slide-in-from-right-8 duration-500">
                <div>
                    <h2 className="text-4xl font-black text-white tracking-tighter mb-2 uppercase">Girişimci Toolseti</h2>
                    <p className="text-slate-400 text-lg font-medium">Finansal projeksiyonlar ve runway yönetimi.</p>
                </div>

                {/* Advanced Runway Calculator */}
                <div className="bg-slate-900 border border-slate-800 p-12 rounded-[3.5rem] shadow-2xl">
                    <div className="flex items-center gap-4 mb-12 text-cyan-400">
                        <div className="p-4 bg-cyan-500/10 rounded-3xl border border-cyan-500/20"><Calculator size={32} /></div>
                        <div>
                            <h3 className="font-black text-white text-xl uppercase tracking-tighter">Gelişmiş Runway Hesaplayıcı</h3>
                            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">Gelir ve Büyüme Dahil</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                        <div>
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4 block">Mevcut Nakit (USD)</label>
                            <input
                                type="number"
                                value={cashOnHand}
                                onChange={(e) => setCashOnHand(Number(e.target.value))}
                                className="w-full bg-slate-950 border border-slate-800 p-6 rounded-3xl text-2xl font-black text-white outline-none focus:border-cyan-500 transition-colors"
                            />
                        </div>
                        <div>
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4 block">Aylık Gider (USD)</label>
                            <input
                                type="number"
                                value={burnRate}
                                onChange={(e) => setBurnRate(Number(e.target.value))}
                                className="w-full bg-slate-950 border border-slate-800 p-6 rounded-3xl text-2xl font-black text-rose-500 outline-none focus:border-rose-500 transition-colors"
                            />
                        </div>
                        <div>
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4 block">Aylık Gelir (USD)</label>
                            <input
                                type="number"
                                value={monthlyRevenue}
                                onChange={(e) => setMonthlyRevenue(Number(e.target.value))}
                                className="w-full bg-slate-950 border border-slate-800 p-6 rounded-3xl text-2xl font-black text-emerald-500 outline-none focus:border-emerald-500 transition-colors"
                            />
                        </div>
                        <div>
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4 block">Aylık Büyüme (%)</label>
                            <input
                                type="number"
                                value={growthRate}
                                onChange={(e) => setGrowthRate(Number(e.target.value))}
                                className="w-full bg-slate-950 border border-slate-800 p-6 rounded-3xl text-2xl font-black text-violet-500 outline-none focus:border-violet-500 transition-colors"
                            />
                        </div>
                    </div>

                    <div className="pt-10 border-t border-slate-800/50">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Tahmini Runway</p>
                                {runwayResult.profitable ? (
                                    <div>
                                        <p className="text-6xl font-black text-emerald-500 mb-2">∞</p>
                                        <p className="text-sm text-emerald-400 font-bold">Karlı Duruma Geçildi!</p>
                                    </div>
                                ) : (
                                    <div>
                                        <p className={`text-6xl font-black ${runwayResult.months < 6 ? 'text-rose-500' : runwayResult.months < 12 ? 'text-amber-500' : 'text-emerald-500'}`}>
                                            {runwayResult.months} Ay
                                        </p>
                                        <div className={`inline-block mt-4 px-4 py-2 rounded-2xl font-black text-[10px] uppercase tracking-widest ${runwayResult.months < 6 ? 'bg-rose-500/10 text-rose-500' : runwayResult.months < 12 ? 'bg-amber-500/10 text-amber-500' : 'bg-emerald-500/10 text-emerald-500'}`}>
                                            {runwayResult.months < 6 ? "KRİTİK_DÜZEY" : runwayResult.months < 12 ? "DİKKAT" : "GÜVENLİ_ALAN"}
                                        </div>
                                    </div>
                                )}
                            </div>
                            <div className="bg-slate-950/50 p-6 rounded-3xl border border-slate-800">
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Aylık Net Burn</p>
                                <p className={`text-3xl font-black ${burnRate - monthlyRevenue > 0 ? 'text-rose-500' : 'text-emerald-500'}`}>
                                    ${(burnRate - monthlyRevenue).toLocaleString()}
                                </p>
                                <p className="text-xs text-slate-500 mt-2">Gider - Gelir</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Dynamic Cap Table */}
                    <div className="bg-slate-900 border border-slate-800 p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-5"><PieChart size={160} /></div>
                        <div className="flex items-center gap-4 mb-12 text-violet-400">
                            <div className="p-4 bg-violet-500/10 rounded-3xl border border-violet-500/20"><PieChart size={32} /></div>
                            <div>
                                <h3 className="font-black text-white text-xl uppercase tracking-tighter">Dinamik Cap Table</h3>
                                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">Hisse Dağılım Simülasyonu</p>
                            </div>
                        </div>

                        <div className="space-y-4 mb-8">
                            {shareholders.map((sh, i) => {
                                const percentage = (sh.shares / shareholders.reduce((sum, s) => sum + s.shares, 0)) * 100;
                                return (
                                    <div key={i} className="flex items-center justify-between p-5 bg-slate-950/50 rounded-2xl border border-slate-800">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-3 h-3 rounded-full ${sh.color}`}></div>
                                            <span className="text-sm font-bold text-slate-300">{sh.name}</span>
                                        </div>
                                        <span className="font-black text-white">% {percentage.toFixed(2)}</span>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="pt-8 border-t border-slate-800/50 space-y-4">
                            <div>
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 block">Pre-Money Değerleme ($)</label>
                                <input
                                    type="number"
                                    value={preMoneyValuation}
                                    onChange={(e) => setPreMoneyValuation(Number(e.target.value))}
                                    className="w-full bg-slate-950 border border-slate-800 p-4 rounded-2xl text-lg font-black text-white outline-none focus:border-violet-500 transition-colors"
                                />
                            </div>
                            <div>
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 block">Yatırım Tutarı ($)</label>
                                <input
                                    type="number"
                                    value={investmentAmount}
                                    onChange={(e) => setInvestmentAmount(Number(e.target.value))}
                                    className="w-full bg-slate-950 border border-slate-800 p-4 rounded-2xl text-lg font-black text-white outline-none focus:border-violet-500 transition-colors"
                                />
                            </div>
                            <button
                                onClick={simulateInvestment}
                                className="w-full mt-4 bg-violet-600 hover:bg-violet-500 text-white py-5 rounded-[2rem] text-xs font-black uppercase tracking-widest transition-all"
                            >
                                Yatırım Turu Simüle Et
                            </button>
                        </div>
                    </div>

                    {/* Breakeven Analysis */}
                    <div className="bg-slate-900 border border-slate-800 p-12 rounded-[3.5rem] shadow-2xl">
                        <div className="flex items-center gap-4 mb-12 text-amber-400">
                            <div className="p-4 bg-amber-500/10 rounded-3xl border border-amber-500/20"><Target size={32} /></div>
                            <div>
                                <h3 className="font-black text-white text-xl uppercase tracking-tighter">Başabaş Analizi</h3>
                                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">Breakeven Point</p>
                            </div>
                        </div>

                        <div className="space-y-6 mb-10">
                            <div>
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4 block">Sabit Giderler (Aylık, $)</label>
                                <input
                                    type="number"
                                    value={fixedCosts}
                                    onChange={(e) => setFixedCosts(Number(e.target.value))}
                                    className="w-full bg-slate-950 border border-slate-800 p-6 rounded-3xl text-2xl font-black text-white outline-none focus:border-amber-500 transition-colors"
                                />
                            </div>
                            <div>
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4 block">Birim Satış Fiyatı ($)</label>
                                <input
                                    type="number"
                                    value={unitPrice}
                                    onChange={(e) => setUnitPrice(Number(e.target.value))}
                                    className="w-full bg-slate-950 border border-slate-800 p-6 rounded-3xl text-2xl font-black text-emerald-500 outline-none focus:border-emerald-500 transition-colors"
                                />
                            </div>
                            <div>
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4 block">Birim Değişken Maliyet ($)</label>
                                <input
                                    type="number"
                                    value={unitCost}
                                    onChange={(e) => setUnitCost(Number(e.target.value))}
                                    className="w-full bg-slate-950 border border-slate-800 p-6 rounded-3xl text-2xl font-black text-rose-500 outline-none focus:border-rose-500 transition-colors"
                                />
                            </div>
                        </div>

                        <div className="pt-10 border-t border-slate-800/50 text-center">
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Başabaş Satış Miktarı</p>
                            {contributionMargin > 0 ? (
                                <>
                                    <p className="text-6xl font-black text-amber-400 mb-4">{breakeven}</p>
                                    <p className="text-sm text-slate-400">Birim / Ay</p>
                                    <div className="mt-6 p-4 bg-slate-950/50 rounded-2xl border border-slate-800">
                                        <p className="text-xs text-slate-500 mb-2">Katkı Marjı (Birim Başı)</p>
                                        <p className="text-2xl font-black text-white">${contributionMargin}</p>
                                    </div>
                                </>
                            ) : (
                                <p className="text-rose-500 font-bold">Birim fiyat, maliyetten yüksek olmalı!</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};
