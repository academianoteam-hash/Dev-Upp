import React from 'react';
import { Head, Link } from '@inertiajs/react';

export default function RegistrationSuccess({ studentData }) {
    return (
        <div className="min-vh-100 d-flex align-items-center py-5" style={{ background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' }}>
            <Head title="Registration Successful - ICT Academy" />

            <div className="container" style={{ maxWidth: '800px' }}>
                <div className="bg-white rounded-5 shadow-lg overflow-hidden border-0 text-center p-5">
                    <div className="mb-4">
                        <div className="bg-success-subtle text-success rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: '100px', height: '100px' }}>
                            <i className="fas fa-check-circle fa-4x"></i>
                        </div>
                    </div>

                    <h1 className="fw-bold text-success mb-2">Registration Successful! 🎉</h1>
                    <p className="lead text-muted mb-5">Your application is being reviewed. We'll activate your account within 24 hours.</p>

                    <div className="bg-light rounded-4 p-4 text-start mb-5">
                        <h5 className="fw-bold mb-4 pb-2 border-bottom"><i className="fas fa-id-card me-2 text-primary"></i> Application Summary</h5>
                        <div className="row g-3">
                            <div className="col-md-6">
                                <label className="text-muted smaller d-block mb-1">Full Name</label>
                                <div className="fw-bold">{studentData.student_name}</div>
                            </div>
                            <div className="col-md-6">
                                <label className="text-muted smaller d-block mb-1">Username (For Login)</label>
                                <div className="fw-bold text-primary">{studentData.username}</div>
                            </div>
                            <div className="col-md-6">
                                <label className="text-muted smaller d-block mb-1">Interested Course</label>
                                <div className="fw-bold">{studentData.course_name}</div>
                            </div>
                            <div className="col-md-6">
                                <label className="text-muted smaller d-block mb-1">Email</label>
                                <div className="fw-bold">{studentData.email}</div>
                            </div>
                        </div>
                    </div>

                    <div className="alert alert-warning border-0 rounded-4 mb-4 d-flex align-items-center text-start">
                        <i className="fas fa-exclamation-triangle me-3 fs-4"></i>
                        <div className="small">
                            <strong>Important:</strong> You cannot login until an administrator reviews and activates your account. You will receive an email once it's ready.
                        </div>
                    </div>

                    <div className="d-grid gap-2 d-md-flex justify-content-center mt-5">
                        <Link href="/loginpage" className="btn btn-primary px-5 py-3 rounded-pill fw-bold shadow-sm">
                            Go to Login Page
                        </Link>
                        <Link href="/" className="btn btn-outline-secondary px-5 py-3 rounded-pill fw-bold">
                            Back to Home
                        </Link>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .bg-success-subtle { background-color: #e8f5e9; }
                .smaller { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.5px; }
            `}} />
        </div>
    );
}
