import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function MyAssignments({ assignments }) {
    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    };

    const getStatusBadgeClass = (status) => {
        switch (status) {
            case 'Graded': return 'bg-success';
            case 'Submitted (Pending Grading)': return 'bg-info';
            case 'Not Submitted': return 'bg-danger';
            default: return 'bg-secondary';
        }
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
                    {assignments.length > 0 ? (
                        assignments.map((item) => (
                            <div key={item.assignment_id} className="col-lg-6 col-xl-4">
                                <div className="card border-0 rounded-4 shadow-sm h-100 assignment-card" style={{ transition: 'all 0.3s ease' }}>
                                    <div className="card-body p-4 d-flex flex-column">
                                        <div className="d-flex justify-content-between align-items-start mb-3">
                                            <span className={`badge rounded-pill px-3 py-2 ${getStatusBadgeClass(item.status)}`}>
                                                {item.status}
                                            </span>
                                            {item.score !== null && (
                                                <div className="text-end">
                                                    <div className="fw-bold fs-5 text-success">{item.score} / {item.max_score || 100}</div>
                                                    <div className="text-muted extra-small">Grade</div>
                                                </div>
                                            )}
                                        </div>

                                        <h5 className="fw-bold text-dark mb-1">{item.title}</h5>
                                        <div className="text-muted small mb-2">
                                            <i className="fas fa-users me-1"></i>{item.group_name} | {item.course_name}
                                        </div>

                                        <div className="mb-3">
                                            <p className="text-muted small mb-0 line-clamp-2">
                                                {item.description || 'No description provided.'}
                                            </p>
                                        </div>

                                        <div className="bg-light rounded-3 p-3 mb-4 mt-auto">
                                            <div className="d-flex justify-content-between mb-2">
                                                <span className="text-muted small">Due Date:</span>
                                                <span className={`small fw-bold ${new Date(item.due_date) < new Date() ? 'text-danger' : 'text-dark'}`}>
                                                    {formatDate(item.due_date)}
                                                </span>
                                            </div>
                                            {item.submission_date && (
                                                <div className="d-flex justify-content-between">
                                                    <span className="text-muted small">Submitted On:</span>
                                                    <span className="small fw-bold text-success">{formatDate(item.submission_date)}</span>
                                                </div>
                                            )}
                                        </div>

                                        <div className="d-grid gap-2">
                                            {item.status === 'Not Submitted' || item.status === 'Submitted (Pending Grading)' ? (
                                                <Link
                                                    href={route('assignments.submit', item.uuid ?? item.assignment_id)}
                                                    className={`btn rounded-pill fw-bold ${item.submission_id ? 'btn-outline-info' : 'btn-primary'}`}
                                                >
                                                    <i className={`fas fa-${item.submission_id ? 'edit' : 'upload'} me-2`}></i>
                                                    {item.submission_id ? 'Update Submission' : 'Submit Assignment'}
                                                </Link>
                                            ) : (
                                                <Link
                                                    href={route('assignments.submit', item.uuid ?? item.assignment_id)}
                                                    className="btn btn-outline-success rounded-pill fw-bold"
                                                >
                                                    <i className="fas fa-eye me-2"></i>View Grade & Feedback
                                                </Link>
                                            )}

                                            {item.teacher_file && (
                                                <a
                                                    href={`/laravel/public/${item.teacher_file}`}
                                                    target="_blank"
                                                    className="btn btn-link btn-sm text-decoration-none text-muted"
                                                >
                                                    <i className="fas fa-download me-1"></i>Download Assignment File
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-12 text-center py-5">
                            <i className="fas fa-tasks fa-4x text-muted mb-3 opacity-25"></i>
                            <h4 className="text-muted">No assignments found</h4>
                            <p className="text-muted">You have no assignments assigned yet.</p>
                        </div>
                    )}
                </div>
            </div>

            <style>{`
                .assignment-card:hover { transform: translateY(-5px); box-shadow: 0 10px 20px rgba(0,0,0,0.1) !important; }
                .extra-small { font-size: 0.7rem; }
                .line-clamp-2 {
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
            `}</style>
        </AuthenticatedLayout>
    );
}
