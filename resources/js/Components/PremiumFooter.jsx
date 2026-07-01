import React from 'react';
import { Link, usePage } from '@inertiajs/react';

export default function PremiumFooter() {
    const { global_settings } = usePage().props;

    const siteName = global_settings?.site_name || 'ICT Academy';
    const siteLogo = global_settings?.site_logo || '/img/ictlogo1.png';
    const footerData = global_settings?.footer_content || {};

    const aboutText = footerData.about_text || 'Empowering the next generation of tech leaders through engaging and professional education.';
    const address = footerData.address || '10th of Ramadan, Egypt';
    const phone = footerData.phone || '+20 1012822817';
    const email = footerData.email || 'info@ict-academmy.com';

    const socialLinks = [
        { icon: 'facebook-f', url: footerData.social_facebook || 'https://www.facebook.com/ict.academmy', className: 'facebook' },
        { icon: 'instagram', url: footerData.social_instagram || 'https://www.instagram.com/ict_academmy/', className: 'instagram' },
        { icon: 'tiktok', url: footerData.social_tiktok || 'https://www.tiktok.com/@ict_academmy', className: 'tiktok' },
        { icon: 'whatsapp', url: footerData.social_whatsapp || 'https://wa.me/+201012822817', className: 'whatsapp' },
    ];

    return (
        <footer className="footer-v3 mt-auto">
            <div className="container-v3-footer px-4 py-5">
                <div className="row g-5">
                    <div className="col-lg-4">
                        <div className="footer-brand-v3 mb-4">
                            <img src={siteLogo} alt={siteName} className="footer-logo mb-3" />
                            <h4 className="fw-bold text-main">{siteName}</h4>
                            <p className="text-muted small mt-3">{aboutText}</p>
                        </div>
                        <div className="social-links-v3 d-flex gap-2">
                            {socialLinks.map((social, idx) => social.url && (
                                <a key={idx} href={social.url} target="_blank" rel="noopener noreferrer" className={`social-btn-v3 ${social.className}`}>
                                    <i className={`fab fa-${social.icon}`}></i>
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="col-lg-2 col-6">
                        <h6 className="footer-title-v3">Quick Links</h6>
                        <ul className="footer-links-v3">
                            <li><Link href="/">Home</Link></li>
                            <li><Link href="/help">Support</Link></li>
                            <li><a href="#prices">Pricing</a></li>
                        </ul>
                    </div>

                    <div className="col-lg-2 col-6">
                        <h6 className="footer-title-v3">Legal</h6>
                        <ul className="footer-links-v3">
                            <li><Link href="/terms">Terms</Link></li>
                            <li><Link href="/privacy-policy">Privacy</Link></li>
                        </ul>
                    </div>

                    <div className="col-lg-4">
                        <h6 className="footer-title-v3">Contact</h6>
                        <ul className="footer-info-v3">
                            <li><i className="fas fa-map-marker-alt"></i> <span dir="ltr">{address}</span></li>
                            <li><i className="fas fa-phone-alt"></i> <span dir="ltr">{phone}</span></li>
                            <li><i className="fas fa-envelope"></i> <span dir="ltr">{email}</span></li>
                        </ul>
                    </div>
                </div>
            </div>

            <style>{`
                .footer-v3 {
                    background: var(--card-bg);
                    border-top: 1px solid var(--border-color);
                    color: var(--text-main);
                }
                .footer-logo { height: 50px; opacity: 0.9; transition: all 0.3s ease; }
                .footer-logo:hover { opacity: 1; transform: scale(1.05); }
                .footer-title-v3 { font-size: 0.8rem; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 20px; color: var(--app-primary-color); }
                .footer-links-v3, .footer-info-v3 { list-style: none; padding: 0; margin: 0; }
                .footer-links-v3 li, .footer-info-v3 li { margin-bottom: 12px; font-size: 0.9rem; color: var(--text-muted); display: flex; align-items: center; gap: 10px; }
                .footer-links-v3 a { color: inherit; text-decoration: none; transition: all 0.2s ease; }
                .footer-links-v3 a:hover { color: var(--app-primary-color); transform: translateX(5px); }
                .footer-info-v3 i { color: var(--app-primary-color); width: 20px; font-size: 1.1rem; }
                .social-btn-v3 { width: 36px; height: 36px; border-radius: 8px; background: rgba(0,0,0,0.05); display: flex; align-items: center; justify-content: center; color: var(--text-muted); transition: all 0.3s ease; text-decoration: none !important; }
                .social-btn-v3:hover { background: var(--app-primary-color); color: #fff; transform: translateY(-3px); }
            `}</style>
        </footer>
    );
}
