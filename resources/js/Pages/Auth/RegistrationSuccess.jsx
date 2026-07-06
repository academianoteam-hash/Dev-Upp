import React, { useEffect } from 'react';
import { Head, Link } from '@inertiajs/react';
import emailjs from '@emailjs/browser';

export default function RegistrationSuccess({ studentData, sendEmailJsNotification }) {
    useEffect(() => {
        if (!sendEmailJsNotification) {
            return;
        }

        const serviceID = 'service_0v5hduc';
        const templateID = 'template_yu66mjw';
        const publicKey = 'ZjNDGPumshdWZPCsG';

        const templateParams = {
            from_name: studentData.student_name || 'طالب جديد',
            to_name: 'Dev Up Academy Admin',
            reply_to: studentData.email || 'no-reply@devupacademy.com',
            student_name: studentData.student_name || 'غير محدد',
            email: studentData.email || 'غير محدد',
            phone: studentData.phone || 'غير محدد',
            course_name: studentData.course_name || 'غير محدد',
            username: studentData.username || 'غير محدد',
            date_of_birth: studentData.date_of_birth || 'غير محدد',
            gender: studentData.gender || 'غير محدد',
            education_level: studentData.education_level || 'غير محدد',
            parent_phone: studentData.parent_phone || 'غير محدد',
            interests: studentData.interests || 'غير محدد',
            how_know_us: studentData.how_know_us || 'غير محدد',
            registration_date: studentData.registration_date || new Date().toLocaleString('ar-EG'),
            message: `طالب جديد سجل عبر الموقع:\n\nالاسم: ${studentData.student_name || 'غير محدد'}\nالبريد: ${studentData.email || 'غير محدد'}\nالهاتف: ${studentData.phone || 'غير محدد'}\nالكورس: ${studentData.course_name || 'غير محدد'}\nاسم المستخدم: ${studentData.username || 'غير محدد'}`
        };

        emailjs.send(serviceID, templateID, templateParams, publicKey)
            .then((response) => {
                console.log('EmailJS notification sent successfully', response.status, response.text);
            })
            .catch((error) => {
                console.error('EmailJS notification failed', error);
            });
    }, [sendEmailJsNotification, studentData]);
    return (
        <div className="rs-root">
            <Head title="تم التسجيل بنجاح | Dev up academy" />

            {/* Background */}
            <div className="rs-bg">
                <div className="rs-blob rs-blob-1"></div>
                <div className="rs-blob rs-blob-2"></div>
                <div className="rs-grid"></div>
            </div>

            <div className="container position-relative" style={{ zIndex: 2, maxWidth: 720 }}>
                <div className="rs-card">
                    {/* Top accent */}
                    <div className="rs-accent"></div>

                    {/* Success Icon */}
                    <div className="rs-icon-wrap mx-auto mb-4">
                        <div className="rs-icon-ring">
                            <i className="fas fa-check rs-check-icon"></i>
                        </div>
                    </div>

                    <h1 className="rs-title">تم التسجيل بنجاح! 🎉</h1>
                    <p className="rs-sub">تم استقبال طلبك وجارٍ مراجعته. سيتم تفعيل حسابك خلال 24 ساعة.</p>

                    {/* Summary */}
                    <div className="rs-summary">
                        <div className="rs-summary-header">
                            <i className="fas fa-id-card rs-summary-icon"></i>
                            <span>ملخص الطلب</span>
                        </div>
                        <div className="row g-3 mt-1">
                            <div className="col-md-6">
                                <div className="rs-field">
                                    <div className="rs-field-label">الاسم الكامل</div>
                                    <div className="rs-field-value">{studentData.student_name}</div>
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="rs-field">
                                    <div className="rs-field-label">اسم المستخدم (لتسجيل الدخول)</div>
                                    <div className="rs-field-value rs-field-accent">{studentData.username}</div>
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="rs-field">
                                    <div className="rs-field-label">الكورس المُختار</div>
                                    <div className="rs-field-value">{studentData.course_name}</div>
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="rs-field">
                                    <div className="rs-field-label">البريد الإلكتروني</div>
                                    <div className="rs-field-value" dir="ltr">{studentData.email}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Warning */}
                    <div className="rs-warning">
                        <i className="fas fa-clock rs-warning-icon"></i>
                        <div>
                            <strong>تنبيه:</strong> لن تتمكن من تسجيل الدخول حتى تتم مراجعة طلبك وتفعيل حسابك من قِبل الإدارة. ستصلك رسالة بريد إلكتروني عند الجاهزية.
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="rs-actions">
                        <a href={route('login')} className="rs-btn rs-btn-primary">
                            <i className="fas fa-sign-in-alt me-2"></i>
                            الذهاب إلى تسجيل الدخول
                        </a>
                        <Link href="/" className="rs-btn rs-btn-ghost">
                            <i className="fas fa-home me-2"></i>
                            الصفحة الرئيسية
                        </Link>
                    </div>
                </div>
            </div>

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap');

                .rs-root {
                    min-height: 100vh;
                    display: flex; align-items: center; justify-content: center;
                    padding: 40px 16px;
                    background: linear-gradient(145deg, #060e1e 0%, #0b1628 50%, #0f172a 100%);
                    font-family: 'Cairo', sans-serif;
                    direction: rtl;
                    position: relative;
                    overflow: hidden;
                }

                .rs-bg { position: absolute; inset: 0; pointer-events: none; }
                .rs-grid {
                    position: absolute; inset: 0;
                    background-image:
                        linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px);
                    background-size: 50px 50px;
                }
                .rs-blob { position: absolute; border-radius: 50%; filter: blur(90px); opacity: 0.6; }
                .rs-blob-1 { width: 420px; height: 420px; background: rgba(59,130,246,0.18); top: -80px; left: -60px; }
                .rs-blob-2 { width: 280px; height: 280px; background: rgba(16,185,129,0.14); bottom: -60px; right: -40px; }

                /* Card */
                .rs-card {
                    background: rgba(15,23,42,0.75);
                    backdrop-filter: blur(24px);
                    -webkit-backdrop-filter: blur(24px);
                    border: 1px solid rgba(59,130,246,0.18);
                    border-radius: 28px;
                    padding: 48px 40px;
                    text-align: center;
                    position: relative;
                    overflow: hidden;
                    box-shadow: 0 30px 80px rgba(0,0,0,0.45);
                    animation: rs-slide-up 0.6s cubic-bezier(0.16,1,0.3,1) forwards;
                }
                @keyframes rs-slide-up {
                    from { opacity: 0; transform: translateY(28px); }
                    to   { opacity: 1; transform: translateY(0); }
                }

                .rs-accent {
                    position: absolute; top: 0; left: 0; right: 0; height: 3px;
                    background: linear-gradient(90deg, #10b981, #34d399, #10b981);
                    background-size: 200%;
                    animation: rs-shimmer 3s linear infinite;
                }
                @keyframes rs-shimmer { 0% { background-position: 0; } 100% { background-position: 200%; } }

                /* Icon */
                .rs-icon-wrap {
                    width: 90px; height: 90px;
                    position: relative;
                    display: flex; align-items: center; justify-content: center;
                }
                .rs-icon-ring {
                    width: 84px; height: 84px;
                    background: linear-gradient(135deg, #059669, #10b981);
                    border-radius: 50%;
                    display: flex; align-items: center; justify-content: center;
                    box-shadow: 0 0 0 0 rgba(16,185,129,0.4);
                    animation: rs-pulse 2.5s infinite;
                }
                @keyframes rs-pulse {
                    0%   { box-shadow: 0 0 0 0   rgba(16,185,129,0.4); }
                    70%  { box-shadow: 0 0 0 18px rgba(16,185,129,0); }
                    100% { box-shadow: 0 0 0 0   rgba(16,185,129,0); }
                }
                .rs-check-icon {
                    font-size: 2.2rem; color: #fff;
                    animation: rs-pop 0.5s 0.4s cubic-bezier(0.175,0.885,0.32,1.275) both;
                }
                @keyframes rs-pop {
                    from { transform: scale(0); opacity: 0; }
                    to   { transform: scale(1); opacity: 1; }
                }

                /* Text */
                .rs-title {
                    font-size: 1.85rem; font-weight: 900;
                    background: linear-gradient(135deg, #6ee7b7, #10b981);
                    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
                    margin-bottom: 10px;
                }
                .rs-sub { font-size: 0.93rem; color: rgba(255,255,255,0.45); margin-bottom: 28px; line-height: 1.7; }

                /* Summary */
                .rs-summary {
                    background: rgba(255,255,255,0.04);
                    border: 1px solid rgba(255,255,255,0.07);
                    border-radius: 18px;
                    padding: 22px 24px;
                    text-align: right;
                    margin-bottom: 22px;
                }
                .rs-summary-header {
                    display: flex; align-items: center; gap: 10px;
                    font-size: 0.85rem; font-weight: 800;
                    text-transform: uppercase; letter-spacing: 1px;
                    color: rgba(255,255,255,0.5);
                    padding-bottom: 14px;
                    border-bottom: 1px solid rgba(255,255,255,0.06);
                    margin-bottom: 4px;
                }
                .rs-summary-icon { color: #3b82f6; font-size: 1rem; }

                .rs-field { padding: 8px 0; }
                .rs-field-label { font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: rgba(255,255,255,0.3); margin-bottom: 4px; }
                .rs-field-value { font-size: 0.95rem; font-weight: 700; color: #f1f5f9; }
                .rs-field-accent { color: #60a5fa !important; }

                /* Warning */
                .rs-warning {
                    display: flex; align-items: flex-start; gap: 14px;
                    background: rgba(245,158,11,0.08);
                    border: 1px solid rgba(245,158,11,0.25);
                    border-radius: 14px;
                    padding: 16px 20px;
                    text-align: right;
                    color: rgba(253,230,138,0.85);
                    font-size: 0.87rem; font-weight: 600; line-height: 1.7;
                    margin-bottom: 28px;
                }
                .rs-warning-icon { color: #fbbf24; font-size: 1.15rem; flex-shrink: 0; margin-top: 2px; }

                /* Actions */
                .rs-actions { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }

                .rs-btn {
                    display: inline-flex; align-items: center; justify-content: center;
                    padding: 13px 28px;
                    border-radius: 12px;
                    font-weight: 800; font-size: 0.92rem;
                    text-decoration: none !important;
                    font-family: 'Cairo', sans-serif;
                    transition: all 0.3s ease;
                    min-width: 200px;
                }
                .rs-btn-primary {
                    background: linear-gradient(135deg, #059669, #10b981);
                    color: #fff !important;
                    box-shadow: 0 8px 24px rgba(16,185,129,0.4);
                }
                .rs-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 14px 36px rgba(16,185,129,0.55); }

                .rs-btn-ghost {
                    background: rgba(255,255,255,0.05);
                    border: 1px solid rgba(255,255,255,0.1);
                    color: rgba(255,255,255,0.65) !important;
                }
                .rs-btn-ghost:hover { background: rgba(255,255,255,0.09); color: #fff !important; transform: translateY(-2px); }

                @media (max-width: 576px) {
                    .rs-card { padding: 32px 20px; border-radius: 22px; }
                    .rs-title { font-size: 1.4rem; }
                    .rs-btn { min-width: 0; width: 100%; }
                }
            `}</style>
        </div>
    );
}
