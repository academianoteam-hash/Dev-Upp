import React, { useEffect, useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

const translations = {
    ar: {
        dir: 'rtl',
        pageTitle: 'Dev up academy | صناعة قادة التكنولوجيا',
        metaDesc: 'أكاديمية Dev up لتعليم البرمجة والتكنولوجيا للأطفال والشباب بأحدث المناهج العالمية',
        heroBadge: 'مستقبل طفلك يبدأ من هنا',
        heroTitle1: 'صناعة',
        heroTitleGradient: 'قادة التكنولوجيا',
        heroTitle2: 'القادمين',
        heroLead: 'نحن لسنا مجرد أكاديمية — نحن بيئة تعليمية متكاملة تهدف لتحويل الخيال إلى واقع ملموس من خلال البرمجة والإبداع. نؤهل طفلك ليس فقط لاستخدام التكنولوجيا، بل لصناعتها.',
        btnPrimary: 'احجز مقعدك الآن',
        btnGhost: 'تحدث مع مستشار تعليمي',
        trustGrad: 'خريج',
        trustRate: 'تقييم',
        trustHours: 'ساعة تدريبية',
        featBadge: 'مميزاتنا',
        featTitle: 'لماذا يختارنا',
        featTitleGrad: 'الآباء؟',
        featSub: 'نقدم تجربة تعليمية فريدة تركز على الطالب أولاً وتدمج بين المتعة والتعلم الاحترافي',
        features: [
            { icon: 'fa-laptop-code', title: 'مناهج عالمية', desc: 'نستخدم أحدث المناهج المتبعة في كبرى الشركات التقنية العالمية.', color: '#3b82f6', bg: 'rgba(59,130,246,0.1)' },
            { icon: 'fa-chalkboard-teacher', title: 'مدربون خبراء', desc: 'نخبة من المبرمجين المتخصصين في تعليم الأطفال والشباب.', color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)' },
            { icon: 'fa-project-diagram', title: 'تعلم بالمشاريع', desc: 'كل طالب يتعلم من خلال بناء مشاريع حقيقية يمكنه عرضها للعالم.', color: '#10b981', bg: 'rgba(16,185,129,0.1)' },
            { icon: 'fa-certificate', title: 'شهادات معتمدة', desc: 'يحصل الطالب على شهادة معتمدة عند إتمام كل مستوى تدريبي.', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
        ],
        statsBadge: 'إحصائياتنا',
        stats: [
            { num: '+5,000', label: 'خريج متميز', icon: 'fa-user-graduate' },
            { num: '+10,000', label: 'ساعة تدريبية', icon: 'fa-clock' },
            { num: '+5,000', label: 'أب وأم سعداء', icon: 'fa-heart' },
            { num: '4.9/5', label: 'تقييم الطلاب', icon: 'fa-star' },
        ],
        ctaTitle: 'هل أنت مستعد لتغيير مستقبل طفلك؟',
        ctaSub: 'انضم إلى أكثر من 5,000 طالب يتعلمون البرمجة معنا اليوم',
        ctaBtn: 'ابدأ رحلتك الآن',
    },
    en: {
        dir: 'ltr',
        pageTitle: 'Dev up academy | Shaping Future Tech Leaders',
        metaDesc: 'Dev up academy teaches coding and technology to kids and youth using world-class curricula.',
        heroBadge: "Your child's future starts here",
        heroTitle1: 'Building',
        heroTitleGradient: 'Future Tech Leaders',
        heroTitle2: 'of Tomorrow',
        heroLead: "We are more than an academy — we are a complete learning ecosystem that turns imagination into reality through coding and creativity. We don't just teach technology — we teach kids to build it.",
        btnPrimary: 'Book Your Seat Now',
        btnGhost: 'Talk to an Advisor',
        trustGrad: 'Graduates',
        trustRate: 'Rating',
        trustHours: 'Training Hours',
        featBadge: 'Why Us',
        featTitle: 'Why',
        featTitleGrad: 'Parents Choose Us',
        featSub: 'A unique learning experience that puts the student first — blending fun with professional education.',
        features: [
            { icon: 'fa-laptop-code', title: 'World-Class Curriculum', desc: 'We use the latest methods from top tech companies worldwide.', color: '#3b82f6', bg: 'rgba(59,130,246,0.1)' },
            { icon: 'fa-chalkboard-teacher', title: 'Expert Instructors', desc: 'A team of professional developers who specialize in teaching kids.', color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)' },
            { icon: 'fa-project-diagram', title: 'Project-Based Learning', desc: 'Every student builds real projects they can showcase to the world.', color: '#10b981', bg: 'rgba(16,185,129,0.1)' },
            { icon: 'fa-certificate', title: 'Accredited Certificates', desc: 'Students receive an accredited certificate upon completing each level.', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
        ],
        statsBadge: 'Our Numbers',
        stats: [
            { num: '+5,000', label: 'Graduates', icon: 'fa-user-graduate' },
            { num: '+10,000', label: 'Training Hours', icon: 'fa-clock' },
            { num: '+5,000', label: 'Happy Parents', icon: 'fa-heart' },
            { num: '4.9/5', label: 'Student Rating', icon: 'fa-star' },
        ],
        ctaTitle: "Ready to transform your child's future?",
        ctaSub: 'Join over 5,000 students learning to code with us today.',
        ctaBtn: 'Start Your Journey',
    },
};

export default function Welcome() {
    const { auth } = usePage().props;
    const user = auth?.user;
    const Layout = user ? AuthenticatedLayout : GuestLayout;

    const [lang, setLang] = useState('ar');
    const [theme, setTheme] = useState('dark');
    const t = translations[lang];

    useEffect(() => {
        if (window.AOS) {
            window.AOS.init({ duration: 900, once: true, offset: 80 });
        }
    }, []);

    return (
        <Layout>
            <Head>
                <title>{t.pageTitle}</title>
                <meta name="description" content={t.metaDesc} />
            </Head>

            <div className={`w-landing w-${theme}`} dir={t.dir}>

                {/* ── Floating Controls ── */}
                <div className="w-controls">
                    <button className="w-ctrl-btn" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')} title="Switch Language">
                        {lang === 'ar' ? 'EN' : 'ع'}
                    </button>
                    <button className="w-ctrl-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} title="Toggle Theme">
                        <i className={`fas fa-${theme === 'dark' ? 'sun' : 'moon'}`}></i>
                    </button>
                </div>

                {/* ══════════════════════════════════════════
                    HERO SECTION
                    ══════════════════════════════════════════ */}
                <section className="w-hero">
                    {/* Ambient Blobs */}
                    <div className="w-blob w-blob-1"></div>
                    <div className="w-blob w-blob-2"></div>
                    <div className="w-blob w-blob-3"></div>
                    {/* Grid overlay */}
                    <div className="w-hero-grid"></div>

                    <div className="container position-relative" style={{ zIndex: 2 }}>
                        <div className="row align-items-center" style={{ minHeight: '88vh', paddingTop: '80px', paddingBottom: '80px' }}>

                            {/* Text Column */}
                            <div className={`col-lg-7 text-center order-2 order-lg-1 ${lang === 'ar' ? 'text-lg-end' : 'text-lg-start'}`} data-aos="fade-left">
                                <div className="w-hero-badge mb-4">
                                    <i className="fas fa-rocket"></i>
                                    <span>{t.heroBadge}</span>
                                </div>

                                <h1 className="w-hero-title mb-4">
                                    {t.heroTitle1}{' '}
                                    <span className="w-title-gradient">{t.heroTitleGradient}</span>
                                    <br />{t.heroTitle2}
                                </h1>

                                <p className="w-hero-lead mb-5">{t.heroLead}</p>

                                <div className={`d-flex flex-wrap gap-3 justify-content-center ${lang === 'ar' ? 'justify-content-lg-start flex-row-reverse' : 'justify-content-lg-start'}`}>
                                    <Link href="/help" className="w-btn-primary">
                                        {t.btnPrimary}
                                        <i className={`fas fa-chevron-${lang === 'ar' ? 'left' : 'right'}`}></i>
                                    </Link>
                                    <Link href="/help" className="w-btn-ghost">
                                        {t.btnGhost}
                                    </Link>
                                </div>

                                {/* Trust Bar */}
                                <div className="w-trust-bar mt-5">
                                    <div className="w-trust-item">
                                        <span className="w-trust-num">+5000</span>
                                        <span className="w-trust-label">{t.trustGrad}</span>
                                    </div>
                                    <div className="w-trust-divider"></div>
                                    <div className="w-trust-item">
                                        <span className="w-trust-num">4.9★</span>
                                        <span className="w-trust-label">{t.trustRate}</span>
                                    </div>
                                    <div className="w-trust-divider"></div>
                                    <div className="w-trust-item">
                                        <span className="w-trust-num">+10K</span>
                                        <span className="w-trust-label">{t.trustHours}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Visual Column */}
                            <div className="col-lg-5 order-1 order-lg-2 d-flex justify-content-center mb-5 mb-lg-0" data-aos="zoom-in" data-aos-delay="200">
                                <div className="w-hero-visual">
                                    {/* Main glow ring */}
                                    <div className="w-visual-ring"></div>
                                    {/* Logo card */}
                                    <div className="w-visual-main">
                                        <img src="/img/dev_up_logo.png" alt="Dev up academy" className="w-visual-logo" />
                                    </div>
                                    {/* Floating chips */}
                                    <div className="w-chip w-chip-1">
                                        <i className="fas fa-code"></i>
                                        <div>
                                            <div className="w-chip-title">Web Dev</div>
                                            <div className="w-chip-sub">HTML · CSS · JS</div>
                                        </div>
                                    </div>
                                    <div className="w-chip w-chip-2">
                                        <i className="fas fa-gamepad"></i>
                                        <div>
                                            <div className="w-chip-title">Game Design</div>
                                            <div className="w-chip-sub">Scratch · Unity</div>
                                        </div>
                                    </div>
                                    <div className="w-chip w-chip-3">
                                        <i className="fas fa-robot"></i>
                                        <div>
                                            <div className="w-chip-title">AI Basics</div>
                                            <div className="w-chip-sub">Python · ML</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                {/* ══════════════════════════════════════════
                    WHY US — Features
                    ══════════════════════════════════════════ */}
                <section className="w-features">
                    <div className="container">
                        <div className="text-center mb-5" data-aos="fade-up">
                            <div className="w-section-badge mb-3">{t.featBadge}</div>
                            <h2 className="w-section-title">
                                {t.featTitle} <span className="w-inline-gradient">{t.featTitleGrad}</span>
                            </h2>
                            <p className="w-section-sub">{t.featSub}</p>
                        </div>

                        <div className={`row g-4 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                            {t.features.map((feat, idx) => (
                                <div className="col-lg-3 col-md-6" key={idx} data-aos="fade-up" data-aos-delay={idx * 100}>
                                    <div className="w-feat-card">
                                        <div className="w-feat-icon" style={{ background: feat.bg, color: feat.color }}>
                                            <i className={`fas ${feat.icon}`}></i>
                                        </div>
                                        <h4 className="w-feat-title">{feat.title}</h4>
                                        <p className="w-feat-desc">{feat.desc}</p>
                                        <div className="w-feat-glow" style={{ background: feat.color }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ══════════════════════════════════════════
                    STATS
                    ══════════════════════════════════════════ */}
                <section className="w-stats">
                    <div className="container">
                        <div className="w-stats-glass" data-aos="zoom-out">
                            <div className={`row g-4 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                                {t.stats.map((stat, idx) => (
                                    <div className="col-lg-3 col-6 text-center" key={idx}>
                                        <div className="w-stat-item">
                                            <div className="w-stat-icon">
                                                <i className={`fas ${stat.icon}`}></i>
                                            </div>
                                            <div className="w-stat-num">{stat.num}</div>
                                            <div className="w-stat-label">{stat.label}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ══════════════════════════════════════════
                    CTA STRIP
                    ══════════════════════════════════════════ */}
                <section className="w-cta" data-aos="fade-up">
                    <div className="container">
                        <div className="w-cta-inner">
                            <div className="w-cta-blob"></div>
                            <div className="w-cta-content">
                                <h3 className="w-cta-title">{t.ctaTitle}</h3>
                                <p className="w-cta-sub">{t.ctaSub}</p>
                                <Link href="/help" className="w-cta-btn">
                                    {t.ctaBtn} <i className={`fas fa-arrow-${lang === 'ar' ? 'left' : 'right'}`}></i>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

            </div>

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=Outfit:wght@300;400;500;600;700;800;900&display=swap');

                .w-landing {
                    font-family: 'Cairo', 'Outfit', sans-serif;
                    overflow-x: hidden;
                    transition: background 0.4s ease, color 0.4s ease;
                }

                /* ── Floating Controls ── */
                .w-controls {
                    position: fixed;
                    bottom: 24px;
                    right: 24px;
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                    z-index: 999;
                }
                .w-ctrl-btn {
                    width: 48px; height: 48px;
                    border-radius: 50%;
                    border: 1px solid rgba(255,255,255,0.1);
                    background: rgba(15,23,42,0.8);
                    color: #fff;
                    display: flex; align-items: center; justify-content: center;
                    font-size: 1.1rem;
                    cursor: pointer;
                    backdrop-filter: blur(8px);
                    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
                    transition: all 0.3s ease;
                    font-weight: 700; font-family: 'Outfit', sans-serif;
                }
                .w-ctrl-btn:hover {
                    transform: scale(1.1);
                    background: #3b82f6;
                    border-color: #3b82f6;
                    box-shadow: 0 4px 16px rgba(59,130,246,0.4);
                }
                .w-landing[dir="ltr"] .w-controls { right: auto; left: 24px; }

                /* ── Light Theme Overrides ── */
                .w-light .w-hero { background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 40%, #cbd5e1 70%, #94a3b8 100%); }
                .w-light .w-hero-title { color: #0f172a; }
                .w-light .w-hero-lead { color: #334155; }
                .w-light .w-hero-badge { background: rgba(59,130,246,0.1); border-color: rgba(59,130,246,0.2); color: #1d4ed8; }
                .w-light .w-hero-badge i { color: #2563eb; }
                .w-light .w-btn-ghost { color: #1e293b; border-color: rgba(0,0,0,0.1); background: rgba(255,255,255,0.5); }
                .w-light .w-btn-ghost:hover { background: rgba(255,255,255,0.8); color: #0f172a; }
                .w-light .w-trust-num { color: #0f172a; }
                .w-light .w-trust-label { color: #475569; }
                .w-light .w-trust-divider { background: rgba(0,0,0,0.1); }
                .w-light .w-chip { background: rgba(255,255,255,0.7); border-color: rgba(0,0,0,0.05); }
                .w-light .w-chip-title { color: #0f172a; }
                .w-light .w-chip-sub { color: #64748b; }
                
                .w-light .w-features { background: #f1f5f9; }
                .w-light .w-section-title { color: #0f172a; }
                .w-light .w-section-sub { color: #475569; }
                .w-light .w-feat-card { background: rgba(255,255,255,0.9); border-color: rgba(0,0,0,0.05); box-shadow: 0 10px 30px rgba(0,0,0,0.05); }
                .w-light .w-feat-title { color: #0f172a; }
                .w-light .w-feat-desc { color: #475569; }
                
                .w-light .w-stats { background: #e2e8f0; }
                .w-light .w-stats-glass { background: rgba(255,255,255,0.8); border-color: rgba(0,0,0,0.1); }
                .w-light .w-stat-num { color: #0f172a; }
                .w-light .w-stat-label { color: #475569; }

                .w-light .w-cta { background: #f8fafc; }
                .w-light .w-cta-inner { background: linear-gradient(135deg, #2563eb, #1d4ed8); border-color: transparent; }
                .w-light .w-cta-title { color: #fff; }
                .w-light .w-cta-sub { color: rgba(255,255,255,0.9); }
                .w-light .w-ctrl-btn { background: rgba(255,255,255,0.9); color: #0f172a; border-color: rgba(0,0,0,0.1); }
                .w-light .w-ctrl-btn:hover { background: #3b82f6; color: #fff; }


                /* ═══════════ HERO ═══════════ */
                .w-hero {
                    position: relative;
                    background: linear-gradient(135deg, #060e1e 0%, #0b1628 40%, #0f172a 70%, #1a1040 100%);
                    overflow: hidden;
                }

                .w-hero-grid {
                    position: absolute;
                    inset: 0;
                    background-image:
                        linear-gradient(rgba(59, 130, 246, 0.06) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(59, 130, 246, 0.06) 1px, transparent 1px);
                    background-size: 60px 60px;
                    z-index: 1;
                }

                .w-blob {
                    position: absolute;
                    border-radius: 50%;
                    filter: blur(90px);
                    z-index: 0;
                    pointer-events: none;
                }
                .w-blob-1 {
                    width: 600px; height: 600px;
                    background: rgba(59, 130, 246, 0.18);
                    top: -180px; right: -120px;
                    animation: float-blob 14s ease-in-out infinite;
                }
                .w-blob-2 {
                    width: 400px; height: 400px;
                    background: rgba(139, 92, 246, 0.14);
                    bottom: -80px; left: -80px;
                    animation: float-blob 10s ease-in-out infinite reverse;
                }
                .w-blob-3 {
                    width: 250px; height: 250px;
                    background: rgba(16, 185, 129, 0.1);
                    top: 40%; left: 35%;
                    animation: float-blob 18s ease-in-out infinite;
                }

                @keyframes float-blob {
                    0% { transform: translate(0,0) scale(1); }
                    33% { transform: translate(35px,-25px) scale(1.04); }
                    66% { transform: translate(-18px,18px) scale(0.96); }
                    100% { transform: translate(0,0) scale(1); }
                }

                /* Hero Text */
                .w-hero-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    background: rgba(59, 130, 246, 0.12);
                    border: 1px solid rgba(59, 130, 246, 0.25);
                    color: #93c5fd;
                    padding: 8px 20px;
                    border-radius: 100px;
                    font-size: 0.88rem;
                    font-weight: 700;
                    backdrop-filter: blur(8px);
                }

                .w-hero-title {
                    font-size: clamp(2.8rem, 6vw, 5rem);
                    font-weight: 900;
                    line-height: 1.1;
                    letter-spacing: -2px;
                    color: #f8fafc;
                }

                .w-title-gradient {
                    background: linear-gradient(135deg, #60a5fa 0%, #3b82f6 40%, #818cf8 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    display: inline-block;
                }

                .w-hero-lead {
                    font-size: 1.1rem;
                    line-height: 1.9;
                    color: rgba(248, 250, 252, 0.6);
                    max-width: 620px;
                    margin-right: 0;
                    margin-left: auto;
                }

                .w-btn-primary {
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    padding: 15px 38px;
                    background: linear-gradient(135deg, #1d4ed8, #3b82f6);
                    color: #fff !important;
                    text-decoration: none !important;
                    border-radius: 100px;
                    font-weight: 800;
                    font-size: 1rem;
                    box-shadow: 0 8px 30px rgba(59, 130, 246, 0.5);
                    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                }
                .w-btn-primary:hover {
                    transform: translateY(-4px) scale(1.03);
                    box-shadow: 0 18px 45px rgba(59, 130, 246, 0.6);
                    color: #fff !important;
                }

                .w-btn-ghost {
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    padding: 14px 34px;
                    background: transparent;
                    color: rgba(255,255,255,0.75) !important;
                    text-decoration: none !important;
                    border-radius: 100px;
                    font-weight: 700;
                    font-size: 1rem;
                    border: 1.5px solid rgba(255,255,255,0.18);
                    transition: all 0.3s ease;
                }
                .w-btn-ghost:hover {
                    background: rgba(255,255,255,0.07);
                    border-color: rgba(255,255,255,0.35);
                    color: #fff !important;
                    transform: translateY(-2px);
                }

                /* Trust bar */
                .w-trust-bar {
                    display: inline-flex;
                    align-items: center;
                    gap: 24px;
                    background: rgba(255,255,255,0.04);
                    border: 1px solid rgba(255,255,255,0.08);
                    padding: 14px 28px;
                    border-radius: 20px;
                    backdrop-filter: blur(8px);
                }
                .w-trust-item { text-align: center; }
                .w-trust-num {
                    display: block;
                    font-size: 1.25rem;
                    font-weight: 900;
                    background: linear-gradient(135deg, #60a5fa, #818cf8);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }
                .w-trust-label { font-size: 0.72rem; color: rgba(255,255,255,0.4); font-weight: 600; }
                .w-trust-divider { width: 1px; height: 32px; background: rgba(255,255,255,0.1); }

                /* Hero Visual */
                .w-hero-visual {
                    position: relative;
                    width: 380px;
                    height: 380px;
                }

                .w-visual-ring {
                    position: absolute;
                    inset: -20px;
                    border-radius: 50%;
                    background: conic-gradient(from 0deg, rgba(59,130,246,0.6), rgba(139,92,246,0.4), rgba(59,130,246,0.1), rgba(59,130,246,0.6));
                    animation: spin 8s linear infinite;
                    filter: blur(3px);
                }
                @keyframes spin { to { transform: rotate(360deg); } }

                .w-visual-main {
                    position: relative;
                    z-index: 2;
                    width: 100%;
                    height: 100%;
                    background: rgba(15, 23, 42, 0.8);
                    border-radius: 50%;
                    border: 2px solid rgba(59,130,246,0.3);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    backdrop-filter: blur(8px);
                    box-shadow: 0 0 60px rgba(59, 130, 246, 0.2), inset 0 0 40px rgba(59, 130, 246, 0.05);
                }

                .w-visual-logo {
                    width: 65%;
                    object-fit: contain;
                    filter: drop-shadow(0 0 20px rgba(59,130,246,0.4));
                }

                /* Floating Chips */
                .w-chip {
                    position: absolute;
                    z-index: 3;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    background: rgba(15, 23, 42, 0.9);
                    border: 1px solid rgba(59,130,246,0.2);
                    border-radius: 14px;
                    padding: 10px 16px;
                    backdrop-filter: blur(12px);
                    box-shadow: 0 8px 24px rgba(0,0,0,0.3);
                    white-space: nowrap;
                    direction: ltr;
                }
                .w-chip i { font-size: 1.2rem; color: #3b82f6; }
                .w-chip-title { font-size: 0.78rem; font-weight: 800; color: #f8fafc; }
                .w-chip-sub { font-size: 0.65rem; color: rgba(255,255,255,0.4); }
                .w-chip-1 { top: 10px; right: -50px; animation: float-y 4s ease-in-out infinite; }
                .w-chip-2 { bottom: 40px; left: -50px; animation: float-y 5s ease-in-out infinite reverse; }
                .w-chip-3 { top: 50%; right: -60px; transform: translateY(-50%); animation: float-y 6s ease-in-out infinite; }
                @keyframes float-y {
                    0%,100% { transform: translateY(0); }
                    50% { transform: translateY(-12px); }
                }
                .w-chip-3 { animation: float-y3 6s ease-in-out infinite; }
                @keyframes float-y3 {
                    0%,100% { transform: translateY(-50%); }
                    50% { transform: translateY(calc(-50% - 12px)); }
                }

                /* ═══════════ FEATURES ═══════════ */
                .w-features {
                    padding: 100px 0;
                    background: #f8fafc;
                }

                .w-section-badge {
                    display: inline-block;
                    background: rgba(59, 130, 246, 0.08);
                    color: #3b82f6;
                    border: 1px solid rgba(59,130,246,0.2);
                    padding: 6px 18px;
                    border-radius: 100px;
                    font-size: 0.75rem;
                    font-weight: 800;
                    text-transform: uppercase;
                    letter-spacing: 2px;
                }

                .w-section-title {
                    font-size: clamp(2rem, 4vw, 2.8rem);
                    font-weight: 900;
                    color: #0f172a;
                    line-height: 1.2;
                }

                .w-section-sub {
                    font-size: 1rem;
                    color: #64748b;
                    max-width: 580px;
                    margin: 12px auto 0;
                    line-height: 1.8;
                }

                .w-inline-gradient {
                    background: linear-gradient(135deg, #1d4ed8, #3b82f6, #8b5cf6);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .w-feat-card {
                    position: relative;
                    background: #fff;
                    border-radius: 24px;
                    padding: 40px 30px;
                    height: 100%;
                    border: 1px solid #f1f5f9;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.03);
                    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                    overflow: hidden;
                }

                .w-feat-card:hover {
                    transform: translateY(-10px);
                    box-shadow: 0 24px 60px rgba(0,0,0,0.09);
                    border-color: transparent;
                }

                .w-feat-glow {
                    position: absolute;
                    bottom: -40px;
                    left: 50%;
                    transform: translateX(-50%);
                    width: 80px;
                    height: 80px;
                    border-radius: 50%;
                    opacity: 0;
                    filter: blur(24px);
                    transition: opacity 0.4s ease;
                }
                .w-feat-card:hover .w-feat-glow { opacity: 0.25; }

                .w-feat-icon {
                    width: 68px;
                    height: 68px;
                    border-radius: 20px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 1.7rem;
                    margin-bottom: 24px;
                    transition: transform 0.3s ease;
                }
                .w-feat-card:hover .w-feat-icon { transform: scale(1.1) rotate(-3deg); }

                .w-feat-title {
                    font-size: 1.15rem;
                    font-weight: 800;
                    color: #0f172a;
                    margin-bottom: 12px;
                }
                .w-feat-desc { font-size: 0.9rem; color: #64748b; line-height: 1.7; margin: 0; }

                /* ═══════════ STATS ═══════════ */
                .w-stats {
                    padding: 80px 0;
                    background: #f8fafc;
                }

                .w-stats-glass {
                    background: linear-gradient(135deg, #0b1628 0%, #0f172a 50%, #1a1040 100%);
                    border-radius: 40px;
                    padding: 70px 40px;
                    position: relative;
                    overflow: hidden;
                    border: 1px solid rgba(59,130,246,0.2);
                    box-shadow: 0 30px 80px rgba(0,0,0,0.3), 0 0 0 1px rgba(59,130,246,0.1);
                }

                .w-stats-glass::before {
                    content: '';
                    position: absolute;
                    top: -100px; right: -100px;
                    width: 400px; height: 400px;
                    background: rgba(59,130,246,0.12);
                    border-radius: 50%;
                    filter: blur(80px);
                }

                .w-stat-item { position: relative; z-index: 1; }

                .w-stat-icon {
                    width: 48px;
                    height: 48px;
                    background: rgba(59,130,246,0.15);
                    border: 1px solid rgba(59,130,246,0.25);
                    border-radius: 14px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #60a5fa;
                    font-size: 1.1rem;
                    margin: 0 auto 16px;
                }

                .w-stat-num {
                    font-size: clamp(2rem, 4vw, 3rem);
                    font-weight: 900;
                    background: linear-gradient(135deg, #fff 0%, #93c5fd 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    line-height: 1;
                    margin-bottom: 8px;
                }

                .w-stat-label {
                    font-size: 0.9rem;
                    color: rgba(255,255,255,0.5);
                    font-weight: 600;
                }

                /* ═══════════ PRICING ═══════════ */
                .w-pricing {
                    padding: 100px 0;
                    background: #ffffff;
                }

                .w-plan {
                    background: #fff;
                    border: 1px solid #e2e8f0;
                    border-radius: 32px;
                    padding: 48px 36px;
                    height: 100%;
                    display: flex;
                    flex-direction: column;
                    gap: 0;
                    transition: all 0.4s ease;
                    position: relative;
                }

                .w-plan:hover {
                    transform: translateY(-8px);
                    box-shadow: 0 30px 70px rgba(0,0,0,0.1);
                    border-color: rgba(59,130,246,0.25);
                }

                .w-plan-featured {
                    background: linear-gradient(145deg, #0b1628 0%, #0f172a 50%, #1e1060 100%);
                    border-color: rgba(59,130,246,0.3);
                    transform: scale(1.04);
                    box-shadow: 0 30px 80px rgba(0,0,0,0.25), 0 0 0 1px rgba(59,130,246,0.2);
                }

                .w-plan-featured:hover {
                    transform: scale(1.04) translateY(-8px);
                    box-shadow: 0 40px 90px rgba(59,130,246,0.25);
                }

                .w-plan-popular {
                    position: absolute;
                    top: -16px;
                    left: 50%;
                    transform: translateX(-50%);
                    background: linear-gradient(135deg, #f59e0b, #fcd34d);
                    color: #1a365d;
                    padding: 6px 22px;
                    border-radius: 100px;
                    font-weight: 900;
                    font-size: 0.82rem;
                    white-space: nowrap;
                    box-shadow: 0 6px 20px rgba(245,158,11,0.4);
                }

                .w-plan-header { margin-bottom: 28px; }

                .w-plan-icon {
                    width: 52px;
                    height: 52px;
                    background: rgba(59,130,246,0.08);
                    border-radius: 16px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #3b82f6;
                    font-size: 1.3rem;
                    margin-bottom: 18px;
                }

                .w-plan-type { font-size: 0.85rem; font-weight: 700; color: #64748b; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 1px; }
                .w-plan-price { font-size: 2.8rem; font-weight: 900; color: #0f172a; line-height: 1; margin-bottom: 6px; }
                .w-plan-price small { font-size: 1rem; font-weight: 500; }
                .w-plan-meta { font-size: 0.85rem; color: #94a3b8; font-weight: 600; }

                .w-plan-list {
                    list-style: none;
                    padding: 0;
                    margin: 0 0 28px;
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    gap: 14px;
                }

                .w-plan-list li {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    font-size: 0.92rem;
                    font-weight: 600;
                    color: #334155;
                }

                .w-plan-list li i { color: #10b981; flex-shrink: 0; }

                .w-plan-btn, .w-plan-btn-featured {
                    display: block;
                    text-align: center;
                    text-decoration: none !important;
                    padding: 14px;
                    border-radius: 100px;
                    font-weight: 800;
                    font-size: 0.95rem;
                    transition: all 0.3s ease;
                    margin-top: auto;
                }

                .w-plan-btn {
                    border: 2px solid #3b82f6;
                    color: #3b82f6 !important;
                    background: transparent;
                }
                .w-plan-btn:hover {
                    background: #3b82f6;
                    color: #fff !important;
                    transform: translateY(-2px);
                }

                .w-plan-btn-featured {
                    background: #fff;
                    color: #1d4ed8 !important;
                    box-shadow: 0 8px 20px rgba(255,255,255,0.15);
                }
                .w-plan-btn-featured:hover {
                    background: #f0f9ff;
                    transform: translateY(-2px);
                    box-shadow: 0 12px 30px rgba(255,255,255,0.25);
                }

                /* ═══════════ CTA STRIP ═══════════ */
                .w-cta {
                    padding: 80px 0;
                    background: #f8fafc;
                }

                .w-cta-inner {
                    position: relative;
                    background: linear-gradient(135deg, #0b1628, #0f172a, #1e1060);
                    border-radius: 40px;
                    padding: 70px 50px;
                    text-align: center;
                    overflow: hidden;
                    border: 1px solid rgba(59,130,246,0.2);
                    box-shadow: 0 30px 80px rgba(0,0,0,0.2);
                }

                .w-cta-blob {
                    position: absolute;
                    width: 500px; height: 500px;
                    background: rgba(59,130,246,0.1);
                    border-radius: 50%;
                    filter: blur(80px);
                    top: -150px; left: 50%;
                    transform: translateX(-50%);
                }

                .w-cta-content { position: relative; z-index: 1; }

                .w-cta-title {
                    font-size: clamp(1.6rem, 3vw, 2.4rem);
                    font-weight: 900;
                    color: #f8fafc;
                    margin-bottom: 12px;
                }

                .w-cta-sub { font-size: 1rem; color: rgba(255,255,255,0.55); margin-bottom: 32px; }

                .w-cta-btn {
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    padding: 16px 44px;
                    background: linear-gradient(135deg, #1d4ed8, #3b82f6);
                    color: #fff !important;
                    text-decoration: none !important;
                    border-radius: 100px;
                    font-weight: 800;
                    font-size: 1.05rem;
                    box-shadow: 0 10px 35px rgba(59,130,246,0.5);
                    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                }
                .w-cta-btn:hover {
                    transform: translateY(-4px) scale(1.04);
                    box-shadow: 0 20px 50px rgba(59,130,246,0.65);
                    color: #fff !important;
                }

                /* ═══════════ RESPONSIVE ═══════════ */
                @media (max-width: 1199px) {
                    .w-hero-visual { width: 320px; height: 320px; }
                    .w-chip-1 { right: -20px; }
                    .w-chip-2 { left: -20px; }
                    .w-chip-3 { display: none; }
                }
                @media (max-width: 991px) {
                    .w-plan-featured { transform: scale(1); }
                    .w-plan-featured:hover { transform: translateY(-8px); }
                    .w-stats-glass { border-radius: 28px; padding: 50px 24px; }
                    .w-cta-inner { padding: 50px 24px; border-radius: 28px; }
                    .w-trust-bar { flex-wrap: wrap; justify-content: center; }
                }
                @media (max-width: 767px) {
                    .w-hero-visual { width: 260px; height: 260px; }
                    .w-chip { display: none; }
                    .w-hero-title { letter-spacing: -1px; }
                }
            `}</style>
        </Layout>
    );
}
