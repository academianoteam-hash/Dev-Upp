import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function AssignmentCreate({ group, session }) {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        description: '',
        due_date: '',
        group_id: group.group_id,
        session_id: session.session_id,
        teacher_file: null,
    });

    const [fileName, setFileName] = useState('');

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('teacher_file', file);
            setFileName(file.name);
        }
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('assignments.store'), {
            forceFormData: true,
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Create Assignment - Dev up academy`} />

            <div className="container-fluid py-4 min-vh-100 theme-card">
                {/* Header */}
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 fw-bold theme-text-main">
                        <i className="fas fa-plus-circle text-primary me-2"></i>
                        Create Assignment
                    </h1>
                    <Link
                        href={route('sessions.show', session.uuid ?? session.session_id)}
                        className="btn theme-badge-bg theme-text-main rounded-pill shadow-sm fw-bold px-3 border theme-border"
                    >
                        <i className="fas fa-arrow-left me-1"></i> Back to Session
                    </Link>
                </div>

                {/* Context Info */}
                <div className="theme-badge-bg border theme-border rounded-4 shadow-sm mb-4 d-flex align-items-center p-3">
                    <i className="fas fa-info-circle fs-5 me-3 text-info"></i>
                    <div className="theme-text-main">
                        Creating assignment for session: <strong className="text-primary">{session.topic}</strong>
                        {' '}in group: <strong className="text-primary">{group.group_name}</strong>
                    </div>
                </div>

                {/* Form Card */}
                <div className="card shadow-sm border theme-border rounded-4 theme-card">
                    <div className="card-body p-4 p-md-5">
                        <form onSubmit={submit}>
                            <input type="hidden" value={data.group_id} name="group_id" />
                            <input type="hidden" value={data.session_id} name="session_id" />

                            {/* Title */}
                            <div className="mb-4">
                                <label className="form-label fw-semibold theme-text-main">
                                    Assignment Title <span className="text-danger">*</span>
                                </label>
                                <input
                                    type="text"
                                    className={`form-control form-control-lg rounded-3 theme-badge-bg theme-text-main theme-border ${errors.title ? 'is-invalid' : ''}`}
                                    value={data.title}
                                    onChange={e => setData('title', e.target.value)}
                                    placeholder="Enter assignment title..."
                                    required
                                />
                                {errors.title && <div className="invalid-feedback">{errors.title}</div>}
                            </div>

                            {/* Description */}
                            <div className="mb-4">
                                <label className="form-label fw-semibold theme-text-main">Description / Instructions</label>
                                <textarea
                                    className={`form-control rounded-3 theme-badge-bg theme-text-main theme-border ${errors.description ? 'is-invalid' : ''}`}
                                    rows="5"
                                    value={data.description}
                                    onChange={e => setData('description', e.target.value)}
                                    placeholder="Explain the assignment requirements, instructions, and expectations..."
                                />
                                {errors.description && <div className="invalid-feedback">{errors.description}</div>}
                            </div>

                            {/* Due Date */}
                            <div className="mb-4">
                                <label className="form-label fw-semibold theme-text-main">
                                    Due Date <span className="text-danger">*</span>
                                </label>
                                <input
                                    type="date"
                                    className={`form-control rounded-3 theme-badge-bg theme-text-main theme-border ${errors.due_date ? 'is-invalid' : ''}`}
                                    value={data.due_date}
                                    onChange={e => setData('due_date', e.target.value)}
                                    min={new Date().toISOString().split('T')[0]}
                                    required
                                />
                                {errors.due_date && <div className="invalid-feedback">{errors.due_date}</div>}
                            </div>

                            {/* File Upload */}
                            <div className="mb-4">
                                <label className="form-label fw-semibold theme-text-main">Assignment File (optional)</label>
                                <div className={`border rounded-3 p-4 text-center theme-border ${errors.teacher_file ? 'border-danger' : 'border-dashed'}`}
                                    style={{ borderStyle: 'dashed', cursor: 'pointer' }}
                                    onClick={() => document.getElementById('assignment-file').click()}
                                >
                                    <i className="fas fa-cloud-upload-alt fa-2x text-muted mb-2"></i>
                                    <div className="text-muted">
                                        {fileName ? (
                                            <span className="text-success fw-medium">
                                                <i className="fas fa-clipboard-check me-2"></i>{fileName}
                                            </span>
                                        ) : (
                                            <>
                                                Click to upload or drag and drop<br />
                                                <small>PDF, DOC, DOCX, TXT, JPG, PNG (max 10MB)</small>
                                            </>
                                        )}
                                    </div>
                                    <input
                                        id="assignment-file"
                                        type="file"
                                        className="d-none"
                                        accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png"
                                        onChange={handleFileChange}
                                    />
                                </div>
                                {errors.teacher_file && <div className="text-danger small mt-1">{errors.teacher_file}</div>}
                            </div>

                            {/* Submit Button */}
                            <div className="d-flex gap-3">
                                <button
                                    type="submit"
                                    className="btn btn-primary btn-lg rounded-pill px-5 shadow-sm fw-bold"
                                    disabled={processing}
                                >
                                    {processing ? (
                                        <><span className="spinner-border spinner-border-sm me-2"></span>Creating...</>
                                    ) : (
                                        <><i className="fas fa-save me-2"></i>Create Assignment</>
                                    )}
                                </button>
                                <Link
                                    href={route('sessions.show', session.uuid ?? session.session_id)}
                                    className="btn theme-badge-bg theme-text-main border theme-border btn-lg rounded-pill px-4 fw-bold"
                                >
                                    Cancel
                                </Link>
                            </div>
                        </form>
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
                
                .border-dashed { border-style: dashed !important; }
                .form-control:focus { background-color: var(--badge-bg); color: var(--text-main); }
                `
            }} />
        </AuthenticatedLayout>
    );
}
