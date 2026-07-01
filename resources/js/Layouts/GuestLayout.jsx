import React, { useEffect } from 'react';
import { Link, usePage } from '@inertiajs/react';
import PremiumFooter from '@/Components/PremiumFooter';

export default function GuestLayout({ children }) {
    const { global_settings } = usePage().props;

    const siteName = global_settings?.site_name || 'ICT Academy';
    const siteLogo = global_settings?.site_logo || '/img/ictlogo1.png';
    const siteFont = global_settings?.site_font || 'Outfit, Cairo, sans-serif';

    // Light Mode Tokens
    const primaryColor = global_settings?.primary_color || '#0d6efd';
    const buttonHoverColor = global_settings?.button_hover_color || '#0b5ed7';
    const bgLight = global_settings?.bg_color_light || '#fdfdfd';
    const textLight = global_settings?.text_color_light || '#0f172a';

    useEffect(() => {
        // Initialize AOS
        if (window.AOS) {
            window.AOS.init({
                duration: 800,
                once: true,
            });
        }
    }, []);

    return (
        <div className="min-h-screen premium-bg">
            {/* Premium Glass Navbar */}
            <nav className="navbar navbar-expand-lg sticky-top premium-nav">
                <div className="container">
                    <Link className="navbar-brand d-flex align-items-center" href="/">
                        <img src="/img/ictlogo1.png" alt="ICT Academy" className="brand-logo me-2" />
                        <span className="brand-text gradient-text fw-bold">ICT Academy</span>
                    </Link>

                    <button className="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#guestNavbar">
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="guestNavbar">
                        <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center gap-2">
                            <li className="nav-item">
                                <Link className="nav-link px-3" href="/">الرئيسية</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link px-3" href="/help">المساعدة</Link>
                            </li>
                            <li className="nav-item ms-lg-3">
                                <Link className="btn btn-login shadow-sm" href={route('login')}>
                                    تسجيل الدخول
                                </Link>
                            </li>
                            <li className="nav-item">
                                <a className="btn btn-register shadow-sm" href="https://docs.google.com/forms/d/e/1FAIpQLSf3ZnKBnGljNW3TuROjPxIpcWJWkAQ8YopwRMTSh1Ju3GveEA/viewform?usp=sf_link" target="_blank">
                                    اشترك الآن
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

            <main>{children}</main>

            <PremiumFooter />

            <style>{`
                .premium-bg {
                    background: var(--app-bg-light, #fdfdfd);
                    font-family: var(--app-font-family, 'Outfit', 'Cairo', sans-serif);
                }

                .gradient-text {
                    background: linear-gradient(135deg, #0d6efd 0%, #6610f2 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }

                /* Premium Nav */
                .premium-nav {
                    background: rgba(255, 255, 255, 0.85);
                    backdrop-filter: blur(15px);
                    border-bottom: 1px solid rgba(255, 255, 255, 0.3);
                    padding: 15px 0;
                    transition: all 0.3s ease;
                }

                .brand-logo {
                    height: 45px;
                    transition: transform 0.3s ease;
                }

                .navbar-brand:hover .brand-logo {
                    transform: scale(1.1);
                }

                .nav-link {
                    color: #4a5568 !important;
                    font-weight: 600;
                    transition: color 0.3s ease;
                    position: relative;
                }

                .nav-link:hover {
                    color: var(--app-primary-color, #0d6efd) !important;
                }

                .btn-login {
                    background: transparent;
                    color: var(--app-primary-color, #0d6efd);
                    border: 2px solid var(--app-primary-color, #0d6efd);
                    border-radius: 50px;
                    padding: 8px 25px;
                    font-weight: 700;
                    transition: all 0.3s ease;
                }

                .btn-login:hover {
                    background: var(--app-bg-light, #f0f7ff);
                    transform: translateY(-2px);
                }

                .btn-register {
                    background: var(--app-primary-color, #0d6efd);
                    color: white;
                    border: none;
                    border-radius: 50px;
                    padding: 10px 25px;
                    font-weight: 700;
                    transition: all 0.3s ease;
                    text-decoration: none;
                }

                .btn-register:hover {
                    background: var(--app-btn-hover-color, #0056b3);
                    box-shadow: 0 8px 20px rgba(13, 110, 253, 0.3);
                    transform: translateY(-2px);
                    color: white;
                }

                @media (max-width: 991px) {
                    .navbar-collapse {
                        background: white;
                        padding: 20px;
                        border-radius: 20px;
                        box-shadow: 0 10px 25px rgba(0,0,0,0.1);
                        margin-top: 15px;
                    }
                }
            `}</style>
        </div>
    );
}
