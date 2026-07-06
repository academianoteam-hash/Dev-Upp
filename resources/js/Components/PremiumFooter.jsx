import React from 'react';
import { Link, usePage } from '@inertiajs/react';

export default function PremiumFooter() {
    const { global_settings } = usePage().props;

    const siteName = global_settings?.site_name || 'Dev up academy';
    const siteLogo = global_settings?.site_logo || '/img/dev_up_logo.png';
    const footerData = global_settings?.footer_content || {};

    const aboutText = footerData.about_text || 'نُعلِّم الجيل القادم كيف يصنع التكنولوجيا، لا كيف يستخدمها فقط.';
    const address = footerData.address || '10th of Ramadan, Egypt';
    const phone = footerData.phone || '+20 15 15099587';
    const email = footerData.email || 'devupacademyy@gmail.com';

    const socialLinks = [
        { icon: 'facebook-f', label: 'Facebook', url: footerData.social_facebook || 'https://www.facebook.com/ict.academmy', color: '#1877f2' },
        { icon: 'instagram', label: 'Instagram', url: footerData.social_instagram || 'https://www.instagram.com/ict_academmy/', color: '#e1306c' },
        { icon: 'tiktok', label: 'TikTok', url: footerData.social_tiktok || 'https://www.tiktok.com/@ict_academmy', color: '#fff' },
        { icon: 'whatsapp', label: 'WhatsApp', url: footerData.social_whatsapp || 'https://wa.me/+201012822817', color: '#25d366' },
    ];

    return (
        <footer className="pf-footer">
            {/* Top gradient bar */}
            <div className="pf-top-bar"></div>

            <div className="container-fluid px-4 px-md-5 py-5">
                <div className="row g-5">

                    {/* Brand Column */}
                    <div className="col-lg-4">
                        <div className="pf-brand">
                            <div className="pf-logo-wrap">
                                <img src={siteLogo} alt={siteName} className="pf-logo" />
                            </div>
                            <h4 className="pf-name">{siteName}</h4>
                            <p className="pf-about">{aboutText}</p>
                        </div>
                        <div className="pf-socials">
                            {socialLinks.map((s, idx) => s.url && (
                                <a key={idx} href={s.url} target="_blank" rel="noopener noreferrer"
                                    className="pf-social-btn" title={s.label}
                                    style={{ '--s-color': s.color }}>
                                    <i className={`fab fa-${s.icon}`}></i>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="col-lg-2 col-6">
                        <h6 className="pf-col-title">روابط سريعة</h6>
                        <ul className="pf-links">
                            <li><Link href="/">الرئيسية</Link></li>
                            <li><Link href="/help">الدعم</Link></li>
                            <li><a href="#prices">الأسعار</a></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div className="col-lg-2 col-6">
                        <h6 className="pf-col-title">قانوني</h6>
                        <ul className="pf-links">
                            <li><Link href="/terms">الشروط</Link></li>
                            <li><Link href="/privacy-policy">الخصوصية</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="col-lg-4">
                        <h6 className="pf-col-title">تواصل معنا</h6>
                        <ul className="pf-contact">
                            <li>
                                <div className="pf-contact-icon"><i className="fas fa-map-marker-alt"></i></div>
                                <span dir="ltr">{address}</span>
                            </li>
                            <li>
                                <div className="pf-contact-icon"><i className="fas fa-phone-alt"></i></div>
                                <span dir="ltr">{phone}</span>
                            </li>
                            <li>
                                <div className="pf-contact-icon"><i className="fas fa-envelope"></i></div>
                                <span dir="ltr">{email}</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="pf-bottom">
                <div className="container-fluid px-4 px-md-5">
                    <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                        <span className="pf-copy">© {new Date().getFullYear()} {siteName}. جميع الحقوق محفوظة.</span>
                        <span className="pf-made">صُنع بـ <span className="pf-heart">❤</span> في مصر</span>
                    </div>
                </div>
            </div>

            <style>{`
                .pf-footer {
                    background: linear-gradient(180deg, #060e1e 0%, #0b1628 100%);
                    color: rgba(255,255,255,0.65);
                    font-family: 'Cairo', 'Outfit', sans-serif;
                    direction: rtl;
                    position: relative;
                }

                /* Top gradient accent bar */
                .pf-top-bar {
                    height: 3px;
                    background: linear-gradient(90deg, #1d4ed8, #3b82f6, #818cf8, #3b82f6, #1d4ed8);
                    background-size: 200%;
                    animation: shimmer-bar 4s linear infinite;
                }
                @keyframes shimmer-bar {
                    0% { background-position: 0% center; }
                    100% { background-position: 200% center; }
                }

                /* Brand */
                .pf-brand { margin-bottom: 20px; }

                .pf-logo-wrap {
                    width: 54px;
                    height: 54px;
                    background: linear-gradient(135deg, #1d4ed8, #3b82f6);
                    border-radius: 50%;
                    padding: 2px;
                    overflow: hidden;
                    margin-bottom: 14px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: 0 0 20px rgba(59,130,246,0.4);
                    transition: all 0.3s ease;
                }
                .pf-logo-wrap:hover { box-shadow: 0 0 35px rgba(59,130,246,0.7); transform: scale(1.05); }

                .pf-logo {
                    width: 100%;
                    height: 100%;
                    object-fit: contain;
                    border-radius: 50%;
                    background: #060e1e;
                    padding: 3px;
                }

                .pf-name {
                    font-size: 1.15rem;
                    font-weight: 800;
                    background: linear-gradient(135deg, #93c5fd, #3b82f6);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    margin-bottom: 10px;
                }

                .pf-about {
                    font-size: 0.88rem;
                    line-height: 1.8;
                    color: rgba(255,255,255,0.4);
                    margin: 0;
                }

                /* Socials */
                .pf-socials {
                    display: flex;
                    gap: 10px;
                    flex-wrap: wrap;
                }

                .pf-social-btn {
                    width: 38px;
                    height: 38px;
                    border-radius: 10px;
                    background: rgba(255,255,255,0.06);
                    border: 1px solid rgba(255,255,255,0.08);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: rgba(255,255,255,0.55);
                    text-decoration: none !important;
                    font-size: 0.9rem;
                    transition: all 0.3s ease;
                }
                .pf-social-btn:hover {
                    background: var(--s-color, #3b82f6);
                    color: #fff;
                    border-color: transparent;
                    transform: translateY(-3px);
                    box-shadow: 0 6px 18px rgba(0,0,0,0.3);
                }

                /* Columns */
                .pf-col-title {
                    font-size: 0.72rem;
                    font-weight: 900;
                    text-transform: uppercase;
                    letter-spacing: 2.5px;
                    color: #3b82f6;
                    margin-bottom: 20px;
                }

                .pf-links {
                    list-style: none;
                    padding: 0;
                    margin: 0;
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                }

                .pf-links a {
                    color: rgba(255,255,255,0.45);
                    text-decoration: none;
                    font-size: 0.88rem;
                    font-weight: 600;
                    transition: all 0.2s ease;
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                }
                .pf-links a:hover {
                    color: #60a5fa;
                    transform: translateX(-4px);
                }

                /* Contact */
                .pf-contact {
                    list-style: none;
                    padding: 0;
                    margin: 0;
                    display: flex;
                    flex-direction: column;
                    gap: 14px;
                }

                .pf-contact li {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    font-size: 0.88rem;
                    color: rgba(255,255,255,0.45);
                    font-weight: 600;
                }

                .pf-contact-icon {
                    width: 34px;
                    height: 34px;
                    background: rgba(59,130,246,0.1);
                    border: 1px solid rgba(59,130,246,0.2);
                    border-radius: 10px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #3b82f6;
                    font-size: 0.85rem;
                    flex-shrink: 0;
                }

                /* Bottom */
                .pf-bottom {
                    border-top: 1px solid rgba(255,255,255,0.05);
                    padding: 18px 0;
                }

                .pf-copy {
                    font-size: 0.82rem;
                    color: rgba(255,255,255,0.28);
                    font-weight: 600;
                }

                .pf-made {
                    font-size: 0.82rem;
                    color: rgba(255,255,255,0.28);
                    font-weight: 600;
                }

                .pf-heart {
                    color: #ef4444;
                    animation: heartbeat 1.4s ease-in-out infinite;
                    display: inline-block;
                }
                @keyframes heartbeat {
                    0%,100% { transform: scale(1); }
                    15% { transform: scale(1.2); }
                    30% { transform: scale(1); }
                    45% { transform: scale(1.15); }
                }
            `}</style>
        </footer>
    );
}
