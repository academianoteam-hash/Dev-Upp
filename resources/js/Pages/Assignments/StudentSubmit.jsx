import React, { useState, useRef } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function AssignmentStudentSubmit({ assignment, submission }) {
    const [dragOver, setDragOver] = useState(false);
    const [fileNames, setFileNames] = useState([]);
    const fileInputRef = useRef(null);

    const { data, setData, post, processing, errors } = useForm({
        assignment_id: assignment.assignment_id,
        message: submission?.feedback ?? '',
        files: [],
    });

    const isOverdue = new Date(assignment.due_date) < new Date();
    const alreadySubmitted = !!submission?.submission_id;
    const isGraded = submission?.score !== null && submission?.score !== undefined;

    const formatDate = (d) => {
        if (!d) return 'N/A';
        return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    };

    const handleFiles = (files) => {
        const fileArray = Array.from(files);
        setData('files', fileArray);
        setFileNames(fileArray.map(f => f.name));
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setDragOver(false);
        handleFiles(e.dataTransfer.files);
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('assignments.submit', assignment.uuid ?? assignment.assignment_id), {
            forceFormData: true,
        });
    };

    let existingFiles = [];
    try { existingFiles = JSON.parse(submission?.file_path || '[]'); } catch (e) { }

    return (
        <AuthenticatedLayout>
            <Head title={`Submit Assignment: ${assignment.title} - Dev up academy`} />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                {/* Header */}
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 fw-bold text-dark">
                        <i className="fas fa-upload text-primary me-2"></i>
                        Submit Assignment
                    </h1>
                    <Link href={route('student.my_assignments')} className="btn btn-outline-secondary rounded-pill shadow-sm fw-bold px-3">
                        <i className="fas fa-arrow-left me-1"></i> My Assignments
                    </Link>
                </div>

                {/* Due Date Alert */}
                {isOverdue && (
                    <div className="alert alert-danger border-0 rounded-4 shadow-sm mb-4">
                        <i className="fas fa-exclamation-triangle me-2"></i>
                        This assignment was due on <strong>{formatDate(assignment.due_date)}</strong>. Late submissions may not be accepted.
                    </div>
                )}

                {/* Assignment Info Card */}
                <div className="card shadow-sm border-0 rounded-4 mb-4">
                    <div className="card-body p-4">
                        <h3 className="fw-bold text-dark mb-3">{assignment.title}</h3>
                        {assignment.description && (
                            <div className="mb-3">
                                <h6 className="text-muted fw-semibold text-uppercase small">Instructions</h6>
                                <p className="text-dark">{assignment.description}</p>
                            </div>
                        )}
                        <div className="d-flex flex-wrap gap-4">
                            <div>
                                <div className="text-muted small text-uppercase fw-semibold">Group</div>
                                <div className="fw-medium">{assignment.group_name}</div>
                            </div>
                            <div>
                                <div className="text-muted small text-uppercase fw-semibold">Due Date</div>
                                <div className={`fw-medium ${isOverdue ? 'text-danger' : 'text-success'}`}>
                                    <i className={`fas fa-${isOverdue ? 'exclamation-circle' : 'calendar-check'} me-1`}></i>
                                    {formatDate(assignment.due_date)}
                                </div>
                            </div>
                        </div>

                        {/* Teacher's file */}
                        {assignment.teacher_file && (
                            <div className="mt-3">
                                <a
                                    href={`/laravel/public/${assignment.teacher_file}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-outline-primary btn-sm rounded-pill"
                                >
                                    <i className="fas fa-download me-1"></i> Download Assignment File
                                </a>
                            </div>
                        )}
                    </div>
                </div>

                {/* Graded Result Card (if graded) */}
                {isGraded && (
                    <div className="card shadow-sm border-0 rounded-4 mb-4 border-success-subtle">
                        <div className="card-body p-4">
                            <h5 className="fw-bold text-success mb-3">
                                <i className="fas fa-star me-2"></i>Your Grade
                            </h5>
                            <div className="d-flex align-items-center gap-4">
                                <div
                                    className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold shadow"
                                    style={{
                                        width: 80, height: 80,
                                        background: 'linear-gradient(135deg, #28a745, #20c997)',
                                        fontSize: '1.3rem'
                                    }}
                                >
                                    {submission.score}
                                </div>
                                <div>
                                    <div className="fw-bold fs-5">Score: {submission.score} / {assignment.assignment_max_score ?? 100}</div>
                                    {submission.feedback && (
                                        <div className="text-muted mt-1">{submission.feedback}</div>
                                    )}
                                    <div className="text-muted small mt-1">Graded: {formatDate(submission.graded_at)}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Previous Submission */}
                {alreadySubmitted && !isGraded && (
                    <div className="alert alert-info border-0 rounded-4 shadow-sm mb-4">
                        <i className="fas fa-info-circle me-2"></i>
                        You already submitted this assignment on <strong>{formatDate(submission?.submission_date)}</strong>.
                        You can resubmit to update your work.
                        {existingFiles.length > 0 && (
                            <div className="mt-2">
                                <strong>Previous files:</strong>
                                <div className="d-flex flex-wrap gap-2 mt-1">
                                    {existingFiles.map((fp, i) => (
                                        <a
                                            key={i}
                                            href={`/laravel/public/${typeof fp === 'string' ? fp : fp.path}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn btn-outline-secondary btn-sm rounded-pill"
                                        >
                                            <i className="fas fa-file me-1"></i>
                                            {typeof fp === 'object' && fp.name ? fp.name : `File ${i + 1}`}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Submission Form */}
                <div className="card shadow-sm border-0 rounded-4">
                    <div className="card-header bg-white py-3 border-bottom">
                        <h5 className="mb-0 fw-bold text-dark">
                            <i className="fas fa-upload text-success me-2"></i>
                            {alreadySubmitted ? 'Update Your Submission' : 'Submit Your Work'}
                        </h5>
                    </div>
                    <div className="card-body p-4 p-md-5">
                        <form onSubmit={submit}>
                            <input type="hidden" name="assignment_id" value={data.assignment_id} />

                            {/* File Upload Area */}
                            <div className="mb-4">
                                <label className="form-label fw-semibold">
                                    Upload Files <span className="text-danger">*</span>
                                </label>
                                <div
                                    className={`border rounded-4 p-5 text-center transition ${dragOver ? 'border-primary bg-primary-subtle' : 'bg-light'}`}
                                    style={{ borderStyle: 'dashed', cursor: 'pointer', borderWidth: 2 }}
                                    onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                                    onDragLeave={() => setDragOver(false)}
                                    onDrop={handleDrop}
                                    onClick={() => fileInputRef.current?.click()}
                                >
                                    <i className="fas fa-cloud-upload-alt fa-3x text-primary mb-3"></i>
                                    <h5 className="fw-bold text-dark">Drag & Drop files here</h5>
                                    <p className="text-muted mb-3">or click to browse</p>
                                    <p className="text-muted small">
                                        Accepted: PDF, DOC, DOCX, TXT, PNG, JPG, ZIP, RAR, 7Z (max 15MB each)
                                    </p>

                                    {fileNames.length > 0 && (
                                        <div className="mt-3">
                                            {fileNames.map((name, i) => (
                                                <span key={i} className="badge bg-success-subtle text-success border border-success-subtle me-2 mb-1 px-3 py-2">
                                                    <i className="fas fa-clipboard-check me-1"></i>{name}
                                                </span>
                                            ))}
                                        </div>
                                    )}

                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        name="files[]"
                                        className="d-none"
                                        multiple
                                        accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg,.gif,.zip,.rar,.7z"
                                        onChange={e => handleFiles(e.target.files)}
                                    />
                                </div>
                                {errors.files && <div className="text-danger small mt-1">{errors.files}</div>}
                            </div>

                            {/* Message */}
                            <div className="mb-4">
                                <label className="form-label fw-semibold">Message / Notes (optional)</label>
                                <textarea
                                    className="form-control rounded-3"
                                    rows="3"
                                    value={data.message}
                                    onChange={e => setData('message', e.target.value)}
                                    placeholder="Add any notes or comments about your submission..."
                                />
                            </div>

                            {/* Submit */}
                            <div className="d-flex gap-3">
                                <button
                                    type="submit"
                                    className="btn btn-success btn-lg rounded-pill px-5 shadow-sm fw-bold"
                                    disabled={processing || fileNames.length === 0}
                                >
                                    {processing ? (
                                        <><span className="spinner-border spinner-border-sm me-2"></span>Uploading...</>
                                    ) : (
                                        <><i className="fas fa-upload me-2"></i>{alreadySubmitted ? 'Update Submission' : 'Submit Assignment'}</>
                                    )}
                                </button>
                                <Link href={route('student.my_assignments')} className="btn btn-outline-secondary btn-lg rounded-pill px-4 fw-bold">
                                    Cancel
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
