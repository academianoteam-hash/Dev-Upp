import React, { useState, useEffect } from 'react';
import { Head, useForm, Link } from '@inertiajs/react';

/* ─── translations ─── */
const translations = {
    ar: {
        pageTitle: 'تسجيل الدخول | Dev up academy',
        welcome: 'مرحباً بعودتك 👋',
        sub: 'سجّل دخولك للوصول إلى لوحة التعلم الخاصة بك',
        identifier: 'معرف الحساب',
        placeholder: 'Email / Username / Phone',
        password: 'كلمة المرور',
        remember: 'تذكرني',
        forgot: 'نسيت كلمة المرور؟',
        submit: 'تسجيل الدخول',
        submitting: 'جارٍ التحقق...',
        orContinue: 'أو تابع بـ',
        newHere: 'جديد على Dev up academy؟',
        createAccount: 'أنشئ حساباً',
        hints: {
            default: 'أدخل بريدك الإلكتروني، اسم المستخدم، أو رقم الهاتف',
            email: 'تسجيل الدخول بالبريد الإلكتروني',
            phone: 'تسجيل الدخول برقم الهاتف',
            username: 'تسجيل الدخول باسم المستخدم',
        },
    },
    en: {
        pageTitle: 'Login | Dev up academy',
        welcome: 'Welcome Back 👋',
        sub: 'Sign in to access your learning dashboard',
        identifier: 'Account Identifier',
        placeholder: 'Email / Username / Phone',
        password: 'Password',
        remember: 'Remember me',
        forgot: 'Forgot password?',
        submit: 'Sign In',
        submitting: 'Verifying...',
        orContinue: 'Or continue with',
        newHere: 'New to Dev up academy?',
        createAccount: 'Create an account',
        hints: {
            default: 'Enter your email, username, or phone number',
            email: 'Sign in with Email',
            phone: 'Sign in with Phone number',
            username: 'Sign in with Username',
        },
    },
};

export default function Login({ errors: serverErrors, status }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        login: '',
        pass: '',
        remember: false,
    });

    const [showPassword, setShowPassword] = useState(false);
    const [lang, setLang] = useState('ar');
    const [theme, setTheme] = useState('dark');

    const t = translations[lang];
    const isLight = theme === 'light';
    const isRtl = lang === 'ar';

    const [loginTypeInfo, setLoginTypeInfo] = useState({ text: t.hints.default, color: '#64748b', icon: 'fa-user' });

    useEffect(() => {
        const v = data.login;
        if (v.includes('@') && v.includes('.')) {
            setLoginTypeInfo({ text: t.hints.email, color: '#10b981', icon: 'fa-envelope' });
        } else if (/^[0-9+\-\s\(\)]+$/.test(v)) {
            setLoginTypeInfo({ text: t.hints.phone, color: '#3b82f6', icon: 'fa-phone' });
        } else if (v.length > 0) {
            setLoginTypeInfo({ text: t.hints.username, color: '#8b5cf6', icon: 'fa-at' });
        } else {
            setLoginTypeInfo({ text: t.hints.default, color: '#64748b', icon: 'fa-user' });
        }
    }, [data.login, lang]);

    const submit = (e) => {
        e.preventDefault();
        post(route('login.post'), { onFinish: () => reset('pass') });
    };

    /* ─── dynamic colours ─── */
    const c = isLight ? {
        rootBg: 'linear-gradient(145deg,#e8f1ff 0%,#f0f7ff 50%,#eef4ff 100%)',
        cardBg: 'rgba(255,255,255,0.85)',
        border: 'rgba(59,130,246,0.25)',
        title: '#0f172a',
        sub: 'rgba(15,23,42,0.5)',
        label: 'rgba(15,23,42,0.55)',
        inputBg: 'rgba(0,0,0,0.04)',
        inputBorder: 'rgba(0,0,0,0.12)',
        inputColor: '#0f172a',
        inputPh: 'rgba(0,0,0,0.3)',
        eyeColor: 'rgba(0,0,0,0.3)',
        checkLabel: 'rgba(0,0,0,0.5)',
        registerText: 'rgba(0,0,0,0.45)',
        dividerLine: 'rgba(0,0,0,0.1)',
        dividerText: 'rgba(0,0,0,0.35)',
        socialBg: 'rgba(0,0,0,0.05)',
        socialBorder: 'rgba(0,0,0,0.1)',
        socialColor: 'rgba(0,0,0,0.7)',
        blobBlue: 'rgba(59,130,246,0.12)',
        blobPurple: 'rgba(139,92,246,0.1)',
        blobGreen: 'rgba(16,185,129,0.07)',
        gridLine: 'rgba(59,130,246,0.05)',
        floatBg: 'rgba(255,255,255,0.9)',
        floatBorder: 'rgba(59,130,246,0.25)',
        floatColor: '#0f172a',
        alertBg: 'rgba(239,68,68,0.1)',
        alertBorder: 'rgba(239,68,68,0.2)',
        alertColor: '#dc2626',
        successBg: 'rgba(16,185,129,0.1)',
        successBorder: 'rgba(16,185,129,0.2)',
        successColor: '#059669',
    } : {
        rootBg: 'linear-gradient(145deg,#060e1e 0%,#0b1628 50%,#0f172a 100%)',
        cardBg: 'rgba(15,23,42,0.75)',
        border: 'rgba(59,130,246,0.2)',
        title: '#f8fafc',
        sub: 'rgba(255,255,255,0.45)',
        label: 'rgba(255,255,255,0.55)',
        inputBg: 'rgba(255,255,255,0.05)',
        inputBorder: 'rgba(255,255,255,0.1)',
        inputColor: '#f1f5f9',
        inputPh: 'rgba(255,255,255,0.2)',
        eyeColor: 'rgba(255,255,255,0.25)',
        checkLabel: 'rgba(255,255,255,0.5)',
        registerText: 'rgba(255,255,255,0.4)',
        dividerLine: 'rgba(255,255,255,0.08)',
        dividerText: 'rgba(255,255,255,0.3)',
        socialBg: 'rgba(255,255,255,0.05)',
        socialBorder: 'rgba(255,255,255,0.1)',
        socialColor: 'rgba(255,255,255,0.75)',
        blobBlue: 'rgba(59,130,246,0.2)',
        blobPurple: 'rgba(139,92,246,0.18)',
        blobGreen: 'rgba(16,185,129,0.1)',
        gridLine: 'rgba(59,130,246,0.04)',
        floatBg: 'rgba(15,23,42,0.85)',
        floatBorder: 'rgba(59,130,246,0.25)',
        floatColor: '#f1f5f9',
        alertBg: 'rgba(239,68,68,0.1)',
        alertBorder: 'rgba(239,68,68,0.25)',
        alertColor: '#fca5a5',
        successBg: 'rgba(16,185,129,0.12)',
        successBorder: 'rgba(16,185,129,0.25)',
        successColor: '#6ee7b7',
    };

    return (
        <div dir={isRtl ? 'rtl' : 'ltr'} style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            background: c.rootBg,
            fontFamily: "'Cairo','Outfit',sans-serif",
            position: 'relative',
            overflow: 'hidden',
            transition: 'background 0.4s ease',
        }}>
            <Head title={t.pageTitle} />

            {/* ─── Floating Controls (same style as RegisterStudent) ─── */}
            <div style={{
                position: 'fixed',
                bottom: '24px',
                right: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                zIndex: 999,
            }}>
                {/* Language toggle */}
                <button onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')} title="Switch Language"
                    style={{
                        width: 48, height: 48,
                        borderRadius: '50%',
                        border: `1px solid ${isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)'}`,
                        background: isLight ? 'rgba(255,255,255,0.9)' : 'rgba(15,23,42,0.8)',
                        color: isLight ? '#0f172a' : '#fff',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '1rem',
                        cursor: 'pointer',
                        backdropFilter: 'blur(8px)',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                        transition: 'all 0.3s ease',
                        fontWeight: 700, fontFamily: "'Outfit',sans-serif",
                    }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.1)'; e.currentTarget.style.background = '#3b82f6'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#3b82f6'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.background = isLight ? 'rgba(255,255,255,0.9)' : 'rgba(15,23,42,0.8)'; e.currentTarget.style.color = isLight ? '#0f172a' : '#fff'; e.currentTarget.style.borderColor = isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)'; }}
                >
                    {lang === 'ar' ? 'EN' : 'ع'}
                </button>

                {/* Theme toggle */}
                <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} title="Toggle Theme"
                    style={{
                        width: 48, height: 48,
                        borderRadius: '50%',
                        border: `1px solid ${isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)'}`,
                        background: isLight ? 'rgba(255,255,255,0.9)' : 'rgba(15,23,42,0.8)',
                        color: isLight ? '#0f172a' : '#fff',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '1.1rem',
                        cursor: 'pointer',
                        backdropFilter: 'blur(8px)',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                        transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.1)'; e.currentTarget.style.background = '#3b82f6'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#3b82f6'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.background = isLight ? 'rgba(255,255,255,0.9)' : 'rgba(15,23,42,0.8)'; e.currentTarget.style.color = isLight ? '#0f172a' : '#fff'; e.currentTarget.style.borderColor = isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)'; }}
                >
                    <i className={`fas fa-${theme === 'dark' ? 'sun' : 'moon'}`} />
                </button>
                {/* Back to site */}
                <Link href="/" className="" style={{
                    width: 48, height: 48,
                    borderRadius: '50%',
                    border: `1px solid ${isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)'}`,
                    background: isLight ? 'rgba(255,255,255,0.9)' : 'rgba(15,23,42,0.8)',
                    color: isLight ? '#0f172a' : '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1rem',
                    cursor: 'pointer',
                    backdropFilter: 'blur(8px)',
                }} title="العودة للموقع">
                    <i className="fas fa-home" />
                </Link>
            </div>

            {/* ─── Background ─── */}
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: `linear-gradient(${c.gridLine} 1px, transparent 1px), linear-gradient(90deg, ${c.gridLine} 1px, transparent 1px)`,
                    backgroundSize: '50px 50px',
                }} />
                <div style={{ position: 'absolute', width: 500, height: 500, borderRadius: '50%', filter: 'blur(80px)', opacity: 0.7, background: c.blobBlue, top: -150, left: -100, animation: 'la-float 14s ease-in-out infinite' }} />
                <div style={{ position: 'absolute', width: 380, height: 380, borderRadius: '50%', filter: 'blur(80px)', opacity: 0.7, background: c.blobPurple, bottom: -100, right: -80, animation: 'la-float 10s ease-in-out infinite reverse' }} />
                <div style={{ position: 'absolute', width: 240, height: 240, borderRadius: '50%', filter: 'blur(80px)', opacity: 0.7, background: c.blobGreen, top: '50%', left: '50%', transform: 'translate(-50%,-50%)', animation: 'la-float 18s ease-in-out infinite' }} />
            </div>

            {/* ─── Card ─── */}
            <div style={{ position: 'relative', zIndex: 2, width: '100%', maxWidth: 460 }}>
                <div style={{
                    background: c.cardBg,
                    backdropFilter: 'blur(24px)',
                    WebkitBackdropFilter: 'blur(24px)',
                    border: `1px solid ${c.border}`,
                    borderRadius: 28,
                    padding: '40px 36px',
                    boxShadow: isLight
                        ? '0 20px 60px rgba(0,0,0,0.12), 0 0 0 1px rgba(59,130,246,0.08)'
                        : '0 30px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(59,130,246,0.08)',
                    animation: 'la-slide-up 0.6s cubic-bezier(0.16,1,0.3,1) forwards',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'background 0.4s ease, border-color 0.4s ease',
                }}>
                    {/* Accent line */}
                    <div style={{
                        position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                        background: 'linear-gradient(90deg,#1d4ed8,#3b82f6,#818cf8,#3b82f6,#1d4ed8)',
                        backgroundSize: '200%',
                        animation: 'la-shimmer 4s linear infinite',
                    }} />

                    {/* Logo + Heading */}
                    <div style={{ textAlign: 'center', marginBottom: 24 }}>
                        <div style={{
                            width: 80, height: 80, borderRadius: '50%',
                            background: 'linear-gradient(135deg,#1d4ed8,#3b82f6)',
                            padding: 3, display: 'flex', alignItems: 'center', justifyContent: 'center',
                            boxShadow: '0 0 0 0 rgba(59,130,246,0.4)',
                            animation: 'la-pulse-ring 2.5s infinite',
                            overflow: 'hidden',
                            margin: '0 auto 12px',
                        }}>
                            <img src="/img/dev_up_logo.png" alt="Dev up academy" style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '50%', background: '#060e1e', padding: 6 }} />
                        </div>
                        <h2 style={{ fontSize: '1.7rem', fontWeight: 900, color: c.title, margin: '0 0 6px', letterSpacing: '-0.5px', transition: 'color 0.4s' }}>{t.welcome}</h2>
                        <p style={{ fontSize: '0.88rem', color: c.sub, margin: 0, transition: 'color 0.4s' }}>{t.sub}</p>
                    </div>

                    {/* Alerts */}
                    {status && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 16px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600, marginBottom: 16, background: c.successBg, border: `1px solid ${c.successBorder}`, color: c.successColor }}>
                            <i className="fas fa-check-circle" /> {status}
                        </div>
                    )}
                    {Object.keys(errors).length > 0 && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 16px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600, marginBottom: 16, background: c.alertBg, border: `1px solid ${c.alertBorder}`, color: c.alertColor }}>
                            <i className="fas fa-exclamation-circle" /> {errors[Object.keys(errors)[0]]}
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={submit}>

                        {/* Login field */}
                        <div style={{ marginBottom: 18 }}>
                            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: c.label, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.5px', transition: 'color 0.4s' }}>{t.identifier}</label>
                            <div style={{
                                display: 'flex', alignItems: 'center',
                                background: c.inputBg,
                                border: `1.5px solid ${c.inputBorder}`,
                                borderRadius: 12, overflow: 'hidden',
                                transition: 'all 0.25s ease',
                            }}
                                onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(59,130,246,0.5)'; e.currentTarget.style.boxShadow = '0 0 0 4px rgba(59,130,246,0.1)'; }}
                                onBlur={(e) => { e.currentTarget.style.borderColor = c.inputBorder; e.currentTarget.style.boxShadow = 'none'; }}
                            >
                                <span style={{ padding: '0 14px', color: loginTypeInfo.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', flexShrink: 0, transition: 'color 0.3s' }}>
                                    <i className={`fas ${loginTypeInfo.icon}`} />
                                </span>
                                <input
                                    type="text"
                                    placeholder={t.placeholder}
                                    value={data.login}
                                    onChange={(e) => setData('login', e.target.value)}
                                    required dir="ltr"
                                    style={{ flex: 1, border: 'none', background: 'transparent', padding: '13px 10px 13px 0', fontSize: '0.92rem', color: c.inputColor, fontFamily: "'Outfit','Cairo',sans-serif", outline: 'none', boxShadow: 'none' }}
                                />
                            </div>
                            <div style={{ fontSize: '0.74rem', fontWeight: 600, marginTop: 5, paddingRight: 4, color: loginTypeInfo.color, transition: 'color 0.3s' }}>{loginTypeInfo.text}</div>
                        </div>

                        {/* Password field */}
                        <div style={{ marginBottom: 18 }}>
                            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: c.label, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.5px', transition: 'color 0.4s' }}>{t.password}</label>
                            <div style={{
                                display: 'flex', alignItems: 'center',
                                background: c.inputBg,
                                border: `1.5px solid ${c.inputBorder}`,
                                borderRadius: 12, overflow: 'hidden',
                                transition: 'all 0.25s ease',
                            }}>
                                <span style={{ padding: '0 14px', color: c.eyeColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', flexShrink: 0 }}>
                                    <i className="fas fa-lock" />
                                </span>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="••••••••"
                                    value={data.pass}
                                    onChange={(e) => setData('pass', e.target.value)}
                                    required dir="ltr"
                                    style={{ flex: 1, border: 'none', background: 'transparent', padding: '13px 10px 13px 0', fontSize: '0.92rem', color: c.inputColor, fontFamily: "'Outfit','Cairo',sans-serif", outline: 'none', boxShadow: 'none' }}
                                />
                                <button type="button" onClick={() => setShowPassword(!showPassword)} tabIndex="-1" style={{ border: 'none', background: 'transparent', padding: '0 14px', color: c.eyeColor, cursor: 'pointer', display: 'flex', alignItems: 'center', transition: 'color 0.2s' }}
                                    onMouseEnter={e => e.currentTarget.style.color = isLight ? 'rgba(0,0,0,0.7)' : 'rgba(255,255,255,0.6)'}
                                    onMouseLeave={e => e.currentTarget.style.color = c.eyeColor}
                                >
                                    <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`} />
                                </button>
                            </div>
                        </div>

                        {/* Remember + Forgot */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                                <input type="checkbox" checked={data.remember} onChange={(e) => setData('remember', e.target.checked)}
                                    style={{ width: 17, height: 17, accentColor: '#3b82f6', cursor: 'pointer' }} />
                                <span style={{ fontSize: '0.82rem', fontWeight: 600, color: c.checkLabel }}>{t.remember}</span>
                            </label>
                            <Link href={route('help')} style={{ fontSize: '0.82rem', fontWeight: 700, color: '#60a5fa', textDecoration: 'none' }}>{t.forgot}</Link>
                        </div>

                        {/* Submit */}
                        <button type="submit" disabled={processing} style={{
                            width: '100%', padding: 14,
                            background: 'linear-gradient(135deg,#1d4ed8,#3b82f6)',
                            color: '#fff', border: 'none', borderRadius: 12,
                            fontSize: '1rem', fontWeight: 800,
                            fontFamily: "'Cairo','Outfit',sans-serif",
                            cursor: processing ? 'not-allowed' : 'pointer',
                            transition: 'all 0.3s cubic-bezier(0.175,0.885,0.32,1.275)',
                            boxShadow: '0 6px 20px rgba(59,130,246,0.4)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                            marginBottom: 20, opacity: processing ? 0.6 : 1,
                        }}
                            onMouseEnter={e => { if (!processing) { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 14px 35px rgba(59,130,246,0.55)'; } }}
                            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(59,130,246,0.4)'; }}
                        >
                            {processing ? (
                                <><span style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'la-spin 0.7s linear infinite', flexShrink: 0 }} /> {t.submitting}</>
                            ) : (
                                <>{t.submit} <i className={`fas fa-arrow-${isRtl ? 'left' : 'right'}`} /></>
                            )}
                        </button>

                        {/* Divider */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
                            <div style={{ flex: 1, height: 1, background: c.dividerLine }} />
                            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: c.dividerText, textTransform: 'uppercase', letterSpacing: 1, whiteSpace: 'nowrap' }}>{t.orContinue}</span>
                            <div style={{ flex: 1, height: 1, background: c.dividerLine }} />
                        </div>

                        

                        {/* Register Link */}
                        <div style={{ textAlign: 'center' }}>
                            <p style={{ fontSize: '0.85rem', color: c.registerText, margin: 0 }}>
                                {t.newHere}{' '}
                                <Link href={route('register')} style={{ color: '#60a5fa', fontWeight: 800, textDecoration: 'none' }}>{t.createAccount}</Link>
                            </p>
                        </div>
                    </form>
                </div>
            </div>

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=Outfit:wght@400;500;600;700;800&display=swap');

                @keyframes la-float {
                    0%   { transform: translate(0,0) scale(1); }
                    33%  { transform: translate(30px,-20px) scale(1.04); }
                    66%  { transform: translate(-15px,15px) scale(0.96); }
                    100% { transform: translate(0,0) scale(1); }
                }
                @keyframes la-slide-up {
                    from { opacity: 0; transform: translateY(28px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                @keyframes la-shimmer {
                    0%   { background-position: 0; }
                    100% { background-position: 200%; }
                }
                @keyframes la-pulse-ring {
                    0%   { box-shadow: 0 0 0 0 rgba(59,130,246,0.4); }
                    70%  { box-shadow: 0 0 0 14px rgba(59,130,246,0); }
                    100% { box-shadow: 0 0 0 0 rgba(59,130,246,0); }
                }
                @keyframes la-spin { to { transform: rotate(360deg); } }

                * { box-sizing: border-box; }

                input::placeholder { color: rgba(100,116,139,0.6) !important; }
                input:focus { outline: none !important; }
                a.la-forgot:hover { text-decoration: underline; }
            `}</style>
        </div>
    );
}
