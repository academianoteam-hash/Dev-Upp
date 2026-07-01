import React, { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function DepartmentsIndex({ teachers = [] }) {
    const [departments, setDepartments] = useState([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(false);
    const [showCreate, setShowCreate] = useState(false);
    const [msg, setMsg] = useState(null);
    const { data, setData, post, processing, reset, errors } = useForm({ department_name: '', description: '', head_teacher_id: '' });

    const fetchDepts = async (p = 1, s = search) => {
        setLoading(true);
        const res = await fetch(`/departments/fetch?page=${p}&search=${encodeURIComponent(s)}`);
        const json = await res.json();
        setDepartments(json.departments || []);
        setTotal(json.total || 0);
        setPage(p);
        setLoading(false);
    };

    React.useEffect(() => { fetchDepts(); }, []);

    const handleCreate = async (e) => {
        e.preventDefault();
        const res = await fetch('/departments', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content || '' },
            body: JSON.stringify(data),
        });
        const json = await res.json();
        setMsg(json.success ? { type: 'success', text: json.message } : { type: 'danger', text: json.message });
        if (json.success) { reset(); setShowCreate(false); fetchDepts(); }
    };

    const handleDelete = async (id) => {
        if (!confirm('Delete this department?')) return;
        const res = await fetch(`/departments/${id}`, {
            method: 'DELETE',
            headers: { 'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content || '' },
        });
        const json = await res.json();
        setMsg(json.success ? { type: 'success', text: json.message } : { type: 'danger', text: json.message });
        if (json.success) fetchDepts();
    };

    const totalPages = Math.ceil(total / 15);

    return (
        <AuthenticatedLayout>
            <Head title="Departments" />
            <div className="container-fluid py-4 min-vh-100 bg-light">
                <div className="d-flex align-items-center justify-content-between mb-4">
                    <div>
                        <h2 className="fw-bold mb-0"><i className="fas fa-building text-primary me-2"></i>Departments</h2>
                        <p className="text-muted small mb-0">{total} total departments</p>
                    </div>
                    <button className="btn btn-primary rounded-pill px-4 fw-bold" onClick={() => setShowCreate(!showCreate)}>
                        <i className="fas fa-plus me-2"></i>Add Department
                    </button>
                </div>
                {msg && <div className={`alert alert-${msg.type} border-0 rounded-3 mb-4`}>{msg.text}</div>}

                {showCreate && (
                    <div className="card border-0 shadow-sm rounded-4 mb-4">
                        <div className="card-body p-4">
                            <h5 className="fw-bold mb-3">New Department</h5>
                            <form onSubmit={handleCreate}>
                                <div className="row g-3">
                                    <div className="col-md-4">
                                        <label className="form-label fw-bold">Name <span className="text-danger">*</span></label>
                                        <input type="text" className="form-control rounded-3" value={data.department_name}
                                            onChange={e => setData('department_name', e.target.value)} required />
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label fw-bold">Head Teacher</label>
                                        <select className="form-select rounded-3" value={data.head_teacher_id}
                                            onChange={e => setData('head_teacher_id', e.target.value)}>
                                            <option value="">None</option>
                                            {teachers.map(t => <option key={t.teacher_id} value={t.teacher_id}>{t.teacher_name}</option>)}
                                        </select>
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label fw-bold">Description</label>
                                        <input type="text" className="form-control rounded-3" value={data.description}
                                            onChange={e => setData('description', e.target.value)} />
                                    </div>
                                </div>
                                <div className="d-flex gap-2 mt-3">
                                    <button type="submit" className="btn btn-primary rounded-pill px-4 fw-bold" disabled={processing}>Save</button>
                                    <button type="button" className="btn btn-light border rounded-pill px-4" onClick={() => setShowCreate(false)}>Cancel</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                <div className="card border-0 shadow-sm rounded-4 mb-3">
                    <div className="card-body p-3">
                        <div className="d-flex gap-2">
                            <input type="text" className="form-control rounded-3" placeholder="Search departments..."
                                value={search} onChange={e => { setSearch(e.target.value); fetchDepts(1, e.target.value); }} />
                        </div>
                    </div>
                </div>

                <div className="card border-0 shadow-sm rounded-4">
                    <div className="card-body p-0 table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="bg-light text-muted small text-uppercase fw-semibold">
                                <tr>
                                    <th className="px-4 py-3">Department</th>
                                    <th className="px-4 py-3">Head Teacher</th>
                                    <th className="px-4 py-3 text-center">Teachers</th>
                                    <th className="px-4 py-3">Description</th>
                                    <th className="px-4 py-3 text-end">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading && <tr><td colSpan={5} className="text-center py-5"><div className="spinner-border text-primary"></div></td></tr>}
                                {!loading && departments.map((d, i) => (
                                    <tr key={i} className="border-bottom border-light">
                                        <td className="px-4 py-3 fw-medium">{d.department_name}</td>
                                        <td className="px-4 py-3 text-muted">{d.head_teacher || '—'}</td>
                                        <td className="px-4 py-3 text-center"><span className="badge bg-primary bg-opacity-10 text-primary rounded-pill">{d.teacher_count}</span></td>
                                        <td className="px-4 py-3 text-muted small">{d.description?.slice(0, 60) || '—'}</td>
                                        <td className="px-4 py-3 text-end">
                                            <button className="btn btn-sm btn-outline-danger rounded-pill"
                                                onClick={() => handleDelete(d.department_id)}>
                                                <i className="fas fa-trash"></i>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {!loading && departments.length === 0 && (
                                    <tr><td colSpan={5} className="text-center text-muted py-5">No departments found</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    {totalPages > 1 && (
                        <div className="card-footer bg-white border-0 p-3 d-flex justify-content-center gap-2">
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                                <button key={p} onClick={() => fetchDepts(p)}
                                    className={`btn btn-sm rounded-pill px-3 ${page === p ? 'btn-primary' : 'btn-light border'}`}>{p}</button>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
