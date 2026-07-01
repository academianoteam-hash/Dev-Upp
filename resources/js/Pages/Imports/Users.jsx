import React, { useState, useRef } from 'react';
import { Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function ImportUsers() {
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
            const res = await fetch(route('users.import.process'), { method: 'POST', body: fd });
            const json = await res.json();
            if (json.success) setResult(json.data);
            else setError(json.message);
        } catch (e) {
            setError('Upload failed: ' + e.message);
        } finally {
            setLoading(false);
        }
    };

    const columns = ['username', 'email', 'password (min 8)', 'role_id', 'is_active (0/1)', 'nickname', 'date_of_birth', 'phone_number'];

    return (
        <AuthenticatedLayout>
            <Head title="Import Users" />
            <div className="container py-5 min-vh-100 bg-light">
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <div className="card border-0 shadow-sm rounded-4">
                            <div className="card-header bg-white border-0 p-4">
                                <h4 className="fw-bold mb-1"><i className="fas fa-users text-success me-2"></i>Import Users</h4>
                                <p className="text-muted small mb-0">Bulk import system users (teachers, students, admins) via Excel / CSV</p>
                            </div>
                            <div className="card-body p-4">
                                <div className="alert alert-info border-0 rounded-3 mb-4">
                                    <p className="fw-bold mb-1 small text-uppercase">Expected columns:</p>
                                    <code className="small">{columns.join(', ')}</code>
                                </div>
                                <form onSubmit={handleSubmit}>
                                    <div className="mb-4">
                                        <label className="form-label fw-bold">File (CSV / XLSX)</label>
                                        <input type="file" ref={fileRef} className="form-control rounded-3"
                                            accept=".csv,.xlsx,.xls"
                                            onChange={e => setFile(e.target.files[0])} required />
                                    </div>
                                    <div className="d-flex gap-3">
                                        <button type="submit" className="btn btn-success rounded-pill px-4 fw-bold" disabled={loading}>
                                            <i className={`fas ${loading ? 'fa-spinner fa-spin' : 'fa-upload'} me-2`}></i>
                                            {loading ? 'Importing...' : 'Import Users'}
                                        </button>
                                        <a href={route('users.import.downloadSample')} className="btn btn-outline-secondary rounded-pill px-4">
                                            <i className="fas fa-download me-2"></i>Download Sample
                                        </a>
                                    </div>
                                </form>
                                {result && (
                                    <div className="mt-4">
                                        <div className="alert alert-success border-0 rounded-3">
                                            Import complete — <strong>{result.success_count}</strong> created, <strong>{result.failed_count}</strong> failed.
                                        </div>
                                        {result.errors?.length > 0 && (
                                            <div className="bg-light rounded-3 p-3 mt-2" style={{ maxHeight: '250px', overflowY: 'auto' }}>
                                                {result.errors.map((e, i) => (
                                                    <div key={i} className="mb-2 small">
                                                        <span className="badge bg-danger me-2">Row {e.row}</span>
                                                        {Array.isArray(e.errors) ? e.errors.join(', ') : e.errors}
                                                    </div>
                                                ))}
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
