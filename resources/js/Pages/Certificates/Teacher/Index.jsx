import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Index({ certificates }) {
    return (
        <AuthenticatedLayout>
            <Head title="My Issued Badges" />

            <div className="container-fluid py-4 text-rtl">
                <div className="row justify-content-center">
                    <div className="col-lg-12">
                        {/* Header */}
                        <div className="d-flex align-items-center justify-content-between mb-4">
                            <div>
                                <h2 className="fw-bold text-dark mb-1">سجل البادجات الممنوحة</h2>
                                <p className="text-muted small mb-0">عرض وإدارة جميع البادجات التي قمت بمنحها لطلابك</p>
                            </div>
                            <Link href={route('teacher.certificates.create')} className="btn btn-primary px-4 py-2 rounded-3 shadow-sm font-ltr">
                                <i className="fas fa-award me-2"></i> Award New Badge
                            </Link>
                        </div>

                        {/* Certificates Table */}
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
                            <div className="table-responsive">
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="bg-light text-muted small text-uppercase font-ltr">
                                        <tr>
                                            <th className="px-4 py-3">Badge ID #</th>
                                            <th className="py-3">Student</th>
                                            <th className="py-3">Course / Group</th>
                                            <th className="py-3">Status</th>
                                            <th className="py-3 px-4 text-end">Awarded On</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {certificates.data.length > 0 ? (
                                            certificates.data.map((cert) => (
                                                <tr key={cert.id}>
                                                    <td className="px-4 font-ltr">
                                                        <span className="fw-bold text-dark">#{cert.certificate_number}</span>
                                                    </td>
                                                    <td>
                                                        <div className="d-flex align-items-center">
                                                            <div className="bg-info bg-opacity-10 text-info rounded-circle me-3 d-flex align-items-center justify-content-center fw-bold" style={{ width: '32px', height: '32px', fontSize: '0.8rem' }}>
                                                                {cert.user?.profile?.full_name?.charAt(0) || cert.user?.name?.charAt(0) || 'S'}
                                                            </div>
                                                            <div>
                                                                <div className="fw-bold small">{cert.user?.profile?.full_name || cert.user?.name}</div>
                                                                <div className="text-muted smaller font-ltr">{cert.user?.email}</div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <div className="small">
                                                            <div className="fw-bold">{cert.group?.course?.course_name || cert.course?.course_name || '---'}</div>
                                                            <div className="text-muted smaller">{cert.group?.group_name || 'Individual'}</div>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <span className={`badge rounded-pill px-3 ${cert.status === 'issued' ? 'bg-success-subtle text-success' : 'bg-secondary-subtle text-secondary'}`}>
                                                            {cert.status === 'issued' ? 'نشط' : 'غير معروف'}
                                                        </span>
                                                    </td>
                                                    <td className="px-4 text-end font-ltr small text-muted">
                                                        {new Date(cert.issue_date).toLocaleDateString()}
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="5" className="text-center py-5 text-muted small">
                                                    <i className="fas fa-certificate fa-3x mb-3 opacity-25"></i>
                                                    <p className="mb-0">لم تقم بمنح أي بادجات/شهادات حتى الآن.</p>
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                            {/* Pagination */}
                            {certificates.links && certificates.data.length > 0 && (
                                <div className="card-footer bg-white border-0 py-3 px-4">
                                    <nav className="d-flex justify-content-between align-items-center">
                                        <div className="text-muted small font-ltr">
                                            Showing {certificates.from} to {certificates.to} entries
                                        </div>
                                        <ul className="pagination pagination-sm mb-0">
                                            {certificates.links.map((link, idx) => (
                                                <li key={idx} className={`page-item ${link.active ? 'active' : ''} ${!link.url ? 'disabled' : ''}`}>
                                                    <Link href={link.url || '#'} className="page-link border-0 shadow-none mx-1 rounded" dangerouslySetInnerHTML={{ __html: link.label }} />
                                                </li>
                                            ))}
                                        </ul>
                                    </nav>
                                </div>
                            )}
                        </div>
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
