import React from 'react';
import { Head, Link } from '@inertiajs/react';

export default function Verify({ valid, certificate }) {
    return (
        <div className="min-vh-100 bg-light d-flex align-items-center justify-content-center py-5 px-3">
            <Head title="Certificate Verification - Dev up academy" />

            <div className="card border-0 shadow-lg rounded-4 overflow-hidden" style={{ maxWidth: '600px', width: '100%' }}>
                <div className="card-header border-0 bg-white py-4 px-5 text-center">
                    <div className="mb-3">
                        <i className="fas fa-graduation-cap fa-3x text-primary mb-2"></i>
                        <h4 className="fw-bold text-dark mb-0">Dev up academy LMS</h4>
                    </div>
                </div>

                <div className="card-body p-4 p-md-5 text-center">
                    {valid ? (
                        <div className="verify-success">
                            <div className="bg-success bg-opacity-10 text-success rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '80px', height: '80px' }}>
                                <i className="fas fa-check-circle fa-4x"></i>
                            </div>

                            <h3 className="fw-bold mb-2">شهادة معتمدة وصحيحة</h3>
                            <p className="text-muted mb-5">تم التحقق من صحة هذه الشهادة في سجلاتنا الرسمية.</p>

                            <div className="bg-light p-4 rounded-4 text-rtl border-0">
                                <div className="row g-4 text-rtl">
                                    <div className="col-12 text-end">
                                        <div className="text-muted small">رقم الشهادة الرقمي:</div>
                                        <div className="fw-bold text-dark font-ltr">{certificate.certificate_number}</div>
                                    </div>
                                    <div className="col-md-6 text-end">
                                        <div className="text-muted small font-ltr">Student Name:</div>
                                        <div className="fw-bold text-dark">{certificate.user?.name}</div>
                                    </div>
                                    <div className="col-md-6 text-end">
                                        <div className="text-muted small font-ltr">Course:</div>
                                        <div className="fw-bold text-dark">{certificate.course?.course_name}</div>
                                    </div>
                                    <div className="col-md-6 text-end">
                                        <div className="text-muted small font-ltr">Issue Date:</div>
                                        <div className="fw-bold text-dark font-ltr">{new Date(certificate.issue_date).toLocaleDateString()}</div>
                                    </div>
                                    <div className="col-md-6 text-end">
                                        <div className="text-muted small font-ltr">Status:</div>
                                        <div className="badge bg-success rounded-pill px-3">Active / أصلي</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="verify-fail">
                            <div className="bg-danger bg-opacity-10 text-danger rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '80px', height: '80px' }}>
                                <i className="fas fa-times-circle fa-4x"></i>
                            </div>

                            <h3 className="fw-bold mb-2 text-danger">تحذير: الشهادة غير موجودة</h3>
                            <p className="text-muted">رقم الشهادة الذي حاولتم استخدامه لا يتطابق مع أي سجلات رسمية لدينا.</p>

                            <div className="alert alert-danger border-0 mt-4 small rounded-3 bg-danger-subtle text-danger">
                                <i className="fas fa-exclamation-triangle me-2"></i>
                                يرجى التأكد من كتابة الرقم بشكل صحيح أو الرجوع لإدارة الأكاديمية.
                            </div>
                        </div>
                    )}
                </div>

                <div className="card-footer bg-white border-0 py-4 px-5 border-top text-center text-muted small">
                    <p className="mb-2">&copy; {new Date().getFullYear()} Dev up academy - نظام إدارة التعلم</p>
                    <Link href="/" className="text-decoration-none text-primary">العودة للرئيسية</Link>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css');
                @import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700&display=swap');
                
                body {
                    font-family: 'Tajawal', sans-serif;
                }
                .text-rtl { direction: rtl; font-family: 'Tajawal', sans-serif; }
                .font-ltr { direction: ltr; }
                .card { border-radius: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.05); }
                .verify-success .bg-success-subtle { color: #198754; }
                .badge { font-weight: 500; font-size: 0.85rem; }
            ` }} />
        </div>
    );
}
