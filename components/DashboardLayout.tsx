import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Briefcase,
    Globe,
    FileText,
    Settings,
    Plus,
    Rocket,
    Sparkles,
    LogOut,
    Calculator
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/djangoApi';

type TabType = 'dashboard' | 'portfolio' | 'tools' | 'market' | 'reports' | 'settings';

const SidebarItem: React.FC<{
    icon: React.ReactNode;
    label: string;
    active?: boolean;
    tag?: string;
    onClick?: () => void;
}> = ({ icon, label, active, tag, onClick }) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center justify-between px-4 py-3.5 cursor-pointer transition-all duration-300 rounded-xl group ${active ? 'bg-cyan-500/10 text-cyan-400 shadow-[inset_0_0_12px_rgba(6,182,212,0.1)]' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'}`}
    >
        <div className="flex items-center gap-3">
            <div className={`transition-transform duration-300 ${active ? 'scale-110' : 'group-hover:scale-110'}`}>
                {icon}
            </div>
            <span className="font-semibold text-sm tracking-tight">{label}</span>
        </div>
        {tag && (
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${active ? 'bg-cyan-600/20 border-cyan-500/30 text-cyan-400' : 'bg-slate-800 border-slate-700 text-slate-500'}`}>
                {tag}
            </span>
        )}
    </button>
);

interface DashboardLayoutProps {
    children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [activeTab, setActiveTab] = useState<TabType>('dashboard');
    const [savedCount, setSavedCount] = useState(0);

    useEffect(() => {
        const path = location.pathname.split('/')[1]?.toLowerCase();
        const validTabs: TabType[] = ['dashboard', 'portfolio', 'tools', 'market', 'reports', 'settings'];
        if (path && validTabs.includes(path as TabType)) {
            setActiveTab(path as TabType);
        } else {
            setActiveTab('dashboard');
        }
    }, [location]);

    useEffect(() => {
        if (user) {
            api.getAnalyses()
                .then(analyses => setSavedCount(analyses.length))
                .catch(console.error);
        }
    }, [user]);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const handleNewAnalysis = () => {
        navigate('/dashboard');
        // You might want to implement a way to reset the dashboard state here if needed,
        // but for now, navigating to /dashboard is sufficient.
        window.location.href = '/dashboard'; // Force reload to clear state if necessary, or just navigate
    };

    if (!user) return null;

    return (
        <div className="flex h-screen bg-[#020617] text-slate-200 overflow-hidden">
            {/* Sidebar */}
            <aside className="w-80 border-r border-slate-800/60 flex flex-col bg-[#020617] no-print z-20 shrink-0">
                <div className="p-10 flex items-center gap-5">
                    <img src="/Investra.jpg" alt="Investra Logo" className="w-12 h-12 object-contain" />
                    <div>
                        <h1 className="font-black text-2xl leading-none uppercase tracking-tighter text-white">Investra</h1>
                        <p className="text-[10px] text-cyan-500 uppercase tracking-[0.4em] font-black mt-1">Scale Core</p>
                    </div>
                </div>

                <nav className="flex-1 mt-4 px-6 space-y-2 overflow-y-auto">
                    <SidebarItem icon={<LayoutDashboard size={22} />} label="Venture Hub" active={activeTab === 'dashboard'} onClick={() => navigate('/dashboard')} />
                    <SidebarItem icon={<Calculator size={22} />} label="Finansal Araçlar" active={activeTab === 'tools'} onClick={() => navigate('/tools')} />
                    <SidebarItem icon={<Briefcase size={22} />} label="Portföy" tag={`${savedCount}`} active={activeTab === 'portfolio'} onClick={() => navigate('/portfolio')} />
                    <SidebarItem icon={<Globe size={22} />} label="Pazar İstihbaratı" active={activeTab === 'market'} onClick={() => navigate('/market')} />
                    <SidebarItem icon={<FileText size={22} />} label="Raporlar" active={activeTab === 'reports'} onClick={() => navigate('/reports')} />
                    <SidebarItem icon={<Settings size={22} />} label="Ayarlar" active={activeTab === 'settings'} onClick={() => navigate('/settings')} />
                </nav>

                <div className="p-10 border-t border-slate-800/40 bg-slate-900/20 space-y-4">
                    <button onClick={handleNewAnalysis} className="w-full bg-white hover:bg-slate-100 text-slate-950 py-4.5 rounded-2xl flex items-center justify-center gap-3 transition-all duration-300 shadow-2xl font-black text-xs uppercase tracking-widest transform active:scale-95 group">
                        <Plus size={20} strokeWidth={3} className="group-hover:rotate-90 transition-transform" /> Yeni Analiz
                    </button>
                    <button onClick={handleLogout} className="w-full text-slate-500 hover:text-white py-2 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest transition-colors">
                        <LogOut size={16} /> Çıkış Yap
                    </button>
                </div>
            </aside>

            <main className="flex-1 flex flex-col overflow-hidden relative">
                <header className="h-24 border-b border-slate-800/60 flex items-center justify-between px-12 bg-[#020617]/70 backdrop-blur-2xl sticky top-0 z-10 no-print">
                    <div className="flex items-center gap-6 w-2/5 text-slate-500">
                    </div>
                    <div className="flex items-center gap-8">
                        <div className="hidden lg:flex items-center gap-3 bg-slate-900 px-6 py-3 rounded-2xl border border-slate-800/60 shadow-inner">
                            <Sparkles size={18} className="text-cyan-500" />
                            <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">GEMINI PRO 3.0 PREVIEW</span>
                        </div>
                        <div className="flex items-center gap-5 pl-8 border-l border-slate-800/60">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-black text-white uppercase tracking-tight">{user.first_name || user.username || user.email}</p>
                                <p className="text-[10px] text-cyan-500 font-black tracking-widest uppercase">Admin</p>
                            </div>
                            <div className="w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center overflow-hidden border-2 border-slate-700/60 cursor-pointer shadow-2xl transform hover:scale-105 transition-all">
                                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}&backgroundColor=06b6d4`} alt="Avatar" />
                            </div>
                        </div>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto bg-[#020617] relative">
                    <div className="absolute inset-0 opacity-[0.02] pointer-events-none select-none overflow-hidden no-print">
                        <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>
                    </div>
                    <div className="max-w-7xl mx-auto px-6 md:px-12 pt-12 relative z-10">
                        {children}
                    </div>
                </div>
            </main>
        </div>
    );
};
