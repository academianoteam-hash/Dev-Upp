import React, { useEffect } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Welcome() {
    const { auth } = usePage().props;
    const user = auth?.user;
    const Layout = user ? AuthenticatedLayout : GuestLayout;

    useEffect(() => {
        // Initialize AOS
        if (window.AOS) {
            window.AOS.init({
                duration: 1000,
                once: true,
                offset: 100,
            });
        }
    }, []);

    return (
        <Layout>
            <Head>
                <title>ICT Academy | صناعة قادة التكنولوجيا</title>
                <meta name="description" content="أكاديمية ICT لتعليم البرمجة والتكنولوجيا للأطفال والشباب بأحدث المناهج العالمية" />
            </Head>

            <div className="premium-overhaul">
                {/* Immersive Hero Section */}
                <section className="hero-v2">
                    <div className="hero-blobs">
                        <div className="blob blob-purple"></div>
                        <div className="blob blob-blue"></div>
                    </div>

                    <div className="container position-relative">
                        <div className="row align-items-center min-vh-75 py-5 flex-row-reverse">
                            <div className="col-lg-7 text-lg-end text-center" data-aos="fade-left">
                                <div className="badge bg-soft-primary text-primary px-3 py-2 rounded-pill mb-4">
                                    <i className="fas fa-rocket me-2"></i> مستقبل طفلك يبدأ من هنا
                                </div>
                                <h1 className="display-2 fw-extrabold mb-4 header-title">
                                    صناعة <span className="text-gradient">قادة التكنولوجيا</span> القادمين
                                </h1>
                                <p className="lead-v2 mb-5 opacity-75">
                                    نحن لسنا مجرد أكاديمية، نحن بيئة تعليمية متكاملة تهدف لتحويل الخيال إلى واقع ملموس من خلال البرمجة والإبداع نؤهل طفلك ليس فقط لاستخدام التكنولوجيا، بل لصناعتها.
                                </p>
                                <div className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-4 flex-row-reverse">
                                    <a href="https://docs.google.com/forms/d/e/1FAIpQLSf3ZnKBnGljNW3TuROjPxIpcWJWkAQ8YopwRMTSh1Ju3GveEA/viewform?usp=sf_link" className="btn btn-hero-glow">
                                        احجز مقعدك الآن <i className="fas fa-chevron-left ms-2"></i>
                                    </a>
                                    <Link href="/help" className="btn btn-hero-outline">
                                        تحدث مع مستشار تعليمي
                                    </Link>
                                </div>
                            </div>
                            <div className="col-lg-5 d-none d-lg-block" data-aos="zoom-in" data-aos-delay="200">
                                <div className="hero-visual">
                                    <div className="visual-card main-card">
                                        <img src="/img/ictlogo1.png" alt="ICT Academy" />
                                    </div>
                                    <div className="visual-card floating-card-1 glass-card">
                                        <i className="fas fa-code text-primary mb-2"></i>
                                        <div className="fw-bold">Web Development</div>
                                        <div className="small opacity-50">Master CSS & JS</div>
                                    </div>
                                    <div className="visual-card floating-card-2 glass-card">
                                        <i className="fas fa-gamepad text-purple mb-2"></i>
                                        <div className="fw-bold">Game Design</div>
                                        <div className="small opacity-50">Create your World</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="features-v2 py-5">
                    <div className="container">
                        <div className="text-center mb-5" data-aos="fade-up">
                            <h2 className="fw-bold h1 mb-3">لماذا يختارنا <span className="text-gradient">الآباء؟</span></h2>
                            <p className="text-muted mx-auto" style={{ maxWidth: '600px' }}>نقدم تجربة تعليمية فريدة تركز على الطالب أولاً وتدمج بين المتعة والتعلم الاحترافي</p>
                        </div>

                        <div className="row g-4 flex-row-reverse">
                            {[
                                { icon: 'fa-laptop-code', title: 'مناهج عالمية', desc: 'نستخدم أحدث المناهج المتبعة في كبرى الشركات التقنية العالمية.', color: 'blue' },
                                { icon: 'fa-chalkboard-teacher', title: 'مدربون خبراء', desc: 'نخبة من المبرمجين المتخصصين في تعليم الأطفال والشباب.', color: 'purple' },
                                { icon: 'fa-project-diagram', title: 'تعلم للمشاريع', desc: 'كل ابن يتعلم من خلال بناء مشاريع حقيقية يمكنه عرضها للعالم.', color: 'orange' },
                                { icon: 'fa-certificate', title: 'شهادات معتمدة', desc: 'يحصل الطالب على شهادة معتمدة عند إتمام كل مستوى تدريبي.', color: 'red' }
                            ].map((feat, idx) => (
                                <div className="col-lg-3 col-md-6" key={idx} data-aos="fade-up" data-aos-delay={idx * 100}>
                                    <div className={`feature-card-v2 border-top-glow-${feat.color}`}>
                                        <div className={`icon-box bg-soft-${feat.color} text-${feat.color}`}>
                                            <i className={`fas ${feat.icon}`}></i>
                                        </div>
                                        <h4 className="fw-bold mb-3">{feat.title}</h4>
                                        <p className="text-muted small mb-0">{feat.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Stats Section with Glassmorphism */}
                <section className="stats-v2 py-5 overflow-hidden">
                    <div className="container position-relative">
                        <div className="stats-glass-bg" data-aos="zoom-out">
                            <div className="row g-4 align-items-center flex-row-reverse">
                                {[
                                    { num: '+5000', label: 'خريج متميز' },
                                    { num: '+10,000', label: 'ساعة تدريبية' },
                                    { num: '+5,000', label: 'أب وأم سعداء' },
                                    { num: '4.9/5', label: 'تقييم الطلاب' }
                                ].map((stat, idx) => (
                                    <div className="col-lg-3 col-6 text-center" key={idx}>
                                        <div className="stat-item-v2">
                                            <div className="h1 fw-extrabold mb-1 outfit">{stat.num}</div>
                                            <div className="fw-bold opacity-60">{stat.label}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Pricing Section (The Hero) */}
                <section id="prices" className="pricing-v2 py-5 mt-5">
                    <div className="container">
                        <div className="text-center mb-5" data-aos="fade-up">
                            <h2 className="fw-bold h1 mb-3">استثمر في <span className="text-gradient">مستقبل طفلك</span></h2>
                            <p className="text-muted mx-auto" style={{ maxWidth: '600px' }}>خطط مرنة تناسب جميع المستويات، مع إمكانية التقسيط والمتابعة الدورية</p>
                        </div>

                        <div className="row g-4 justify-content-center flex-row-reverse">
                            {/* Starter Plan */}
                            <div className="col-lg-4" data-aos="fade-right">
                                <div className="pricing-card-v2">
                                    <div className="plan-header">
                                        <div className="plan-type">المرحلة التمهيدية</div>
                                        <div className="plan-price outfit">1200 <small>EGP</small></div>
                                        <div className="plan-meta text-muted">2 شهور - 16 حصة تدريبية</div>
                                    </div>
                                    <ul className="plan-list list-unstyled text-end">
                                        <li><i className="fas fa-check-circle text-success ms-2"></i> أساسيات المنطق البرمجي</li>
                                        <li><i className="fas fa-check-circle text-success ms-2"></i> بناء أول 3 ألعاب بسيطة</li>
                                        <li><i className="fas fa-check-circle text-success ms-2"></i> مدرب خاص لمتابعة التقدم</li>
                                        <li><i className="fas fa-check-circle text-success ms-2"></i> تقارير أداء شهرية للوالدين</li>
                                    </ul>
                                    <button className="btn btn-outline-primary-v2 w-100 mt-4">ابدأ الآن</button>
                                </div>
                            </div>

                            {/* Featured Plan */}
                            <div className="col-lg-4" data-aos="fade-up" data-aos-delay="100">
                                <div className="pricing-card-v2 featured">
                                    <div className="popular-tag">الأكثر اختياراً</div>
                                    <div className="plan-header">
                                        <div className="plan-type text-white-50">احتراف البرمجيات</div>
                                        <div className="plan-price outfit text-white">2200 <small>EGP</small></div>
                                        <div className="plan-meta text-white-50">4 شهور - 32 حصة تدريبية</div>
                                    </div>
                                    <ul className="plan-list list-unstyled text-end text-white">
                                        <li><i className="fas fa-check-circle text-info ms-2"></i> تطوير تطبيقات الموبايل</li>
                                        <li><i className="fas fa-check-circle text-info ms-2"></i> أساسيات الذكاء الاصطناعي</li>
                                        <li><i className="fas fa-check-circle text-info ms-2"></i> مشروع تخرج احترافي</li>
                                        <li><i className="fas fa-check-circle text-info ms-2"></i> دعم فني لا محدود</li>
                                        <li><i className="fas fa-check-circle text-info ms-2"></i> خصم 10% على المستوى التالي</li>
                                    </ul>
                                    <button className="btn btn-light-glow w-100 mt-4">سجل طفلك الآن</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=Outfit:wght@300;400;600;700;800;900&display=swap');

                .premium-overhaul {
                    font-family: 'Cairo', 'Outfit', sans-serif;
                    direction: rtl;
                    background: #ffffff;
                    color: #1a202c;
                    overflow-x: hidden;
                }

                .outfit { font-family: 'Outfit', sans-serif; }
                .fw-extrabold { font-weight: 900; }
                
                .text-gradient {
                    background: linear-gradient(135deg, #0d6efd 0%, #6610f2 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }

                /* Hero V2 */
                .hero-v2 {
                    position: relative;
                    padding: 80px 0;
                    background: #ffffff;
                    overflow: hidden;
                }

                .hero-blobs .blob {
                    position: absolute;
                    width: 500px;
                    height: 500px;
                    filter: blur(100px);
                    opacity: 0.1;
                    z-index: 0;
                }

                .blob-purple { background: #6610f2; top: -100px; left: -100px; animation: float 10s infinite alternate; }
                .blob-blue { background: #0d6efd; bottom: -100px; right: -100px; animation: float 8s infinite alternate-reverse; }

                @keyframes float {
                    0% { transform: translate(0, 0); }
                    100% { transform: translate(50px, 50px); }
                }

                .header-title {
                    font-size: 4rem;
                    line-height: 1.1;
                    letter-spacing: -2px;
                }

                .lead-v2 {
                    font-size: 1.25rem;
                    max-width: 650px;
                    line-height: 1.8;
                }

                .btn-hero-glow {
                    background: linear-gradient(135deg, #0d6efd 0%, #0056b3 100%);
                    color: white;
                    padding: 16px 40px;
                    border-radius: 100px;
                    font-weight: 800;
                    border: none;
                    box-shadow: 0 10px 30px rgba(13, 110, 253, 0.4);
                    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                }

                .btn-hero-glow:hover {
                    transform: scale(1.05) translateY(-5px);
                    box-shadow: 0 20px 40px rgba(13, 110, 253, 0.5);
                    color: white;
                }

                .btn-hero-outline {
                    background: transparent;
                    color: #1a202c;
                    padding: 16px 40px;
                    border-radius: 100px;
                    font-weight: 700;
                    border: 2px solid #e2e8f0;
                    transition: all 0.3s ease;
                }

                .btn-hero-outline:hover {
                    border-color: #0d6efd;
                    background: #f8fafc;
                }

                /* Hero Visual */
                .hero-visual {
                    position: relative;
                    width: 400px; /* Adjust as needed */
                    height: 400px; /* Adjust as needed */
                    margin: 0 auto;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .visual-card {
                    background: white;
                    border-radius: 30px;
                    padding: 20px;
                    box-shadow: 0 20px 50px rgba(0,0,0,0.05);
                    position: absolute;
                    transition: all 0.5s ease;
                }

                .main-card {
                    width: 350px;
                    height: 350px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 2;
                    position: relative;
                }

                .main-card img {
                    width: 100%;
                    max-width: 250px;
                }

                .floating-card-1 { top: -40px; right: -30px; z-index: 3; animation: y-float 4s infinite alternate; }
                .floating-card-2 { bottom: -20px; left: -40px; z-index: 1; animation: y-float 5s infinite alternate-reverse; }

                @keyframes y-float {
                    from { transform: translateY(0); }
                    to { transform: translateY(-20px); }
                }

                .glass-card {
                    background: rgba(255, 255, 255, 0.8);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255,255,255,0.4);
                }

                /* Feature Card */
                .features-v2 {
                    background: #f8fafc;
                }
                .feature-card-v2 {
                    background: white;
                    padding: 40px 30px;
                    border-radius: 30px;
                    height: 100%;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.03);
                    transition: all 0.4s ease;
                    border-top: 4px solid transparent;
                }

                .feature-card-v2:hover {
                    transform: translateY(-10px);
                    box-shadow: 0 20px 50px rgba(0,0,0,0.1);
                }

                .border-top-glow-blue:hover { border-color: #0d6efd; }
                .border-top-glow-purple:hover { border-color: #6610f2; }
                .border-top-glow-orange:hover { border-color: #fd7e14; }
                .border-top-glow-red:hover { border-color: #dc3545; }

                .icon-box {
                    width: 70px;
                    height: 70px;
                    border-radius: 24px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 1.75rem;
                    margin-bottom: 25px;
                }
                
                .bg-soft-primary { background-color: rgba(13, 110, 253, 0.1); }
                .text-primary { color: #0d6efd; }
                .bg-soft-blue { background: #e0eeff; color: #0d6efd; }
                .bg-soft-purple { background: #f0e6ff; color: #6610f2; }
                .bg-soft-orange { background: #fff4e5; color: #fd7e14; }
                .bg-soft-red { background: #ffebeb; color: #dc3545; }

                /* Stats Glass */
                .stats-v2 {
                    position: relative;
                    z-index: 1;
                }
                .stats-glass-bg {
                    background: linear-gradient(135deg, rgba(13, 110, 253, 0.8) 0%, rgba(102, 16, 242, 0.8) 100%);
                    backdrop-filter: blur(20px);
                    border-radius: 50px;
                    padding: 80px 40px;
                    color: white;
                    box-shadow: 0 30px 60px rgba(13, 110, 253, 0.3);
                }

                /* Pricing Cards */
                .pricing-v2 {
                    background: #ffffff;
                }
                .pricing-card-v2 {
                    background: white;
                    padding: 50px 40px;
                    border-radius: 40px;
                    box-shadow: 0 10px 40px rgba(0,0,0,0.04);
                    height: 100%;
                    transition: all 0.4s ease;
                    border: 1px solid #f1f5f9;
                    position: relative;
                }

                .pricing-card-v2:hover {
                    transform: translateY(-10px) scale(1.02);
                    box-shadow: 0 30px 70px rgba(0,0,0,0.1);
                }

                .pricing-card-v2.featured {
                    background: linear-gradient(135deg, #0d6efd 0%, #6610f2 100%);
                    border: none;
                    transform: scale(1.05);
                    z-index: 2;
                }

                .popular-tag {
                    position: absolute;
                    top: -15px;
                    left: 50%;
                    transform: translateX(-50%);
                    background: #facc15;
                    color: #1a365d;
                    padding: 6px 20px;
                    border-radius: 100px;
                    font-weight: 800;
                    font-size: 0.85rem;
                    box-shadow: 0 5px 15px rgba(250, 204, 21, 0.4);
                }

                .plan-price {
                    font-size: 3.5rem;
                    font-weight: 900;
                    margin: 15px 0;
                }

                .plan-price small {
                    font-size: 1rem;
                    font-weight: 500;
                }

                .plan-list li {
                    margin-bottom: 18px;
                    font-weight: 600;
                }

                .btn-outline-primary-v2 {
                    border: 2px solid #0d6efd;
                    color: #0d6efd;
                    border-radius: 100px;
                    padding: 14px;
                    font-weight: 800;
                    transition: all 0.3s ease;
                }

                .btn-outline-primary-v2:hover {
                    background: #0d6efd;
                    color: white;
                }

                .btn-light-glow {
                    background: white;
                    color: #0d6efd;
                    border: none;
                    border-radius: 100px;
                    padding: 14px;
                    font-weight: 800;
                    box-shadow: 0 10px 20px rgba(255,255,255,0.2);
                }

                .btn-light-glow:hover {
                    background: #f8fafc;
                    transform: translateY(-3px);
                }

                @media (max-width: 991px) {
                    .header-title { font-size: 2.75rem; }
                    .stats-glass-bg { border-radius: 30px; padding: 40px 20px; }
                    .pricing-card-v2.featured { transform: scale(1); }
                    .hero-visual {
                        width: 100%;
                        height: auto;
                        margin-top: 50px;
                    }
                    .main-card {
                        width: 280px;
                        height: 280px;
                    }
                    .main-card img {
                        max-width: 200px;
                    }
                    .floating-card-1 { top: -20px; right: 10%; }
                    .floating-card-2 { bottom: -10px; left: 10%; }
                }
            `}</style>
        </Layout>
    );
}
