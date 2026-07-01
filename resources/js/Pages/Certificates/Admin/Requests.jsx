import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Requests({ requests }) {
    const handleApprove = (id) => {
        if (confirm('هل أنت متأكد من الموافقة على هذا الطلب؟ سيتم إنشاء مسودة شهادة تلقائياً.')) {
            router.post(route('certificate-requests.approve', id));
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Pending Certificate Requests" />

            <div className="container-fluid py-4 text-rtl">
                <div className="row justify-content-center">
                    <div className="col-lg-12">
                        {/* Header */}
                        <div className="d-flex align-items-center mb-4">
                            <Link href={route('certificates.index')} className="btn btn-light rounded-circle shadow-sm ms-3 p-2">
                                <i className="fas fa-arrow-right fa-lg"></i>
                            </Link>
                            <div>
                                <h2 className="fw-bold text-dark mb-1">طلبات الشهادات المعلقة</h2>
                                <p className="text-muted small mb-0">مراجعة والتحقق من طلبات الطلاب للحصول على شهادات الدورات</p>
                            </div>
                        </div>

                        {/* Requests List */}
                        <div className="row g-4">
                            {requests.data.length > 0 ? (
                                requests.data.map((request) => (
                                    <div key={request.id} className="col-md-6 col-xl-4">
                                        <div className="card border-0 shadow-sm rounded-4 h-100 overflow-hidden">
                                            <div className="card-header bg-white border-0 py-3 px-4 d-flex justify-content-between align-items-center">
                                                <span className="badge bg-warning-subtle text-warning px-3 rounded-pill">طلب معلق</span>
                                                <small className="text-muted font-ltr">{new Date(request.created_at).toLocaleDateString()}</small>
                                            </div>
                                            <div className="card-body px-4 pb-4">
                                                <div className="d-flex align-items-center mb-4">
                                                    <div className="bg-info bg-opacity-10 text-info rounded-circle me-3 d-flex align-items-center justify-content-center fw-bold" style={{ width: '48px', height: '48px' }}>
                                                        {request.user?.name?.charAt(0) || 'S'}
                                                    </div>
                                                    <div>
                                                        <h6 className="fw-bold mb-0">{request.user?.name}</h6>
                                                        <small className="text-muted font-ltr">{request.user?.email}</small>
                                                    </div>
                                                </div>

                                                <div className="mb-3 bg-light p-3 rounded-3">
                                                    <div className="text-muted smaller mb-1">الدورة التدريبية:</div>
                                                    <div className="fw-bold small">{request.course?.course_name || '---'}</div>
                                                    <div className="text-muted smaller mt-2">المجموعة:</div>
                                                    <div className="fw-bold small">{request.group?.group_name || '---'}</div>
                                                </div>

                                                <div className="mb-4">
                                                    <div className="text-muted smaller mb-1">سبب الطلب / ملاحظات:</div>
                                                    <p className="small mb-0 text-dark" style={{ minHeight: '40px' }}>
                                                        {request.remarks || '---'}
                                                    </p>
                                                </div>

                                                <div className="d-flex gap-2">
                                                    <button onClick={() => handleApprove(request.id)} className="btn btn-primary flex-grow-1 py-2 rounded-3 shadow-sm fw-bold">
                                                        <i className="fas fa-check me-2"></i> موافقة
                                                    </button>
                                                    <button className="btn btn-outline-danger px-3 py-2 rounded-3 shadow-sm">
                                                        <i className="fas fa-times"></i>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="col-12 text-center py-5">
                                    <div className="bg-white rounded-4 shadow-sm p-5">
                                        <i className="fas fa-envelope-open text-muted fa-3x mb-3"></i>
                                        <h5 className="text-muted">لا توجد طلبات معلقة حالياً</h5>
                                        <p className="text-muted small">سيظهر هنا أي طلبات جديدة يقوم الطلاب بتقديمها من خلال لوحة التحكم الخاصة بهم</p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Pagination */}
                        {requests.links && requests.data.length > 0 && (
                            <div className="d-flex justify-content-center mt-5">
                                <ul className="pagination pagination-sm mb-0">
                                    {requests.links.map((link, idx) => (
                                        <li key={idx} className={`page-item ${link.active ? 'active' : ''} ${!link.url ? 'disabled' : ''}`}>
                                            <Link
                                                href={link.url || '#'}
                                                className="page-link border-0 shadow-sm mx-1 rounded-circle d-flex align-items-center justify-content-center"
                                                style={{ width: '32px', height: '32px' }}
                                                dangerouslySetInnerHTML={{ __html: link.label }}
                                            />
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .text-rtl { direction: rtl; }
                .font-ltr { direction: ltr; }
            ` }} />
        </AuthenticatedLayout>
    );
}
