import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import dayjs from 'dayjs';

export default function CertificateTemplatePreview({ sampleCertificate }) {
    return (
        <AuthenticatedLayout>
            <Head title="Certificate Template Preview" />

            <div className="container py-5">
                <div className="d-flex justify-content-between align-items-center mb-4 text-white">
                    <h1 className="h3 mb-0 text-gray-800">Template Preview</h1>
                    <Link href={route('certificate-templates.index')} className="btn btn-outline-secondary">
                        <i className="fas fa-arrow-left me-1"></i> Back to Templates
                    </Link>
                </div>

                <div className="alert alert-info shadow-sm mb-4 border-0 rounded-4">
                    <i className="fas fa-info-circle me-2"></i> This is a preview using sample data to show how the certificate will look.
                </div>

                <div className="card shadow border-0 rounded-4 overflow-hidden">
                    <div className="card-body p-0 bg-light d-flex justify-content-center align-items-center" style={{ minHeight: '600px' }}>
                        <div className="certificate-paper shadow-lg bg-white p-5 m-5 text-center position-relative" style={{ width: '800px', border: '15px solid #1a2a6c', outline: '2px solid #b21f1f' }}>
                            <div className="mb-4">
                                <h4 className="text-uppercase tracking-widest text-muted">Certificate of Achievement</h4>
                                <div className="mt-3 mx-auto" style={{ width: '100px', height: '3px', background: '#fdbb2d' }}></div>
                            </div>

                            <p className="lead mt-5">This recognizes the achievement of</p>
                            <h1 className="display-4 fw-bold text-dark my-4">{sampleCertificate.user.name}</h1>

                            <p className="lead">for passing the course</p>
                            <h2 className="text-primary fw-bold text-uppercase">{sampleCertificate.course.course_name}</h2>

                            <div className="row mt-5 pt-4 text-start small">
                                <div className="col-4">
                                    <strong>Score:</strong> {sampleCertificate.quiz_average}%<br />
                                    <strong>Attendance:</strong> {sampleCertificate.attendance_percentage}%
                                </div>
                                <div className="col-4 text-center">
                                    <div className="h1 text-warning"><i className="fas fa-medal"></i></div>
                                </div>
                                <div className="col-4 text-end">
                                    <strong>Issued on:</strong> {dayjs(sampleCertificate.issue_date).format('DD/MM/YYYY')}<br />
                                    <strong>Number:</strong> {sampleCertificate.certificate_number}
                                </div>
                            </div>

                            <div className="mt-5 pt-4 d-flex justify-content-center">
                                <div className="text-center w-50">
                                    <div className="border-bottom border-dark px-4 pb-1 mb-2 fw-bold" style={{ fontFamily: 'serif' }}>
                                        Academic Director
                                    </div>
                                    <small className="text-muted d-block text-uppercase">Dev up academy Authority</small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
