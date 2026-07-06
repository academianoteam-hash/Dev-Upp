import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import dayjs from 'dayjs';

export default function CertificateView({ certificate }) {
    return (
        <AuthenticatedLayout>
            <Head title={`View Certificate - ${certificate.certificate_number}`} />

            <div className="container py-5">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h1 className="h3 mb-0 text-gray-800">Your Certificate</h1>
                    <div className="d-flex gap-2">
                        <Link href={route('student.dashboard')} className="btn btn-outline-secondary">
                            <i className="fas fa-arrow-left me-1"></i> Back to Dashboard
                        </Link>
                        <a
                            href={route('certificates.download', certificate.id)}
                            className="btn btn-primary"
                        >
                            <i className="fas fa-download me-1"></i> Download PDF
                        </a>
                    </div>
                </div>

                <div className="card shadow border-0 rounded-4 overflow-hidden">
                    <div className="card-body p-0 bg-light d-flex justify-content-center align-items-center" style={{ minHeight: '600px' }}>
                        {/* 
                            This is a preview. In a real scenario, we might render the certificate HTML here
                            or show a high-quality preview image. For now, we'll show a "Certificate Card"
                            that represents the data.
                        */}
                        <div className="certificate-paper shadow-lg bg-white p-5 m-5 text-center position-relative" style={{ width: '800px', border: '15px solid #2c3e50', outline: '2px solid #34495e' }}>
                            <div className="certificate-decoration opacity-10 position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center" style={{ pointerEvents: 'none' }}>
                                <i className="fas fa-award fa-10x"></i>
                            </div>

                            <div className="mb-4">
                                <h4 className="text-uppercase tracking-widest text-muted">Certificate of Completion</h4>
                                <div className="mt-3 mx-auto" style={{ width: '100px', height: '3px', background: '#e67e22' }}></div>
                            </div>

                            <p className="lead mt-5 font-italic">This is to certify that</p>
                            <h1 className="display-4 fw-bold text-dark my-4">{certificate.user.student?.student_name || certificate.user.name}</h1>

                            <p className="lead">has successfully completed the course</p>
                            <h2 className="text-primary fw-bold">{certificate.course.course_name}</h2>

                            <div className="mt-5 pt-4 d-flex justify-content-around align-items-end">
                                <div className="text-center">
                                    <div className="border-bottom border-dark px-4 pb-1 mb-2">
                                        {dayjs(certificate.issue_date).format('MMMM D, YYYY')}
                                    </div>
                                    <small className="text-muted d-block text-uppercase">Date of Issue</small>
                                </div>
                                <div className="text-center">
                                    <div className="px-4 pb-1 mb-2 fw-bold" style={{ fontSize: '1.2rem', fontFamily: 'cursive' }}>
                                        Dev up academy
                                    </div>
                                    <div className="border-top border-dark pt-1">
                                        <small className="text-muted d-block text-uppercase">Authorized Signature</small>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-5 text-muted small">
                                Certificate Number: {certificate.certificate_number}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
