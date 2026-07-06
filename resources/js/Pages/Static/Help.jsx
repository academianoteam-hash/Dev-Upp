import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Help() {
    const { auth } = usePage().props;
    const user = auth?.user;
    const Layout = user ? AuthenticatedLayout : GuestLayout;

    const contactMethods = [
        {
            icon: 'fa-phone-alt',
            label: 'دعم هاتفي',
            desc: 'اتصل بنا مباشرةً للحصول على مساعدة فورية',
            color: '#3b82f6',
            glow: 'rgba(59,130,246,0.3)',
            btnLabel: '+20 15 15099587',
            btnClass: 'hc-btn-blue',
            href: 'tel:+201515099587',
            external: false,
        },
        {
            icon: 'fa-whatsapp fab',
            label: 'واتساب',
            desc: 'راسلنا على واتساب للحصول على مساعدة سريعة',
            color: '#25d366',
            glow: 'rgba(37,211,102,0.3)',
            btnLabel: 'تحدث معنا على واتساب',
            btnClass: 'hc-btn-green',
            href: 'https://wa.me/201515099587',
            external: true,
        },
        {
            icon: 'fa-envelope',
            label: 'البريد الإلكتروني',
            desc: 'تواصل معنا عبر البريد، وسيرد فريقنا خلال 24 ساعة',
            color: '#f59e0b',
            glow: 'rgba(245,158,11,0.3)',
            btnLabel: 'devupacademyy@gmail.com',
            btnClass: 'hc-btn-amber',
            href: 'https://mail.google.com/mail/?view=cm&fs=1&to=devupacademyy@gmail.com',
            external: true,
        },
    ];

    return (
        <Layout>
            <Head title="المساعدة والدعم | Dev up academy" />

            <div className="hc-root">
                {/* Background */}
                <div className="hc-bg">
                    <div className="hc-blob hc-blob-1"></div>
                    <div className="hc-blob hc-blob-2"></div>
                    <div className="hc-grid"></div>
                </div>

                <div className="container position-relative" style={{ zIndex: 2, maxWidth: 780 }}>

                    {/* Header */}
                    <div className="text-center mb-5 pt-3">
                        <div className="hc-icon-wrap mx-auto mb-4">
                            <i className="fas fa-headset"></i>
                        </div>
                        <h1 className="hc-title">مركز الدعم</h1>
                        <p className="hc-sub">هل نسيت بياناتك أو واجهت مشكلة؟ تواصل معنا عبر إحدى القنوات التالية</p>
                    </div>

                    {/* Info Banner */}
                    <div className="hc-banner mb-5">
                        <i className="fas fa-info-circle hc-banner-icon"></i>
                        <span>إذا نسيت اسم المستخدم أو كلمة المرور، يمكنك التواصل معنا وسنساعدك في استرداد حسابك فوراً.</span>
                    </div>

                    {/* Contact Cards */}
                    <div className="row g-4 mb-5">
                        {contactMethods.map((m, i) => (
                            <div key={i} className={`col-md-${i === 2 ? '12' : '6'}`}>
                                <div className="hc-card" style={{ '--card-color': m.color, '--card-glow': m.glow }}>
                                    <div className="hc-card-icon-wrap">
                                        <i className={`${m.icon.includes('fab') ? 'fab' : 'fas'} ${m.icon.replace('fab ', '')} hc-card-icon`}
                                           style={{ color: m.color }}></i>
                                    </div>
                                    <h3 className="hc-card-title">{m.label}</h3>
                                    <p className="hc-card-desc">{m.desc}</p>
                                    <a
                                        href={m.href}
                                        className={`hc-btn ${m.btnClass}`}
                                        target={m.external ? '_blank' : undefined}
                                        rel={m.external ? 'noopener noreferrer' : undefined}
                                        dir="ltr"
                                    >
                                        <i className={`${m.icon.includes('fab') ? 'fab' : 'fas'} ${m.icon.replace('fab ', '')} me-2`}></i>
                                        {m.btnLabel}
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Back to Login */}
                    {!auth.user && (
                        <div className="text-center pb-5">
                            <Link href={route('login')} className="hc-back-link">
                                <i className="fas fa-arrow-right me-2"></i>
                                العودة إلى تسجيل الدخول
                            </Link>
                        </div>
                    )}
                </div>
            </div>

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap');

                .hc-root {
                    min-height: 80vh;
                    padding: 40px 16px 60px;
                    direction: rtl;
                    font-family: 'Cairo', sans-serif;
                    position: relative;
                    overflow: hidden;
                    background: linear-gradient(160deg, #060e1e 0%, #0b1628 60%, #0f172a 100%);
                }

                /* BG */
                .hc-bg { position: absolute; inset: 0; pointer-events: none; }
                .hc-grid {
                    position: absolute; inset: 0;
                    background-image:
                        linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px);
                    background-size: 48px 48px;
                }
                .hc-blob {
                    position: absolute; border-radius: 50%; filter: blur(90px); opacity: 0.5;
                }
                .hc-blob-1 { width: 440px; height: 440px; background: rgba(59,130,246,0.18); top: -120px; left: -80px; }
                .hc-blob-2 { width: 300px; height: 300px; background: rgba(139,92,246,0.14); bottom: -60px; right: -40px; }

                /* Header */
                .hc-icon-wrap {
                    width: 80px; height: 80px;
                    background: linear-gradient(135deg, #1d4ed8, #3b82f6);
                    border-radius: 50%;
                    display: flex; align-items: center; justify-content: center;
                    box-shadow: 0 0 0 0 rgba(59,130,246,0.4);
                    animation: hc-pulse 2.5s infinite;
                    font-size: 2rem; color: #fff;
                }
                @keyframes hc-pulse {
                    0% { box-shadow: 0 0 0 0 rgba(59,130,246,0.4); }
                    70% { box-shadow: 0 0 0 16px rgba(59,130,246,0); }
                    100% { box-shadow: 0 0 0 0 rgba(59,130,246,0); }
                }

                .hc-title {
                    font-size: 2rem; font-weight: 900;
                    background: linear-gradient(135deg, #93c5fd, #3b82f6);
                    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
                    margin-bottom: 10px;
                }
                .hc-sub { font-size: 0.95rem; color: rgba(255,255,255,0.45); margin: 0; }

                /* Banner */
                .hc-banner {
                    display: flex; align-items: flex-start; gap: 14px;
                    background: rgba(59,130,246,0.08);
                    border: 1px solid rgba(59,130,246,0.25);
                    border-radius: 16px;
                    padding: 16px 20px;
                    color: rgba(147,197,253,0.85);
                    font-size: 0.9rem; font-weight: 600; line-height: 1.7;
                }
                .hc-banner-icon { color: #60a5fa; font-size: 1.2rem; margin-top: 2px; flex-shrink: 0; }

                /* Cards */
                .hc-card {
                    background: rgba(15,23,42,0.7);
                    backdrop-filter: blur(20px);
                    border: 1px solid rgba(255,255,255,0.07);
                    border-radius: 22px;
                    padding: 32px 28px;
                    text-align: center;
                    transition: all 0.35s cubic-bezier(0.4,0,0.2,1);
                    height: 100%;
                    position: relative;
                    overflow: hidden;
                }
                .hc-card::before {
                    content: '';
                    position: absolute; top: 0; left: 0; right: 0; height: 2px;
                    background: var(--card-color);
                    opacity: 0;
                    transition: opacity 0.3s ease;
                }
                .hc-card:hover {
                    transform: translateY(-6px);
                    border-color: var(--card-color, rgba(59,130,246,0.4));
                    box-shadow: 0 20px 50px var(--card-glow, rgba(59,130,246,0.2));
                }
                .hc-card:hover::before { opacity: 1; }

                .hc-card-icon-wrap {
                    width: 60px; height: 60px;
                    border-radius: 16px;
                    background: rgba(255,255,255,0.05);
                    border: 1px solid rgba(255,255,255,0.08);
                    display: flex; align-items: center; justify-content: center;
                    margin: 0 auto 16px;
                    transition: all 0.3s ease;
                }
                .hc-card:hover .hc-card-icon-wrap {
                    background: rgba(255,255,255,0.09);
                    transform: scale(1.08);
                }
                .hc-card-icon { font-size: 1.6rem; }

                .hc-card-title {
                    font-size: 1.1rem; font-weight: 800; color: #f1f5f9;
                    margin-bottom: 8px;
                }
                .hc-card-desc {
                    font-size: 0.85rem; color: rgba(255,255,255,0.4); margin-bottom: 22px; line-height: 1.6;
                }

                /* Buttons */
                .hc-btn {
                    display: inline-flex; align-items: center; justify-content: center;
                    padding: 11px 22px;
                    border-radius: 12px;
                    font-weight: 800; font-size: 0.88rem;
                    text-decoration: none !important;
                    transition: all 0.3s ease;
                    width: 100%;
                    font-family: 'Cairo', sans-serif;
                }
                .hc-btn-blue  { background: linear-gradient(135deg, #1d4ed8, #3b82f6); color: #fff !important; box-shadow: 0 6px 20px rgba(59,130,246,0.35); }
                .hc-btn-green { background: linear-gradient(135deg, #16a34a, #22c55e); color: #fff !important; box-shadow: 0 6px 20px rgba(37,211,102,0.3); }
                .hc-btn-amber { background: linear-gradient(135deg, #b45309, #f59e0b); color: #fff !important; box-shadow: 0 6px 20px rgba(245,158,11,0.3); }

                .hc-btn:hover { transform: translateY(-2px); filter: brightness(1.1); }

                /* Back link */
                .hc-back-link {
                    color: #60a5fa; font-size: 0.9rem; font-weight: 700;
                    text-decoration: none;
                    transition: color 0.2s ease;
                }
                .hc-back-link:hover { color: #93c5fd; text-decoration: underline; }
            `}</style>
        </Layout>
    );
}
