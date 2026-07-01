import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Index({ certificates, requests }) {
    const handleDelete = (id) => {
        if (confirm('هل أنت متأكد من حذف هذه الشهادة؟')) {
            router.delete(route('certificates.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Certificates Management" />

            <div className="container-fluid py-4">
                <div className="row justify-content-center">
                    <div className="col-lg-12">
                        {/* Header */}
                        <div className="d-flex align-items-center justify-content-between mb-4 text-rtl">
                            <div>
                                <h2 className="fw-bold text-dark mb-1">إدارة الشهادات والبادجات</h2>
                                <p className="text-muted small mb-0">عرض وإدارة جميع الشهادات المصدرة وطلبات الطلاب</p>
                            </div>
                            <div className="d-flex gap-2">
                                <Link href={route('certificates.createForAdmin')} className="btn btn-primary px-4 py-2 rounded-3 shadow-sm font-ltr">
                                    <i className="fas fa-plus me-2"></i> Issue New Certificate
                                </Link>
                                <Link href={route('certificate-requests.index')} className="btn btn-outline-primary px-4 py-2 rounded-3 shadow-sm font-ltr">
                                    <i className="fas fa-envelope me-2"></i> Pending Requests ({requests.length})
                                </Link>
                            </div>
                        </div>

                        {/* Stats Summary */}
                        <div className="row g-4 mb-4 text-rtl">
                            <div className="col-md-3">
                                <div className="card border-0 shadow-sm rounded-4 p-3 bg-white">
                                    <div className="d-flex align-items-center">
                                        <div className="bg-primary bg-opacity-10 text-primary rounded-4 p-3 me-3">
                                            <i className="fas fa-certificate fa-2x"></i>
                                        </div>
                                        <div>
                                            <div className="text-muted small">إجمالي الشهادات</div>
                                            <div className="fw-bold h4 mb-0">{certificates.total}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-3">
                                <div className="card border-0 shadow-sm rounded-4 p-3 bg-white">
                                    <div className="d-flex align-items-center">
                                        <div className="bg-warning bg-opacity-10 text-warning rounded-4 p-3 me-3">
                                            <i className="fas fa-hourglass-half fa-2x"></i>
                                        </div>
                                        <div>
                                            <div className="text-muted small">طلبات قيد الانتظار</div>
                                            <div className="fw-bold h4 mb-0">{requests.length}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Certificates Table */}
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden text-rtl">
                            <div className="card-header bg-white border-0 py-3 px-4 d-flex align-items-center justify-content-between">
                                <h6 className="fw-bold mb-0">سجل الشهادات المصدرة</h6>
                                <div className="input-group" style={{ width: '250px' }}>
                                    <span className="input-group-text bg-light border-0"><i className="fas fa-search text-muted"></i></span>
                                    <input type="text" className="form-control bg-light border-0 small" placeholder="بحث برقم الشهادة أو الطالب..." />
                                </div>
                            </div>
                            <div className="table-responsive">
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="bg-light text-muted small text-uppercase font-ltr">
                                        <tr>
                                            <th className="px-4 py-3">Certificate #</th>
                                            <th className="py-3">Student</th>
                                            <th className="py-3">Type</th>
                                            <th className="py-3">Course / Group</th>
                                            <th className="py-3">Issue Date</th>
                                            <th className="py-3 text-end px-4">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {certificates.data.map((cert) => (
                                            <tr key={cert.id}>
                                                <td className="px-4">
                                                    <span className="badge bg-light text-dark border fw-bold font-ltr">{cert.certificate_number}</span>
                                                </td>
                                                <td>
                                                    <div className="d-flex align-items-center">
                                                        <div className="bg-info bg-opacity-10 text-info rounded-circle me-3 d-flex align-items-center justify-content-center fw-bold" style={{ width: '32px', height: '32px', fontSize: '0.8rem' }}>
                                                            {cert.user?.name?.charAt(0) || 'S'}
                                                        </div>
                                                        <div>
                                                            <div className="fw-bold small">{cert.user?.name}</div>
                                                            <div className="text-muted smaller font-ltr">{cert.user?.email}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td>
                                                    <span className={`badge rounded-pill px-3 ${cert.certificate_type === 'group_completion' ? 'bg-success-subtle text-success' : 'bg-primary-subtle text-primary'}`}>
                                                        {cert.certificate_type === 'group_completion' ? 'إتمام دورة' : 'إنجاز فردي'}
                                                    </span>
                                                </td>
                                                <td>
                                                    <div className="small">
                                                        <div className="fw-bold">{cert.course?.course_name || '---'}</div>
                                                        <div className="text-muted smaller">{cert.group?.group_name || 'Individual Achievement'}</div>
                                                    </div>
                                                </td>
                                                <td className="font-ltr small">{new Date(cert.issue_date).toLocaleDateString()}</td>
                                                <td className="px-4 text-end">
                                                    <div className="d-flex justify-content-end gap-2">
                                                        <a href={route('certificates.download', cert.id)} target="_blank" className="btn btn-sm btn-outline-success rounded-circle shadow-sm" title="تحميل PDF">
                                                            <i className="fas fa-download"></i>
                                                        </a>
                                                        <Link href={route('certificates.edit', cert.id)} className="btn btn-sm btn-outline-primary rounded-circle shadow-sm" title="تعديل">
                                                            <i className="fas fa-edit"></i>
                                                        </Link>
                                                        <button onClick={() => handleDelete(cert.id)} className="btn btn-sm btn-outline-danger rounded-circle shadow-sm" title="حذف">
                                                            <i className="fas fa-trash-alt"></i>
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            {/* Pagination */}
                            <div className="card-footer bg-white border-0 py-3 px-4">
                                <nav className="d-flex justify-content-between align-items-center">
                                    <div className="text-muted small font-ltr">
                                        Showing {certificates.from} to {certificates.to} of {certificates.total} entries
                                    </div>
                                    <ul className="pagination pagination-sm mb-0">
                                        {certificates.links.map((link, idx) => (
                                            <li key={idx} className={`page-item ${link.active ? 'active' : ''} ${!link.url ? 'disabled' : ''}`}>
                                                <Link
                                                    href={link.url || '#'}
                                                    className="page-link border-0 shadow-none"
                                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                                />
                                            </li>
                                        ))}
                                    </ul>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .text-rtl { direction: rtl; }
                .font-ltr { direction: ltr; }
                .table thead th { font-weight: 600; padding: 1rem 0.75rem; }
                .table tbody td { padding: 1rem 0.75rem; vertical-align: middle; }
                .badge { font-weight: 600; letter-spacing: 0.02em; }
            ` }} />
        </AuthenticatedLayout>
    );
}
