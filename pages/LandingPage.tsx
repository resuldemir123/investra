import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Rocket,
    TrendingUp,
    ShieldCheck,
    Zap,
    ArrowRight,
    Globe,
    BarChart3,
    ChevronRight,
    Activity,
    Sparkles,
    Star
} from 'lucide-react';

export const LandingPage: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 text-white overflow-x-hidden relative">
            {/* Animated background elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-1/2 -left-1/4 w-[800px] h-[800px] bg-gradient-to-br from-cyan-500/20 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDuration: '8s' }}></div>
                <div className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] bg-gradient-to-bl from-violet-500/20 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDuration: '10s', animationDelay: '2s' }}></div>
                <div className="absolute -bottom-1/4 left-1/3 w-[700px] h-[700px] bg-gradient-to-tr from-fuchsia-500/15 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDuration: '12s', animationDelay: '4s' }}></div>
            </div>

            {/* Navbar with glassmorphism */}
            <nav className="fixed top-0 w-full z-50 backdrop-blur-2xl bg-slate-950/30 border-b border-white/5">
                <div className="max-w-7xl mx-auto px-8 h-24 flex items-center justify-between">
                    <div className="flex items-center gap-4 group cursor-pointer">
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-violet-600 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
                            <div className="relative bg-gradient-to-br from-cyan-500 to-violet-600 p-3 rounded-2xl shadow-2xl transform group-hover:rotate-12 transition-transform duration-300">
                                <Rocket size={28} className="text-white" strokeWidth={2.5} />
                            </div>
                        </div>
                        <span className="text-2xl font-bold tracking-tight" style={{ fontFamily: '"Playfair Display", serif' }}>
                            Investra
                        </span>
                    </div>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => navigate('/login')}
                            className="relative group overflow-hidden px-8 py-3.5 rounded-xl font-semibold tracking-wide transition-all duration-300"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
                            <span className="relative z-10 text-white flex items-center gap-2">
                                Giriş Yap
                                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </span>
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-56 pb-40 px-8">
                <div className="max-w-7xl mx-auto text-center relative z-10">
                    {/* Floating badge */}
                    <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 mb-12 group hover:bg-white/10 transition-all duration-500 cursor-default">
                        <div className="relative">
                            <div className="absolute inset-0 bg-emerald-400 rounded-full blur-md animate-pulse"></div>
                            <div className="relative w-3 h-3 rounded-full bg-emerald-400"></div>
                        </div>
                        <Sparkles size={18} className="text-emerald-400" />
                        <span className="text-sm font-semibold tracking-wide text-emerald-400">Yapay Zeka Destekli Analiz</span>
                    </div>

                    {/* Main heading with staggered animation */}
                    <h1 className="text-7xl md:text-8xl lg:text-9xl font-black tracking-tight mb-8 leading-[0.95]" style={{ fontFamily: '"Playfair Display", serif' }}>
                        <div className="animate-[fadeInUp_0.8s_ease-out]">
                            Girişimciliğin
                        </div>
                        <div className="animate-[fadeInUp_0.8s_ease-out_0.2s_both]">
                            <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-violet-400 to-fuchsia-400 relative">
                                Yeni Boyutu
                                <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 via-violet-500/20 to-fuchsia-500/20 blur-3xl -z-10"></div>
                            </span>
                        </div>
                    </h1>

                    <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-16 font-light leading-relaxed animate-[fadeInUp_0.8s_ease-out_0.4s_both]" style={{ fontFamily: '"Inter", sans-serif' }}>
                        Girişiminizi scale etmek için ihtiyaç duyduğunuz finansal öngörüleri,
                        pazar istihbaratını ve stratejik yol haritasını tek bir platformda sunar.
                    </p>

                    {/* CTA buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-[fadeInUp_0.8s_ease-out_0.6s_both]">
                        <button
                            onClick={() => navigate('/login')}
                            className="group relative px-12 py-5 rounded-2xl font-bold text-lg overflow-hidden shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 hover:scale-105"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-violet-600"></div>
                            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-violet-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <span className="relative z-10 flex items-center gap-3 text-white">
                                Hemen Başla
                                <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                            </span>
                        </button>
                        <button className="px-12 py-5 rounded-2xl font-bold text-lg bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 flex items-center gap-3">
                            <Star size={20} />
                            Demo İzle
                        </button>
                    </div>

                    {/* Floating stats */}
                    <div className="mt-24 flex flex-wrap items-center justify-center gap-8 animate-[fadeInUp_0.8s_ease-out_0.8s_both]">
                        {[
                            { label: 'Aktif Kullanıcı', value: '10K+' },
                            { label: 'Analiz Tamamlandı', value: '50K+' },
                            { label: 'Başarı Oranı', value: '%94' }
                        ].map((stat, i) => (
                            <div key={i} className="px-8 py-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 transition-all duration-300 cursor-default group">
                                <div className="text-3xl font-bold text-white mb-1 group-hover:scale-110 transition-transform">{stat.value}</div>
                                <div className="text-sm text-slate-400 font-medium">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-32 px-8 relative">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-20">
                        <h2 className="text-5xl md:text-6xl font-black mb-6 tracking-tight" style={{ fontFamily: '"Playfair Display", serif' }}>
                            Güçlü Özellikler
                        </h2>
                        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                            Girişiminizi bir sonraki seviyeye taşıyacak araçlar
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <Zap size={40} className="text-amber-400" strokeWidth={2} />,
                                title: "Hızlı Analiz",
                                desc: "Girişim fikrinizi saniyeler içinde analiz edin ve 360 derece kapsamlı rapor alın.",
                                gradient: "from-amber-500/10 to-orange-500/10"
                            },
                            {
                                icon: <BarChart3 size={40} className="text-cyan-400" strokeWidth={2} />,
                                title: "Finansal Projeksiyon",
                                desc: "Runway, burn rate ve değerleme tahminleri ile finansal geleceğinizi planlayın.",
                                gradient: "from-cyan-500/10 to-blue-500/10"
                            },
                            {
                                icon: <Globe size={40} className="text-violet-400" strokeWidth={2} />,
                                title: "Global İstihbarat",
                                desc: "Dünya genelindeki pazar trendlerini ve yatırımcı beklentilerini takip edin.",
                                gradient: "from-violet-500/10 to-fuchsia-500/10"
                            }
                        ].map((feature, i) => (
                            <div
                                key={i}
                                className="group relative p-10 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-500 hover:transform hover:-translate-y-2 cursor-default overflow-hidden"
                            >
                                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

                                <div className="relative z-10">
                                    <div className="mb-8 w-20 h-20 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                                        {feature.icon}
                                    </div>
                                    <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: '"Playfair Display", serif' }}>
                                        {feature.title}
                                    </h3>
                                    <p className="text-slate-400 leading-relaxed text-lg">
                                        {feature.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section with Glass Card */}
            <section className="py-32 px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="relative rounded-[3rem] p-12 md:p-20 overflow-hidden bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-2xl border border-white/10">
                        {/* Decorative background */}
                        <div className="absolute top-0 right-0 w-1/2 h-full opacity-5">
                            <Activity size={400} className="absolute top-1/2 right-0 transform -translate-y-1/2" />
                        </div>

                        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <h2 className="text-5xl md:text-6xl font-black mb-8 tracking-tight leading-tight" style={{ fontFamily: '"Playfair Display", serif' }}>
                                    Veriye Dayalı<br />Kararlar Alın
                                </h2>
                                <p className="text-slate-300 text-xl mb-12 leading-relaxed">
                                    Investra, binlerce veri noktasını analiz ederek size en doğru stratejik yönlendirmeyi sunar.
                                </p>
                                <div className="space-y-6">
                                    {[
                                        "Yapay Zeka Destekli SWOT Analizi",
                                        "Otomatik Yatırımcı Sunumu Oluşturma",
                                        "Rakip ve Pazar Analizi"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-5 group cursor-default">
                                            <div className="relative">
                                                <div className="absolute inset-0 bg-cyan-400 rounded-xl blur-md opacity-50 group-hover:opacity-100 transition-opacity"></div>
                                                <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 border border-cyan-400/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                                                    <ShieldCheck size={20} className="text-cyan-400" strokeWidth={2.5} />
                                                </div>
                                            </div>
                                            <span className="text-lg font-semibold text-white">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="col-span-2 p-10 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10 text-center hover:scale-105 transition-transform duration-300 cursor-default">
                                    <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-400 mb-3">
                                        %94
                                    </div>
                                    <p className="text-sm uppercase tracking-widest text-slate-400 font-bold">Doğruluk Oranı</p>
                                </div>
                                <div className="p-10 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10 text-center hover:scale-105 transition-transform duration-300 cursor-default">
                                    <div className="text-5xl font-black text-white mb-3">50+</div>
                                    <p className="text-xs uppercase tracking-widest text-slate-400 font-bold">Metrik</p>
                                </div>
                                <div className="p-10 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10 text-center hover:scale-105 transition-transform duration-300 cursor-default">
                                    <div className="text-5xl font-black text-white mb-3">24/7</div>
                                    <p className="text-xs uppercase tracking-widest text-slate-400 font-bold">Destek</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-16 px-8 border-t border-white/5 backdrop-blur-xl relative">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-xl bg-gradient-to-br from-cyan-500 to-violet-600">
                                <Rocket size={20} className="text-white" />
                            </div>
                            <span className="text-lg font-bold" style={{ fontFamily: '"Playfair Display", serif' }}>
                                Investra
                            </span>
                        </div>
                        <p className="text-sm text-slate-500">
                            © 2026 Investra Corporation. Tüm hakları saklıdır.
                        </p>
                    </div>
                </div>
            </footer>

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Inter:wght@300;400;600;700&display=swap');
                
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                * {
                    -webkit-font-smoothing: antialiased;
                    -moz-osx-font-smoothing: grayscale;
                }
            `}</style>
        </div>
    );
};