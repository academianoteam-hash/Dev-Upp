import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function MyAssignments({ assignments = [] }) {
    const getStatusBadge = (status) => {
        switch (status) {
            case 'Submitted':
                return <span className="badge bg-success rounded-pill px-3">Submitted</span>;
            case 'Not Submitted':
                return <span className="badge bg-secondary rounded-pill px-3">Not Submitted</span>;
            default:
                return <span className="badge bg-light text-dark border rounded-pill px-3">{status}</span>;
        }
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return '—';
        return new Date(dateStr).toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="My Assignments" />
            <div className="container py-4 min-vh-100 bg-light">
                <div className="d-flex align-items-center justify-content-between mb-4">
                    <div>
                        <h2 className="fw-bold mb-0"><i className="fas fa-tasks text-primary me-2"></i>My Assignments</h2>
                        <p className="text-muted small mb-0">View and submit your course assignments</p>
                    </div>
                </div>

                <div className="row g-4">
                    {assignments.map((assignment) => (
                        <div key={assignment.assignment_id} className="col-12 col-md-6 col-xl-4">
                            <div className="card border-0 shadow-sm rounded-4 h-100 overflow-hidden">
                                <div className="card-body p-4 d-flex flex-column">
                                    <div className="d-flex justify-content-between align-items-start mb-3">
                                        <div className="bg-primary bg-opacity-10 text-primary rounded-3 p-2">
                                            <i className="fas fa-file-alt fa-lg"></i>
                                        </div>
                                        {getStatusBadge(assignment.status)}
                                    </div>

                                    <h5 className="fw-bold mb-1">{assignment.title}</h5>
                                    <p className="text-muted small mb-3 flex-grow-1">
                                        {assignment.description?.length > 100
                                            ? `${assignment.description.substring(0, 100)}...`
                                            : assignment.description}
                                    </p>

                                    <div className="bg-light rounded-3 p-3 mb-4">
                                        <div className="d-flex align-items-center mb-2">
                                            <i className="fas fa-university text-muted me-2 small"></i>
                                            <span className="small fw-medium text-dark">{assignment.course_name}</span>
                                        </div>
                                        <div className="d-flex align-items-center mb-2">
                                            <i className="fas fa-users text-muted me-2 small"></i>
                                            <span className="small text-muted">{assignment.group_name}</span>
                                        </div>
                                        <div className="d-flex align-items-center">
                                            <i className="fas fa-calendar-alt text-muted me-2 small"></i>
                                            <span className="small text-danger fw-bold">Due: {formatDate(assignment.due_date)}</span>
                                        </div>
                                    </div>

                                    {assignment.score !== null && (
                                        <div className="alert alert-info border-0 rounded-3 mb-4 py-2 px-3">
                                            <div className="d-flex justify-content-between align-items-center">
                                                <span className="small fw-bold text-uppercase">Grade</span>
                                                <span className="h5 fw-bold mb-0">{assignment.score} / 100</span>
                                            </div>
                                            {assignment.feedback && (
                                                <div className="mt-2 pt-2 border-top border-info border-opacity-25">
                                                    <p className="small mb-0 italic">"{assignment.feedback}"</p>
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    <div className="d-grid mt-auto">
                                        <Link
                                            href={route('student.submit_assignment', { assignment_id: assignment.assignment_id })}
                                            className={`btn rounded-pill fw-bold ${assignment.status === 'Submitted' ? 'btn-outline-primary' : 'btn-primary'}`}
                                        >
                                            <i className={`fas ${assignment.status === 'Submitted' ? 'fa-edit' : 'fa-upload'} me-2`}></i>
                                            {assignment.status === 'Submitted' ? 'Update Submission' : 'Submit Now'}
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                    {assignments.length === 0 && (
                        <div className="col-12 text-center py-5">
                            <div className="bg-white rounded-5 p-5 shadow-sm inline-block">
                                <i className="fas fa-clipboard-list fa-4x text-light mb-4"></i>
                                <h4 className="fw-bold">No assignments found</h4>
                                <p className="text-muted">You don't have any pending or submitted assignments at the moment.</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
