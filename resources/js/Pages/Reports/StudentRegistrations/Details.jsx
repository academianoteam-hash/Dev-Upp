import React, { useState } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function StudentRegistrationDetails({ user, registrationDate, courses }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        course_id: user.student?.course_selections?.[0]?.course_id || '',
        notes: '',
    });

    const [msg, setMsg] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('reports.student-registrations.update-course', user.uuid), {
            onSuccess: (page) => {
                setMsg({ type: 'success', text: page.props.flash.success });
                reset('notes');
            },
            onError: (errs) => {
                setMsg({ type: 'danger', text: 'Failed to update course selection.' });
            }
        });
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return '—';
        return new Date(dateStr).toLocaleString();
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Registration Details - ${user.username}`} />
            <div className="container py-4 min-vh-100 bg-light">
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <div className="d-flex align-items-center mb-4 gap-3">
                            <Link href={route('reports.student-registrations')} className="btn btn-light border rounded-pill px-3">
                                <i className="fas fa-arrow-left me-1"></i> Back
                            </Link>
                            <h4 className="fw-bold mb-0">Registration Details</h4>
                        </div>

                        {msg && (
                            <div className={`alert alert-${msg.type} border-0 rounded-4 mb-4 shadow-sm d-flex align-items-center`}>
                                <i className={`fas ${msg.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'} me-3 h4 mb-0`}></i>
                                {msg.text}
                            </div>
                        )}

                        <div className="card border-0 shadow-sm rounded-4 mb-4">
                            <div className="card-body p-4">
                                <div className="d-flex align-items-center mb-4">
                                    <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center fw-bold me-4"
                                        style={{ width: 80, height: 80, fontSize: 32 }}>
                                        {(user.profile?.nickname || user.username)[0].toUpperCase()}
                                    </div>
                                    <div>
                                        <h3 className="fw-bold mb-1">{user.profile?.nickname || user.username}</h3>
                                        <p className="text-muted mb-0">{user.email}</p>
                                        <span className={`badge rounded-pill mt-2 ${user.is_active ? 'bg-success' : 'bg-warning'}`}>
                                            {user.is_active ? 'Active Account' : 'Pending Activation'}
                                        </span>
                                    </div>
                                </div>

                                <div className="row g-4 pt-3 border-top">
                                    <div className="col-md-6">
                                        <label className="text-muted small fw-bold text-uppercase mb-1 d-block">Phone Number</label>
                                        <p className="fw-medium mb-0">{user.profile?.phone_number || '—'}</p>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="text-muted small fw-bold text-uppercase mb-1 d-block">Date of Birth</label>
                                        <p className="fw-medium mb-0">{user.profile?.date_of_birth || '—'}</p>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="text-muted small fw-bold text-uppercase mb-1 d-block">Registered At</label>
                                        <p className="fw-medium mb-0">{formatDate(registrationDate)}</p>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="text-muted small fw-bold text-uppercase mb-1 d-block">Username</label>
                                        <p className="fw-medium mb-0">{user.username}</p>
                                    </div>
                                    <div className="col-12">
                                        <label className="text-muted small fw-bold text-uppercase mb-1 d-block">Address</label>
                                        <p className="fw-medium mb-0">{user.profile?.address || '—'}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Course Selection History */}
                        <div className="card border-0 shadow-sm rounded-4 mb-4">
                            <div className="card-header bg-white border-0 px-4 pt-4 pb-2">
                                <h5 className="fw-bold mb-0">Course Selection History</h5>
                            </div>
                            <div className="card-body p-0 table-responsive">
                                <table className="table align-middle mb-0">
                                    <thead className="bg-light text-muted small text-uppercase fw-semibold">
                                        <tr>
                                            <th className="px-4 py-3 border-0">Course</th>
                                            <th className="px-4 py-3 border-0">Type</th>
                                            <th className="px-4 py-3 border-0">Date</th>
                                            <th className="px-4 py-3 border-0">Selected By</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {user.student?.course_selections?.map((sel, i) => (
                                            <tr key={i}>
                                                <td className="px-4 py-3 fw-bold">{sel.course?.course_name}</td>
                                                <td className="px-4 py-3">
                                                    <span className={`badge rounded-pill ${sel.selection_type === 'initial' ? 'bg-info' : 'bg-warning text-dark'}`}>
                                                        {sel.selection_type}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 text-muted small">{formatDate(sel.created_at)}</td>
                                                <td className="px-4 py-3 text-muted">
                                                    {sel.selector?.profile?.nickname || sel.selector?.username || 'System'}
                                                </td>
                                            </tr>
                                        ))}
                                        {(!user.student?.course_selections || user.student.course_selections.length === 0) && (
                                            <tr><td colSpan={4} className="text-center py-4 text-muted">No course selection history</td></tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Update Course Selection Form */}
                        <div className="card border-0 shadow-sm rounded-4">
                            <div className="card-header bg-white border-0 px-4 pt-4 pb-2">
                                <h5 className="fw-bold mb-0 text-primary">Update Course Selection</h5>
                            </div>
                            <div className="card-body p-4">
                                <form onSubmit={handleSubmit}>
                                    <div className="mb-3">
                                        <label className="form-label fw-bold">Select New Course</label>
                                        <select className={`form-select rounded-3 p-2 ${errors.course_id ? 'is-invalid' : ''}`}
                                            value={data.course_id}
                                            onChange={e => setData('course_id', e.target.value)}
                                            required
                                        >
                                            <option value="">Choose a course...</option>
                                            {courses.map(c => <option key={c.course_id} value={c.course_id}>{c.course_name}</option>)}
                                        </select>
                                        {errors.course_id && <div className="invalid-feedback">{errors.course_id}</div>}
                                    </div>
                                    <div className="mb-4">
                                        <label className="form-label fw-bold">Notes</label>
                                        <textarea className={`form-control rounded-3 p-3 ${errors.notes ? 'is-invalid' : ''}`}
                                            rows={3}
                                            value={data.notes}
                                            onChange={e => setData('notes', e.target.value)}
                                            placeholder="Reason for change..."
                                        />
                                        {errors.notes && <div className="invalid-feedback">{errors.notes}</div>}
                                    </div>
                                    <div className="d-grid">
                                        <button type="submit" className="btn btn-primary btn-lg rounded-pill fw-bold h-100 py-2 shadow-sm" disabled={processing}>
                                            {processing ? <><i className="fas fa-spinner fa-spin me-2"></i>Updating...</> : <><i className="fas fa-save me-2"></i>Update Selection</>}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
