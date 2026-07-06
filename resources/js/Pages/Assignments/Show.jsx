import React, { useState } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function AssignmentShow({ assignment, submissions }) {
    const [gradingSubmission, setGradingSubmission] = useState(null);
    const { data, setData, post, processing, errors, reset } = useForm({
        submission_id: '',
        score: '',
        feedback: '',
    });

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    };

    const isOverdue = new Date(assignment.due_date) < new Date();

    const openGradeModal = (submission) => {
        setGradingSubmission(submission);
        setData({
            submission_id: submission.submission_id,
            score: submission.score ?? '',
            feedback: submission.feedback ?? '',
        });
    };

    const submitGrade = (e) => {
        e.preventDefault();
        post(route('assignments.grade_submission'), {
            onSuccess: () => {
                setGradingSubmission(null);
                reset();
            },
        });
    };

    const getStatusBadge = (submission) => {
        if (submission.score !== null && submission.score !== undefined) {
            return <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-3">Graded: {submission.score}</span>;
        }
        return <span className="badge bg-warning-subtle text-warning border border-warning-subtle rounded-pill px-3">Pending Review</span>;
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Assignment: ${assignment.title} - Dev up academy`} />

            <div className="container-fluid py-4 min-vh-100 theme-bg">
                {/* Header */}
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 fw-bold theme-text-main">
                        <i className="fas fa-tasks text-primary me-2"></i>
                        Assignment Details
                    </h1>
                    <div className="d-flex gap-2">
                        <Link href={route('assignments.edit', assignment.uuid ?? assignment.assignment_id)} className="btn theme-badge-bg theme-text-main border theme-border rounded-pill shadow-sm fw-bold px-3">
                            <i className="fas fa-edit me-1 text-warning"></i> Edit Assignment
                        </Link>
                        <Link href={route('assignments.index')} className="btn theme-badge-bg theme-text-main border theme-border rounded-pill shadow-sm fw-bold px-3">
                            <i className="fas fa-arrow-left me-1"></i> Back to Assignments
                        </Link>
                    </div>
                </div>

                {/* Assignment Info Card */}
                <div className="card shadow-sm border theme-border theme-card rounded-4 mb-4">
                    <div className="card-body p-4">
                        <div className="row g-4">
                            <div className="col-md-8">
                                <h3 className="fw-bold theme-text-main mb-2">{assignment.title}</h3>
                                {assignment.description && (
                                    <p className="text-muted mb-3">{assignment.description}</p>
                                )}
                                <div className="d-flex flex-wrap gap-3">
                                    <div>
                                        <div className="text-muted small text-uppercase fw-semibold">Group</div>
                                        <div className="fw-medium theme-text-main">{assignment.group_name}</div>
                                    </div>
                                    <div>
                                        <div className="text-muted small text-uppercase fw-semibold">Course</div>
                                        <div className="fw-medium theme-text-main">{assignment.course_name}</div>
                                    </div>
                                    {assignment.session_topic && (
                                        <div>
                                            <div className="text-muted small text-uppercase fw-semibold">Session</div>
                                            <div className="fw-medium theme-text-main">{assignment.session_topic}</div>
                                        </div>
                                    )}
                                    <div>
                                        <div className="text-muted small text-uppercase fw-semibold">Max Score</div>
                                        <div className="fw-medium theme-text-main">{assignment.assignment_max_score ?? 100}</div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 text-md-end">
                                <div className="mb-2">
                                    <span className={`badge rounded-pill px-3 py-2 fs-6 ${isOverdue ? 'bg-danger-subtle text-danger' : 'bg-success-subtle text-success'}`}>
                                        <i className={`fas fa-${isOverdue ? 'exclamation-triangle' : 'calendar-check'} me-2`}></i>
                                        {isOverdue ? 'Overdue' : 'Active'}
                                    </span>
                                </div>
                                <div className="text-muted small">
                                    <div className="mb-1">Due Date:</div>
                                    <div className="fw-bold theme-text-main fs-6">{formatDate(assignment.due_date)}</div>
                                </div>
                                {assignment.teacher_file && (
                                    <div className="mt-3">
                                        <a href={`/${assignment.teacher_file}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline-primary btn-sm rounded-pill px-3">
                                            <i className="fas fa-file-download me-2"></i> Download Attachment
                                        </a>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Submissions Card */}
                <div className="card shadow-sm border theme-border rounded-4 theme-card">
                    <div className="card-header theme-card py-3 border-bottom theme-border d-flex justify-content-between align-items-center">
                        <h5 className="mb-0 fw-bold theme-text-main">
                            <i className="fas fa-file-alt text-success me-2"></i>
                            Submissions
                            <span className="badge bg-success rounded-pill ms-2">{submissions?.length ?? 0}</span>
                        </h5>
                    </div>
                    <div className="card-body p-0">
                        {!submissions || submissions.length === 0 ? (
                            <div className="d-flex flex-column align-items-center justify-content-center py-5 text-center">
                                <i className="fas fa-inbox fa-4x text-muted mb-4"></i>
                                <h4 className="text-muted fw-bold">No Submissions Yet</h4>
                                <p className="text-muted">No students have submitted this assignment yet.</p>
                            </div>
                        ) : (
                            <div className="table-responsive">
                                <table className="table table-hover align-middle mb-0 theme-text-main">
                                    <thead className="theme-badge-bg text-muted small text-uppercase theme-border">
                                        <tr>
                                            <th className="px-4 py-3 theme-text-main">Student</th>
                                            <th className="px-4 py-3 theme-text-main">Submitted At</th>
                                            <th className="px-4 py-3 theme-text-main">Status</th>
                                            <th className="px-4 py-3 theme-text-main">Files</th>
                                            <th className="px-4 py-3 theme-text-main">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="border-top-0 theme-border">
                                        {submissions.map(sub => {
                                            let filePaths = [];
                                            try { filePaths = JSON.parse(sub.file_path || '[]'); } catch (e) { }
                                            return (
                                                <tr key={sub.submission_id} className="theme-border">
                                                    <td className="px-4 py-3">
                                                        <div className="fw-semibold theme-text-main">{sub.student_name}</div>
                                                        <div className="text-muted small">{sub.email}</div>
                                                    </td>
                                                    <td className="px-4 py-3 theme-text-main">
                                                        <span className="small">{formatDate(sub.submission_date)}</span>
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        {getStatusBadge(sub)}
                                                        {sub.graded_at && (
                                                            <div className="text-muted small mt-1">
                                                                Graded: {formatDate(sub.graded_at)}
                                                            </div>
                                                        )}
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        {Array.isArray(filePaths) && filePaths.length > 0 ? (
                                                            <div className="d-flex flex-column gap-1">
                                                                {filePaths.map((fp, idx) => (
                                                                    <a
                                                                        key={idx}
                                                                        href={`/laravel/public/${typeof fp === 'string' ? fp : fp.path}`}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        className="btn btn-outline-secondary btn-sm rounded-pill py-0 px-2"
                                                                    >
                                                                        <i className="fas fa-file me-1"></i>
                                                                        {typeof fp === 'object' && fp.name ? fp.name : `File ${idx + 1}`}
                                                                    </a>
                                                                ))}
                                                            </div>
                                                        ) : (
                                                            <span className="text-muted small">No files</span>
                                                        )}
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <button
                                                            className="btn btn-sm btn-primary rounded-pill px-3"
                                                            onClick={() => openGradeModal(sub)}
                                                        >
                                                            <i className="fas fa-star me-1"></i>
                                                            {sub.score !== null && sub.score !== undefined ? 'Update Grade' : 'Grade'}
                                                        </button>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Grade Modal */}
            {gradingSubmission && (
                <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content rounded-4 border theme-border shadow-lg theme-card">
                            <div className="modal-header border-0 pb-0">
                                <h5 className="modal-title fw-bold theme-text-main">
                                    <i className="fas fa-star text-warning me-2"></i>
                                    Grade Submission — {gradingSubmission.student_name}
                                </h5>
                                <button type="button" className="btn-close" onClick={() => setGradingSubmission(null)}></button>
                            </div>
                            <form onSubmit={submitGrade}>
                                <div className="modal-body theme-text-main">
                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">
                                            Score <span className="text-muted fw-normal">/ {assignment.assignment_max_score ?? 100}</span>
                                        </label>
                                        <input
                                            type="number"
                                            className={`form-control theme-card border theme-border theme-text-main rounded-3 ${errors.score ? 'is-invalid' : ''}`}
                                            value={data.score}
                                            onChange={e => setData('score', e.target.value)}
                                            min="0"
                                            max={assignment.assignment_max_score ?? 100}
                                            required
                                        />
                                        {errors.score && <div className="invalid-feedback">{errors.score}</div>}
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">Feedback (optional)</label>
                                        <textarea
                                            className="form-control theme-card border theme-border theme-text-main rounded-3"
                                            rows="3"
                                            value={data.feedback}
                                            onChange={e => setData('feedback', e.target.value)}
                                            placeholder="Provide feedback to the student..."
                                        />
                                    </div>
                                </div>
                                <div className="modal-footer border-0">
                                    <button type="button" className="btn btn-outline-secondary rounded-pill" onClick={() => setGradingSubmission(null)}>
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-primary rounded-pill px-4" disabled={processing}>
                                        {processing ? (
                                            <><span className="spinner-border spinner-border-sm me-2"></span>Saving...</>
                                        ) : (
                                            <><i className="fas fa-save me-1"></i> Save Grade</>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}
