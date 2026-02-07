import React, { useState } from 'react';
import { Target, Database, Sparkles, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { DashboardLayout } from '../components/DashboardLayout';
import { useNavigate } from 'react-router-dom';

export const Settings: React.FC = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isInvestorMode, setIsInvestorMode] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    if (!user) return null;

    return (
        <DashboardLayout>
            <div className="space-y-10 animate-in fade-in slide-in-from-right-8 duration-500">
                <div>
                    <h2 className="text-4xl font-black text-white tracking-tighter mb-2 uppercase">Profil ve Ayarlar</h2>
                    <p className="text-slate-400 text-lg font-medium">Hesap detayları ve uygulama tercihleri.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Profile Card */}
                    <div className="md:col-span-1 bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] flex flex-col items-center text-center shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 w-full h-32 bg-gradient-to-b from-cyan-600/20 to-transparent"></div>
                        <div className="w-32 h-32 rounded-3xl bg-slate-800 flex items-center justify-center overflow-hidden border-4 border-slate-700/60 shadow-2xl mb-6 relative z-10">
                            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}&backgroundColor=06b6d4`} alt="Avatar" className="w-full h-full object-cover" />
                        </div>
                        <h3 className="text-xl font-black text-white uppercase tracking-tight mb-1">{user.first_name || user.username || 'Girişimci'}</h3>
                        <p className="text-xs text-cyan-500 font-black uppercase tracking-widest mb-6">Investra Üyesi</p>

                        <div className="w-full space-y-4">
                            <div className="bg-slate-950/50 p-4 rounded-2xl border border-slate-800/50">
                                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">E-posta</p>
                                <p className="text-sm font-semibold text-white truncate">{user.email}</p>
                            </div>
                            <div className="bg-slate-950/50 p-4 rounded-2xl border border-slate-800/50">
                                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Üyelik Tipi</p>
                                <div className="flex items-center justify-center gap-2">
                                    <Sparkles size={14} className="text-amber-400" />
                                    <p className="text-sm font-black text-amber-400 uppercase">Premium</p>
                                </div>
                            </div>
                            <button onClick={handleLogout} className="w-full bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 py-4 rounded-2xl text-xs font-black uppercase tracking-widest border border-rose-500/20 transition-all flex items-center justify-center gap-2">
                                <LogOut size={16} /> Oturumu Kapat
                            </button>
                        </div>
                    </div>

                    {/* Settings Controls */}
                    <div className="md:col-span-2 space-y-6">
                        <div className="bg-slate-900 border border-slate-800 p-10 rounded-[2.5rem]">
                            <h3 className="text-xl font-black text-white uppercase tracking-tight mb-8">Tercihler</h3>
                            <div className="space-y-8">
                                <div className="flex items-center justify-between pb-8 border-b border-slate-800">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-500"><Target size={24} /></div>
                                        <div>
                                            <p className="text-white font-bold">Gelişmiş Yatırımcı Modu</p>
                                            <p className="text-xs text-slate-500 mt-1">Analiz çıktılarını daha agresif bir finansal perspektifle yapılandırır.</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => setIsInvestorMode(!isInvestorMode)}
                                        className={`w-14 h-8 rounded-full transition-colors relative ${isInvestorMode ? 'bg-cyan-500' : 'bg-slate-800'}`}
                                    >
                                        <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${isInvestorMode ? 'left-7' : 'left-1'}`}></div>
                                    </button>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-violet-500/10 rounded-xl text-violet-500"><Database size={24} /></div>
                                        <div>
                                            <p className="text-white font-bold">Veri Senkronizasyonu</p>
                                            <p className="text-xs text-slate-500 mt-1">Analiz geçmişini bulutta güvenli sakla.</p>
                                        </div>
                                    </div>
                                    <span className="text-[10px] font-black bg-emerald-500/10 text-emerald-500 px-3 py-1 rounded-full uppercase tracking-widest border border-emerald-500/20 flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div> Aktif
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};
