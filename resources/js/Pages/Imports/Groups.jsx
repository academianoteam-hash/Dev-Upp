import React, { useState, useRef } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

const COLUMNS = {
    groups: ['group_name', 'course_name', 'subcourse_id', 'teacher_id', 'schedule', 'start_date', 'end_date', 'price', 'teacher_percentage', 'students'],
};

export default function ImportGroups() {
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);
    const fileRef = useRef();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file) return;
        setLoading(true); setResult(null); setError(null);
        const fd = new FormData();
        fd.append('file', file);
        fd.append('_token', document.querySelector('meta[name="csrf-token"]')?.content || '');
        try {
            const res = await fetch('/groups/import', { method: 'POST', body: fd });
            const json = await res.json();
            if (json.success) setResult(json.data);
            else setError(json.message);
        } catch (e) {
            setError('Upload failed: ' + e.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Import Groups" />
            <div className="container py-5 min-vh-100 bg-light">
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <div className="card border-0 shadow-sm rounded-4">
                            <div className="card-header bg-white border-0 p-4">
                                <h4 className="fw-bold mb-1"><i className="fas fa-file-import text-primary me-2"></i>Import Groups</h4>
                                <p className="text-muted small mb-0">Upload an Excel / CSV file to bulk-import groups</p>
                            </div>
                            <div className="card-body p-4">
                                {/* Column reference */}
                                <div className="alert alert-info border-0 rounded-3 mb-4">
                                    <p className="fw-bold mb-1 small text-uppercase">Expected columns (in order):</p>
                                    <code className="small">{COLUMNS.groups.join(', ')}</code>
                                </div>

                                <form onSubmit={handleSubmit}>
                                    <div className="mb-4">
                                        <label className="form-label fw-bold">File (CSV / XLSX)</label>
                                        <input type="file" ref={fileRef} className="form-control rounded-3"
                                            accept=".csv,.xlsx,.xls"
                                            onChange={e => setFile(e.target.files[0])} required />
                                    </div>
                                    <div className="d-flex gap-3">
                                        <button type="submit" className="btn btn-primary rounded-pill px-4 fw-bold" disabled={loading}>
                                            <i className={`fas ${loading ? 'fa-spinner fa-spin' : 'fa-upload'} me-2`}></i>
                                            {loading ? 'Importing...' : 'Import Groups'}
                                        </button>
                                        <a href="/groups/import/download-sample" className="btn btn-outline-secondary rounded-pill px-4">
                                            <i className="fas fa-download me-2"></i>Download Sample
                                        </a>
                                    </div>
                                </form>

                                {result && (
                                    <div className="mt-4">
                                        <div className="alert alert-success border-0 rounded-3">
                                            <i className="fas fa-check-circle me-2"></i>
                                            Import complete — <strong>{result.success_count}</strong> created, <strong>{result.failed_count}</strong> failed.
                                        </div>
                                        {result.errors?.length > 0 && (
                                            <div className="mt-3">
                                                <h6 className="fw-bold text-danger">Errors:</h6>
                                                <div className="bg-light rounded-3 p-3" style={{ maxHeight: '250px', overflowY: 'auto' }}>
                                                    {result.errors.map((e, i) => (
                                                        <div key={i} className="mb-2 small">
                                                            <span className="badge bg-danger me-2">Row {e.row}</span>
                                                            {Array.isArray(e.errors) ? e.errors.join(', ') : e.errors}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}
                                {error && <div className="alert alert-danger border-0 rounded-3 mt-4">{error}</div>}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
