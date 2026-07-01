import React, { useState } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function SubmitAssignment({ assignment, submission }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        assignment_id: assignment.assignment_id,
        files: [],
        user_file: null,
        message: submission?.feedback || '',
    });

    const [fileNames, setFileNames] = useState([]);
    const [personalFileName, setPersonalFileName] = useState('');

    const handleFilesChange = (e) => {
        const files = Array.from(e.target.files);
        setData('files', files);
        setFileNames(files.map(f => f.name));
    };

    const handlePersonalFileChange = (e) => {
        const file = e.target.files[0];
        setData('user_file', file);
        setPersonalFileName(file ? file.name : '');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('student.process_submission'), {
            forceFormData: true,
            onSuccess: () => reset(),
        });
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return '—';
        return new Date(dateStr).toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const existingFiles = submission?.file_path ? JSON.parse(submission.file_path) : [];
    const existingPersonalFile = submission?.user_file ? JSON.parse(submission.user_file) : null;

    return (
        <AuthenticatedLayout>
            <Head title={`Submit Assignment - ${assignment.title}`} />
            <div className="container py-4 min-vh-100 bg-light">
                <div className="row justify-content-center">
                    <div className="col-lg-8 col-xl-7">
                        <div className="d-flex align-items-center mb-4 gap-3">
                            <Link href={route('student.my_assignments')} className="btn btn-light border rounded-pill px-3">
                                <i className="fas fa-arrow-left me-1"></i> Back
                            </Link>
                            <div>
                                <h4 className="fw-bold mb-0">Submit Assignment</h4>
                                <p className="text-muted small mb-0">{assignment.group_name} — {assignment.course_name}</p>
                            </div>
                        </div>

                        <div className="card border-0 shadow-sm rounded-4 mb-4">
                            <div className="card-body p-4">
                                <div className="d-flex justify-content-between align-items-start mb-4 pb-3 border-bottom">
                                    <div className="flex-grow-1">
                                        <h5 className="fw-bold mb-1 text-primary">{assignment.title}</h5>
                                        <p className="text-muted mb-0">{assignment.description}</p>
                                    </div>
                                    <div className="text-end ms-3">
                                        <span className="badge bg-danger rounded-pill px-3 mb-1">Due {formatDate(assignment.due_date)}</span>
                                        <p className="text-muted small mb-0">Assigned {formatDate(assignment.created_at)}</p>
                                    </div>
                                </div>

                                {assignment.teacher_file && (
                                    <div className="alert alert-warning border-0 rounded-3 mb-4 d-flex align-items-center">
                                        <i className="fas fa-file-download fa-2x me-3 text-warning"></i>
                                        <div>
                                            <p className="fw-bold mb-0">Teacher's Resources</p>
                                            <a href={`/storage/${assignment.teacher_file}`} target="_blank" className="btn btn-link py-0 px-0 text-decoration-none fw-bold small">
                                                Download Assignment Materials <i className="fas fa-external-link-alt ms-1 small"></i>
                                            </a>
                                        </div>
                                    </div>
                                )}

                                {submission && (
                                    <div className="alert alert-success bg-success bg-opacity-10 border-0 rounded-3 mb-4">
                                        <div className="d-flex align-items-center mb-2">
                                            <i className="fas fa-check-circle text-success me-2 h5 mb-0"></i>
                                            <p className="fw-bold mb-0 text-success">Assignment Already Submitted</p>
                                        </div>
                                        <p className="small mb-2">Submitted on {formatDate(submission.submission_date)}. You can update your submission below.</p>

                                        {existingFiles.length > 0 && (
                                            <div className="mt-3">
                                                <p className="small fw-bold mb-1 text-muted text-uppercase">Previous files:</p>
                                                <div className="d-flex flex-wrap gap-2">
                                                    {existingFiles.map((f, i) => (
                                                        <span key={i} className="badge bg-white text-dark border rounded-pill px-2 py-1 fw-normal">
                                                            <i className="fas fa-file me-1 text-muted small"></i>{f.name}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}

                                <form onSubmit={handleSubmit}>
                                    <div className="mb-4">
                                        <label className="form-label fw-bold">Assignment Files <span className="text-danger">*</span></label>
                                        <div className="upload-container border-2 border-dashed border-secondary bg-light rounded-4 p-4 text-center cursor-pointer position-relative">
                                            <input
                                                type="file"
                                                className="position-absolute top-0 start-0 w-100 h-100 opacity-0 cursor-pointer"
                                                multiple
                                                onChange={handleFilesChange}
                                                required={!submission}
                                            />
                                            <i className="fas fa-cloud-upload-alt fa-3x text-secondary mb-3"></i>
                                            <p className="fw-bold mb-1">{fileNames.length > 0 ? `${fileNames.length} file(s) selected` : 'Click or Drag files to upload'}</p>
                                            <p className="text-muted small mb-0">PDF, Word, Images, Zip acceptable. Max 15MB total.</p>
                                        </div>
                                        {fileNames.length > 0 && (
                                            <div className="mt-2 d-flex flex-wrap gap-2">
                                                {fileNames.map((name, i) => (
                                                    <span key={i} className="badge bg-primary bg-opacity-10 text-primary border border-primary border-opacity-25 rounded-pill px-2 py-1 fw-normal">
                                                        {name}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                        {errors.files && <div className="text-danger small mt-1">{errors.files}</div>}
                                    </div>

                                    <div className="mb-4">
                                        <label className="form-label fw-bold">Personal File (Optional)</label>
                                        <input
                                            type="file"
                                            className="form-control rounded-3"
                                            onChange={handlePersonalFileChange}
                                        />
                                        <p className="text-muted small mt-1">Additional file you might want to include.</p>
                                        {errors.user_file && <div className="text-danger small mt-1">{errors.user_file}</div>}
                                    </div>

                                    <div className="mb-4">
                                        <label className="form-label fw-bold">Notes or Message</label>
                                        <textarea
                                            className="form-control rounded-4 p-3"
                                            rows={4}
                                            value={data.message}
                                            onChange={e => setData('message', e.target.value)}
                                            placeholder="Write any notes for the teacher here..."
                                        />
                                        {errors.message && <div className="text-danger small mt-1">{errors.message}</div>}
                                    </div>

                                    <div className="d-grid pt-2">
                                        <button
                                            type="submit"
                                            className="btn btn-primary btn-lg rounded-pill fw-bold h-100 py-3 shadow-sm"
                                            disabled={processing}
                                        >
                                            {processing ? (
                                                <><i className="fas fa-spinner fa-spin me-2"></i>Uploading...</>
                                            ) : (
                                                <><i className="fas fa-paper-plane me-2"></i>{submission ? 'Update Submission' : 'Submit Assignment'}</>
                                            )}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>

                        <div className="alert alert-info bg-primary bg-opacity-10 border-0 rounded-4 p-4">
                            <h6 className="fw-bold text-primary mb-2"><i className="fas fa-info-circle me-2"></i>Submission Guidelines</h6>
                            <ul className="small mb-0 text-muted ps-3">
                                <li>Ensure your files are clear and readable.</li>
                                <li>The total size of your submission should not exceed 15MB.</li>
                                <li>Late submissions might be penalized according to course policy.</li>
                                <li>You can update your submission anytime before the due date.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            <style dangerouslySetInnerHTML={{
                __html: `
                .upload-container:hover { border-color: var(--bs-primary) !important; background: #f0f7ff !important; }
                .cursor-pointer { cursor: pointer; }
            `}} />
        </AuthenticatedLayout>
    );
}
