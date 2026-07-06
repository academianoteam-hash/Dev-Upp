import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function StudentIndex({ assignments }) {
    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    };

    const isOverdue = (dueDate, status) => {
        if (!dueDate || status === 'Submitted') return false;
        return new Date(dueDate) < new Date();
    };

    return (
        <AuthenticatedLayout>
            <Head title="My Assignments - Dev up academy" />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                {/* Header */}
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 fw-bold text-dark">
                        <i className="fas fa-tasks text-primary me-2"></i>
                        My Assignments
                    </h1>
                    <Link href={route('student.dashboard')} className="btn btn-outline-secondary rounded-pill shadow-sm fw-bold px-3">
                        <i className="fas fa-arrow-left me-1"></i> Dashboard
                    </Link>
                </div>

                {/* Assignments List */}
                <div className="row g-4">
                    {assignments.length === 0 ? (
                        <div className="col-12">
                            <div className="card shadow-sm border-0 rounded-4 py-5 text-center">
                                <div className="card-body">
                                    <i className="fas fa-tasks fa-4x text-muted mb-4 opacity-25"></i>
                                    <h4 className="text-muted fw-bold">No Assignments Assigned</h4>
                                    <p className="text-muted">You don't have any assignments at the moment.</p>
                                </div>
                            </div>
                        </div>
                    ) : (
                        assignments.map(assignment => (
                            <div key={assignment.assignment_id} className="col-md-6 col-xl-4">
                                <div className="card h-100 border-0 rounded-4 shadow-sm assignment-card"
                                    style={{ transition: 'all 0.3s ease' }}>
                                    <div className="card-body p-4 d-flex flex-column">
                                        <div className="d-flex justify-content-between align-items-start mb-3">
                                            <span className={`badge rounded-pill px-3 py-2 ${assignment.status === 'Submitted'
                                                    ? 'bg-success-subtle text-success'
                                                    : (isOverdue(assignment.due_date, assignment.status) ? 'bg-danger-subtle text-danger' : 'bg-warning-subtle text-warning-emphasis')
                                                }`}>
                                                {assignment.status}
                                            </span>
                                            {assignment.score !== null && (
                                                <span className="fw-bold text-primary">
                                                    Grade: {assignment.score}
                                                </span>
                                            )}
                                        </div>

                                        <h5 className="fw-bold text-dark mb-2">{assignment.title}</h5>
                                        <p className="text-muted small mb-3">
                                            <i className="fas fa-users me-1"></i> {assignment.group_name} | {assignment.course_name}
                                        </p>

                                        <p className="text-muted small mb-4 flex-grow-1">
                                            {assignment.description?.substring(0, 120)}
                                            {assignment.description?.length > 120 ? '...' : ''}
                                        </p>

                                        <div className="border-top pt-3 mt-auto">
                                            <div className="d-flex justify-content-between align-items-center mb-3">
                                                <div className="small text-muted">
                                                    <i className="fas fa-calendar-alt me-1"></i>
                                                    Due: {formatDate(assignment.due_date)}
                                                </div>
                                                {assignment.teacher_file && (
                                                    <a href={`/${assignment.teacher_file}`} target="_blank" className="small text-primary text-decoration-none fw-bold">
                                                        <i className="fas fa-paperclip me-1"></i> Material
                                                    </a>
                                                )}
                                            </div>

                                            <div className="d-grid">
                                                <Link
                                                    href={route('assignments.submit_page', { assignment_id: assignment.assignment_id })}
                                                    className={`btn rounded-pill fw-bold shadow-sm ${assignment.status === 'Submitted' ? 'btn-outline-primary' : 'btn-primary'
                                                        }`}
                                                >
                                                    {assignment.status === 'Submitted' ? 'Update Submission' : 'Submit Assignment'}
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            <style>{`
                .assignment-card:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 8px 30px rgba(0,0,0,0.12) !important;
                }
            `}</style>
        </AuthenticatedLayout>
    );
}
