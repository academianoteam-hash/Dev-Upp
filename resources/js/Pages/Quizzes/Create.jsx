import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function QuizCreate({ session }) {
    const { data, setData, post, processing, errors } = useForm({
        session_id: session.session_id,
        title: '',
        description: '',
        time_limit: 30,
        max_attempts: 1,
        is_public: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('quizzes.store'));
    };

    // Format date similar to backend Carbon
    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Add New Quiz - Dev up academy" />

            <div className="container-fluid py-4 min-vh-100 theme-card">
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 theme-text-main fw-bold">
                        <i className="fas fa-plus-circle text-primary me-2"></i>
                        Add New Quiz
                    </h1>
                    <div className="btn-toolbar mb-2 mb-md-0">
                        <Link
                            href={route('sessions.show', session.uuid ?? session.session_id)}
                            className="btn theme-badge-bg theme-text-main border theme-border shadow-sm rounded-pill fw-bold px-3"
                        >
                            <i className="fas fa-arrow-left me-1"></i> Back to Session
                        </Link>
                    </div>
                </div>

                <div className="row justify-content-center">
                    <div className="col-md-10">
                        {session && (
                            <div className="card shadow-sm border theme-border rounded-4 mb-4 theme-card">
                                <div className="card-header theme-card py-3 border-bottom theme-border">
                                    <h5 className="mb-0 fw-bold theme-text-main">Session Information</h5>
                                </div>
                                <div className="card-body p-4 theme-badge-bg rounded-bottom-4">
                                    <div className="row">
                                        <div className="col-md-4">
                                            <p className="mb-2"><strong className="text-muted text-uppercase small">Group:</strong> <span className="fw-bold fs-6 theme-text-main">{session.group?.group_name || 'N/A'}</span></p>
                                        </div>
                                        <div className="col-md-4">
                                            <p className="mb-2"><strong className="text-muted text-uppercase small">Date:</strong> <span className="fw-bold fs-6 theme-text-main">{formatDate(session.session_date)}</span></p>
                                        </div>
                                        <div className="col-md-4">
                                            <p className="mb-2"><strong className="text-muted text-uppercase small">Topic:</strong> <span className="fw-bold fs-6 theme-text-main">{session.topic || 'N/A'}</span></p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="card shadow border theme-border rounded-4 theme-card">
                            <div className="card-header theme-card py-3 border-bottom theme-border">
                                <h5 className="mb-0 fw-bold theme-text-main">Quiz Details</h5>
                            </div>
                            <div className="card-body p-4">
                                <form onSubmit={submit}>
                                    <div className="mb-4">
                                        <label htmlFor="title" className="form-label fw-bold text-muted small">Quiz Title <span className="text-danger">*</span></label>
                                        <input
                                            type="text"
                                            className={`form-control theme-badge-bg theme-text-main theme-border ${errors.title ? 'is-invalid' : ''}`}
                                            id="title"
                                            value={data.title}
                                            onChange={e => setData('title', e.target.value)}
                                            required
                                        />
                                        {errors.title && <div className="invalid-feedback">{errors.title}</div>}
                                    </div>

                                    <div className="mb-4">
                                        <label htmlFor="description" className="form-label fw-bold text-muted small">Description</label>
                                        <textarea
                                            className={`form-control theme-badge-bg theme-text-main theme-border ${errors.description ? 'is-invalid' : ''}`}
                                            id="description"
                                            rows="3"
                                            value={data.description}
                                            onChange={e => setData('description', e.target.value)}
                                        ></textarea>
                                        {errors.description && <div className="invalid-feedback">{errors.description}</div>}
                                    </div>

                                    <div className="row">
                                        <div className="col-md-6 mb-4">
                                            <label htmlFor="time_limit" className="form-label fw-bold text-muted small">Time Limit (minutes)</label>
                                            <div className="input-group">
                                                <input
                                                    type="number"
                                                    className={`form-control theme-badge-bg theme-text-main theme-border ${errors.time_limit ? 'is-invalid' : ''}`}
                                                    id="time_limit"
                                                    min="0"
                                                    value={data.time_limit}
                                                    onChange={e => setData('time_limit', e.target.value)}
                                                />
                                                <span className="input-group-text theme-badge-bg theme-text-main theme-border"><i className="fas fa-clock"></i></span>
                                                {errors.time_limit && <div className="invalid-feedback">{errors.time_limit}</div>}
                                            </div>
                                            <small className="text-muted mt-1 d-block"><i className="fas fa-info-circle me-1"></i>Set to 0 for no time limit</small>
                                        </div>

                                        <div className="col-md-6 mb-4">
                                            <label htmlFor="max_attempts" className="form-label fw-bold text-muted small">Max Attempts</label>
                                            <div className="input-group">
                                                <input
                                                    type="number"
                                                    className={`form-control theme-badge-bg theme-text-main theme-border ${errors.max_attempts ? 'is-invalid' : ''}`}
                                                    id="max_attempts"
                                                    min="1"
                                                    value={data.max_attempts}
                                                    onChange={e => setData('max_attempts', e.target.value)}
                                                />
                                                <span className="input-group-text theme-badge-bg theme-text-main theme-border"><i className="fas fa-redo"></i></span>
                                                {errors.max_attempts && <div className="invalid-feedback">{errors.max_attempts}</div>}
                                            </div>
                                        </div>

                                        <div className="col-md-12 mb-4">
                                            <div className="form-check form-switch p-3 theme-badge-bg rounded d-flex align-items-center border theme-border">
                                                <input
                                                    type="checkbox"
                                                    className="form-check-input mt-0 me-3 ms-0"
                                                    role="switch"
                                                    id="is_public"
                                                    checked={data.is_public}
                                                    onChange={e => setData('is_public', e.target.checked)}
                                                    style={{ width: '2.5em', height: '1.25em' }}
                                                />
                                                <div>
                                                    <label className="form-check-label fw-bold theme-text-main mb-0 d-block" htmlFor="is_public">Public Quiz</label>
                                                    <small className="text-muted">If public, the quiz can be shared and attempted by anyone with the link.</small>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="d-flex justify-content-end mt-4">
                                        <button
                                            type="submit"
                                            className="btn btn-primary px-4 fw-bold rounded-pill shadow-sm"
                                            disabled={processing}
                                        >
                                            {processing ? (
                                                <><span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Creating...</>
                                            ) : (
                                                <><i className="fas fa-save me-2"></i>Create Quiz</>
                                            )}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                :root {
                    --bg-main: #f8fafc;
                    --text-main: #1e293b;
                    --card-bg: #ffffff;
                    --border-color: #e2e8f0;
                    --badge-bg: #f1f5f9;
                }

                [data-bs-theme='dark'] {
                    --bg-main: #0f172a;
                    --text-main: #f1f5f9;
                    --card-bg: #1e293b;
                    --border-color: #334155;
                    --badge-bg: #2d3748;
                }

                .theme-card { background-color: var(--card-bg) !important; color: var(--text-main) !important; }
                .theme-text-main { color: var(--text-main) !important; }
                .theme-border { border-color: var(--border-color) !important; }
                .theme-badge-bg { background-color: var(--badge-bg) !important; }
                
                .form-control:focus { background-color: var(--badge-bg); color: var(--text-main); }
                .input-group-text { border-color: var(--border-color); }
                `
            }} />
        </AuthenticatedLayout>
    );
}
