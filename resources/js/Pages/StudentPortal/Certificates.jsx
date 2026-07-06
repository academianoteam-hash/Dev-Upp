import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Certificates({ certificates, pendingRequest, student }) {
    const { post, processing } = useForm();

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    };

    const requestCert = () => {
        if (confirm('Are you sure you want to request a certificate?')) {
            post(route('student.certificates.request'));
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="My Certificates - Dev up academy" />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                {/* Header */}
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 fw-bold text-dark">
                        <i className="fas fa-certificate text-primary me-2"></i>
                        My Certificates
                    </h1>
                    <Link href={route('student.dashboard')} className="btn btn-outline-secondary rounded-pill shadow-sm fw-bold px-3">
                        <i className="fas fa-arrow-left me-1"></i> Dashboard
                    </Link>
                </div>

                <div className="row g-4">
                    {/* Main Content: Certificates List */}
                    <div className="col-lg-8">
                        <div className="card border-0 rounded-4 shadow-sm h-100">
                            <div className="card-header bg-white py-3 px-4 border-bottom">
                                <h5 className="mb-0 fw-bold">Issued Certificates</h5>
                            </div>
                            <div className="card-body p-0">
                                {certificates.length > 0 ? (
                                    <div className="table-responsive">
                                        <table className="table table-hover align-middle mb-0">
                                            <thead className="bg-light">
                                                <tr>
                                                    <th className="px-4 py-3 border-0">Course / Group</th>
                                                    <th className="py-3 border-0">Issue Date</th>
                                                    <th className="py-3 border-0 text-center">Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {certificates.map((cert) => (
                                                    <tr key={cert.id}>
                                                        <td className="px-4 py-3">
                                                            <div className="fw-bold text-dark">{cert.course?.course_name || 'N/A'}</div>
                                                            <div className="text-muted small">{cert.group?.group_name || 'N/A'}</div>
                                                        </td>
                                                        <td className="py-3 text-muted small">{formatDate(cert.issue_date)}</td>
                                                        <td className="py-3 text-center">
                                                            <a
                                                                href={route('student.certificates.view', cert.id)}
                                                                className="btn btn-sm btn-primary rounded-pill px-3"
                                                                target="_blank"
                                                            >
                                                                <i className="fas fa-eye me-1"></i>View
                                                            </a>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                ) : (
                                    <div className="p-5 text-center text-muted">
                                        <i className="fas fa-award fa-4x mb-3 opacity-25"></i>
                                        <h4>No certificates issued yet</h4>
                                        <p>Complete your courses to earn certificates!</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar: Request Certificate */}
                    <div className="col-lg-4">
                        <div className="card border-0 rounded-4 shadow-sm mb-4 bg-primary text-white overflow-hidden">
                            <div className="card-body p-4 position-relative">
                                <h5 className="fw-bold mb-3 position-relative z-index-1">Request Certificate</h5>
                                <p className="small opacity-75 mb-4 position-relative z-index-1">
                                    If you have completed a course and haven't received your certificate, you can request it here.
                                </p>

                                {pendingRequest ? (
                                    <div className="alert bg-white bg-opacity-20 border-white border-opacity-25 text-white mb-0">
                                        <i className="fas fa-clock me-2"></i>
                                        <strong>Request Pending</strong>
                                        <div className="extra-small mt-1">Requested on {formatDate(pendingRequest.requested_at)}</div>
                                    </div>
                                ) : (
                                    <button
                                        className="btn btn-white btn-lg rounded-pill w-100 fw-bold shadow-sm"
                                        onClick={requestCert}
                                        disabled={processing}
                                    >
                                        {processing ? (
                                            <><span className="spinner-border spinner-border-sm me-2"></span>Submitting...</>
                                        ) : (
                                            <><i className="fas fa-paper-plane me-2"></i>Request Now</>
                                        )}
                                    </button>
                                )}
                                <i className="fas fa-certificate position-absolute end-0 bottom-0 mb-n3 me-n3 opacity-25" style={{ fontSize: '10rem' }}></i>
                            </div>
                        </div>

                        <div className="card border-0 rounded-4 shadow-sm">
                            <div className="card-body p-4 text-center">
                                <div className="rounded-circle bg-light d-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: '80px', height: '80px' }}>
                                    <i className="fas fa-user-graduate fa-2x text-primary"></i>
                                </div>
                                <h6 className="fw-bold mb-1">{student.student_name}</h6>
                                <p className="text-muted small mb-0">{student.student_email || student.user?.email}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .btn-white { background-color: #fff; color: #0d6efd; border: none; }
                .btn-white:hover { background-color: #f8f9fa; color: #0b5ed7; }
                .extra-small { font-size: 0.75rem; }
            `}</style>
        </AuthenticatedLayout>
    );
}
