import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import dayjs from 'dayjs';

export default function DesignPreview({ certificate, design }) {
    // We can handle different designs here if needed
    const isIndividual = design === 'individual';

    return (
        <AuthenticatedLayout>
            <Head title={`Design Preview - ${design}`} />

            <div className="container py-5">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h1 className="h3 mb-0 text-gray-800">Design Preview: <span className="text-primary">{design}</span></h1>
                        <p className="text-muted">Previewing how this certificate looks with the selected design.</p>
                    </div>
                    <div className="d-flex gap-2">
                        <button onClick={() => window.history.back()} className="btn btn-outline-secondary">
                            <i className="fas fa-arrow-left me-1"></i> Back
                        </button>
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
                        <div className={`certificate-paper shadow-lg bg-white p-5 m-5 text-center position-relative ${design}`}
                            style={{
                                width: '800px',
                                border: isIndividual ? '15px solid #2c3e50' : '15px solid #1a2a6c',
                                outline: isIndividual ? '2px solid #34495e' : '2px solid #b21f1f'
                            }}>

                            <div className="certificate-decoration opacity-10 position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center" style={{ pointerEvents: 'none' }}>
                                <i className={`fas ${isIndividual ? 'fa-award' : 'fa-graduation-cap'} fa-10x`}></i>
                            </div>

                            <div className="mb-4">
                                <h4 className="text-uppercase tracking-widest text-muted">
                                    {isIndividual ? 'Certificate of Completion' : 'Group Completion Certificate'}
                                </h4>
                                <div className="mt-3 mx-auto" style={{ width: '100px', height: '3px', background: isIndividual ? '#e67e22' : '#fdbb2d' }}></div>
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
                                <br />
                                <span className="badge bg-secondary mt-2">Design: {design}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
