import React, { useEffect } from 'react';
import { Link, usePage } from '@inertiajs/react';
import PremiumFooter from '@/Components/PremiumFooter';

export default function GuestLayout({ children }) {
    const { global_settings } = usePage().props;

    const siteName = global_settings?.site_name || 'Dev up academy';
    const siteLogo = global_settings?.site_logo || '/img/dev_up_logo.png';

    useEffect(() => {
        if (window.AOS) {
            window.AOS.init({ duration: 800, once: true });
        }
    }, []);

    return (
        <div className="guest-root">
            {/* ─── Premium Dark Navbar ─── */}
            <nav className="g-navbar">
                <div className="g-navbar-inner container-fluid px-4 px-md-5">
                    {/* Brand */}
                    <Link className="g-brand" href="/">
                        <div className="g-brand-logo-ring">
                            <img src={siteLogo} alt={siteName} className="g-brand-logo" />
                        </div>
                        <span className="g-brand-name">{siteName}</span>
                    </Link>

                    {/* Desktop Nav */}
                    <ul className="g-nav-links d-none d-lg-flex">
                        <li><Link className="g-nav-link" href="/">الرئيسية</Link></li>
                        <li><Link className="g-nav-link" href="/help">المساعدة</Link></li>
                    </ul>

                    {/* Actions */}
                    <div className="g-nav-actions d-none d-lg-flex">
                        <Link className="g-btn-login" href={route('login')}>
                            تسجيل الدخول
                        </Link>
                        <Link
                            className="g-btn-register"
                            href={route('register')}
                        >
                            <span>اشترك الآن</span>
                            <i className="fas fa-arrow-left"></i>
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <button className="g-mobile-toggle d-lg-none" type="button"
                        data-bs-toggle="collapse" data-bs-target="#guestMobileNav" aria-expanded="false">
                        <i className="fas fa-bars"></i>
                    </button>
                </div>

                {/* Mobile Menu */}
                <div className="collapse g-mobile-menu" id="guestMobileNav">
                    <div className="g-mobile-inner">
                        <Link className="g-nav-link-mobile" href="/">الرئيسية</Link>
                        <Link className="g-nav-link-mobile" href="/help">المساعدة</Link>
                        <div className="g-mobile-divider"></div>
                        <Link className="g-btn-login-mobile" href={route('login')}>تسجيل الدخول</Link>
                        <Link className="g-btn-register-mobile" href={route('register')}>اشترك الآن</Link>
                    </div>
                </div>
            </nav>

            <main>{children}</main>

            <PremiumFooter />

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=Outfit:wght@300;400;500;600;700;800;900&display=swap');

                .guest-root {
                    font-family: 'Cairo', 'Outfit', sans-serif;
                    background: #ffffff;
                    min-height: 100vh;
                    display: flex;
                    flex-direction: column;
                }

                /* ─── Navbar ─── */
                .g-navbar {
                    position: sticky;
                    top: 0;
                    z-index: 1050;
                    background: rgba(6, 14, 30, 0.88);
                    backdrop-filter: blur(20px);
                    -webkit-backdrop-filter: blur(20px);
                    border-bottom: 1px solid rgba(59, 130, 246, 0.2);
                    box-shadow: 0 4px 30px rgba(0, 0, 0, 0.3);
                }

                .g-navbar-inner {
                    height: 72px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 20px;
                }

                /* ─── Brand ─── */
                .g-brand {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    text-decoration: none !important;
                    flex-shrink: 0;
                }

                .g-brand-logo-ring {
                    width: 46px;
                    height: 46px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, #1d4ed8, #3b82f6);
                    padding: 2px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: 0 0 16px rgba(59, 130, 246, 0.5);
                    transition: all 0.4s ease;
                    overflow: hidden;
                }

                .g-brand:hover .g-brand-logo-ring {
                    box-shadow: 0 0 30px rgba(59, 130, 246, 0.8);
                    transform: scale(1.08);
                }

                .g-brand-logo {
                    width: 100%;
                    height: 100%;
                    object-fit: contain;
                    border-radius: 50%;
                    background: #060e1e;
                    padding: 3px;
                }

                .g-brand-name {
                    font-size: 1.15rem;
                    font-weight: 800;
                    background: linear-gradient(135deg, #93c5fd 0%, #3b82f6 50%, #818cf8 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    letter-spacing: -0.3px;
                    white-space: nowrap;
                }

                /* ─── Desktop Nav Links ─── */
                .g-nav-links {
                    list-style: none;
                    margin: 0;
                    padding: 0;
                    display: flex;
                    align-items: center;
                    gap: 4px;
                }

                .g-nav-link {
                    display: block;
                    color: rgba(255, 255, 255, 0.65) !important;
                    text-decoration: none !important;
                    padding: 8px 18px;
                    border-radius: 100px;
                    font-size: 0.92rem;
                    font-weight: 600;
                    transition: all 0.25s ease;
                    position: relative;
                }

                .g-nav-link::after {
                    content: '';
                    position: absolute;
                    bottom: 4px;
                    left: 18px;
                    right: 18px;
                    height: 2px;
                    background: linear-gradient(90deg, #3b82f6, #818cf8);
                    border-radius: 999px;
                    transform: scaleX(0);
                    transition: transform 0.3s ease;
                }

                .g-nav-link:hover {
                    color: #fff !important;
                    background: rgba(255, 255, 255, 0.06);
                }

                .g-nav-link:hover::after {
                    transform: scaleX(1);
                }

                /* ─── Action Buttons ─── */
                .g-nav-actions {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    flex-shrink: 0;
                }

                .g-btn-login {
                    padding: 9px 22px;
                    border-radius: 100px;
                    font-weight: 700;
                    font-size: 0.88rem;
                    color: rgba(255, 255, 255, 0.8) !important;
                    text-decoration: none !important;
                    border: 1.5px solid rgba(255, 255, 255, 0.18);
                    background: transparent;
                    transition: all 0.25s ease;
                    white-space: nowrap;
                }

                .g-btn-login:hover {
                    background: rgba(255, 255, 255, 0.08);
                    border-color: rgba(255, 255, 255, 0.35);
                    color: #fff !important;
                    transform: translateY(-1px);
                }

                .g-btn-register {
                    padding: 9px 22px;
                    border-radius: 100px;
                    font-weight: 800;
                    font-size: 0.88rem;
                    color: #fff !important;
                    text-decoration: none !important;
                    background: linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%);
                    border: none;
                    box-shadow: 0 4px 16px rgba(59, 130, 246, 0.4);
                    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    white-space: nowrap;
                }

                .g-btn-register:hover {
                    transform: translateY(-2px) scale(1.03);
                    box-shadow: 0 10px 28px rgba(59, 130, 246, 0.55);
                    color: #fff !important;
                }

                /* ─── Mobile Toggle ─── */
                .g-mobile-toggle {
                    width: 40px;
                    height: 40px;
                    border: 1.5px solid rgba(255, 255, 255, 0.15);
                    background: rgba(255, 255, 255, 0.05);
                    color: #fff;
                    border-radius: 10px;
                    font-size: 1rem;
                    cursor: pointer;
                    transition: all 0.25s ease;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .g-mobile-toggle:hover {
                    background: rgba(59, 130, 246, 0.15);
                    border-color: rgba(59, 130, 246, 0.5);
                }

                /* ─── Mobile Menu ─── */
                .g-mobile-menu {
                    border-top: 1px solid rgba(255, 255, 255, 0.06);
                }

                .g-mobile-inner {
                    display: flex;
                    flex-direction: column;
                    gap: 6px;
                    padding: 16px 20px 20px;
                    background: rgba(6, 14, 30, 0.96);
                }

                .g-nav-link-mobile {
                    display: block;
                    color: rgba(255, 255, 255, 0.75) !important;
                    text-decoration: none !important;
                    padding: 11px 16px;
                    border-radius: 12px;
                    font-size: 0.95rem;
                    font-weight: 600;
                    transition: all 0.2s ease;
                }

                .g-nav-link-mobile:hover {
                    background: rgba(59, 130, 246, 0.12);
                    color: #fff !important;
                }

                .g-mobile-divider {
                    height: 1px;
                    background: rgba(255, 255, 255, 0.07);
                    margin: 8px 0;
                }

                .g-btn-login-mobile, .g-btn-register-mobile {
                    display: block;
                    text-align: center;
                    text-decoration: none !important;
                    padding: 12px;
                    border-radius: 12px;
                    font-weight: 700;
                    font-size: 0.95rem;
                    transition: all 0.25s ease;
                }

                .g-btn-login-mobile {
                    color: rgba(255, 255, 255, 0.8) !important;
                    border: 1.5px solid rgba(255, 255, 255, 0.15);
                    background: transparent;
                }

                .g-btn-login-mobile:hover {
                    background: rgba(255, 255, 255, 0.07);
                    color: #fff !important;
                }

                .g-btn-register-mobile {
                    color: #fff !important;
                    background: linear-gradient(135deg, #1d4ed8, #3b82f6);
                    box-shadow: 0 4px 16px rgba(59, 130, 246, 0.4);
                    margin-top: 4px;
                }

                .g-btn-register-mobile:hover {
                    box-shadow: 0 8px 24px rgba(59, 130, 246, 0.55);
                    transform: translateY(-1px);
                }
            `}</style>
        </div>
    );
}
