import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';

export default function Create() {
    const { data, setData, post, processing, errors, reset } = useForm({
        teacher_name: '',
        email: '',
        password: '',
        hire_date: new Date().toISOString().split('T')[0],
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('teachers.store'), {
            onSuccess: () => reset('password'),
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Add New Teacher" />

            <div className="container-fluid py-4 min-vh-100">
                <div className="d-flex justify-content-between align-items-center mb-5 pb-3 border-bottom theme-border">
                    <div>
                        <h1 className="h3 fw-bold mb-1 text-primary">👨‍🏫 Add New Teacher</h1>
                        <p className="text-muted small mb-0">Register a new instructor in the academy system</p>
                    </div>
                    <Link href={route('teachers.index')} className="btn btn-outline-secondary btn-sm px-4 rounded-pill shadow-sm theme-card">
                        <i className="fas fa-arrow-left me-2"></i> Back to Directory
                    </Link>
                </div>

                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <form onSubmit={submit} className="card border-0 shadow-sm rounded-4 overflow-hidden theme-card">
                            <div className="card-header theme-card-header p-4 border-bottom-0">
                                <h5 className="fw-bold mb-0 theme-text-main">Teacher Registration Form</h5>
                            </div>

                            <div className="card-body p-4 pt-0">
                                <div className="row g-4">
                                    {/* Full Name */}
                                    <div className="col-12">
                                        <label className="form-label fw-bold small text-uppercase opacity-75">Full Name</label>
                                        <div className="input-group theme-input-group">
                                            <span className="input-group-text border-0 theme-input-bg"><i className="fas fa-user text-primary"></i></span>
                                            <input
                                                type="text"
                                                className={`form-control form-control-lg border-0 theme-input-bg rounded-end-3 text-inherit ${errors.teacher_name ? 'is-invalid' : ''}`}
                                                value={data.teacher_name}
                                                onChange={e => setData('teacher_name', e.target.value)}
                                                placeholder="Enter full name"
                                                required
                                            />
                                        </div>
                                        {errors.teacher_name && <div className="text-danger small mt-1">{errors.teacher_name}</div>}
                                    </div>

                                    {/* Email */}
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold small text-uppercase opacity-75">Email Address</label>
                                        <div className="input-group theme-input-group">
                                            <span className="input-group-text border-0 theme-input-bg"><i className="fas fa-envelope text-primary"></i></span>
                                            <input
                                                type="email"
                                                className={`form-control form-control-lg border-0 theme-input-bg rounded-end-3 text-inherit ${errors.email ? 'is-invalid' : ''}`}
                                                value={data.email}
                                                onChange={e => setData('email', e.target.value)}
                                                placeholder="email@example.com"
                                                required
                                            />
                                        </div>
                                        {errors.email && <div className="text-danger small mt-1">{errors.email}</div>}
                                    </div>

                                    {/* Password */}
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold small text-uppercase opacity-75">Default Password</label>
                                        <div className="input-group theme-input-group">
                                            <span className="input-group-text border-0 theme-input-bg"><i className="fas fa-lock text-primary"></i></span>
                                            <input
                                                type="password"
                                                className={`form-control form-control-lg border-0 theme-input-bg rounded-end-3 text-inherit ${errors.password ? 'is-invalid' : ''}`}
                                                value={data.password}
                                                onChange={e => setData('password', e.target.value)}
                                                placeholder="Minimum 8 characters"
                                                required
                                            />
                                        </div>
                                        {errors.password && <div className="text-danger small mt-1">{errors.password}</div>}
                                    </div>

                                    {/* Hire Date */}
                                    <div className="col-md-12">
                                        <label className="form-label fw-bold small text-uppercase opacity-75">Hire Date</label>
                                        <div className="input-group theme-input-group">
                                            <span className="input-group-text border-0 theme-input-bg"><i className="fas fa-calendar-alt text-primary"></i></span>
                                            <input
                                                type="date"
                                                className={`form-control form-control-lg border-0 theme-input-bg rounded-end-3 text-inherit ${errors.hire_date ? 'is-invalid' : ''}`}
                                                value={data.hire_date}
                                                onChange={e => setData('hire_date', e.target.value)}
                                                required
                                            />
                                        </div>
                                        {errors.hire_date && <div className="text-danger small mt-1">{errors.hire_date}</div>}
                                    </div>
                                </div>
                            </div>

                            <div className="card-footer theme-card-footer border-0 p-4 d-flex justify-content-end gap-3">
                                <Link href={route('teachers.index')} className="btn btn-outline-secondary px-4 rounded-pill">
                                    Cancel
                                </Link>
                                <button
                                    type="submit"
                                    className="btn btn-primary px-5 rounded-pill fw-bold shadow-sm"
                                    disabled={processing}
                                >
                                    {processing ? (
                                        <><span className="spinner-border spinner-border-sm me-2"></span>Creating...</>
                                    ) : (
                                        <><i className="fas fa-plus-circle me-2"></i> Register Teacher</>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className="col-lg-4 mt-4 mt-lg-0">
                        <div className="card border-0 shadow-sm rounded-4 theme-card p-4 sticky-top" style={{ top: '2rem' }}>
                            <div className="text-center mb-4">
                                <div className="avatar bg-primary text-white rounded-circle d-flex align-items-center justify-content-center fw-bold shadow mx-auto mb-3" style={{ width: '80px', height: '80px', fontSize: '2rem' }}>
                                    {data.teacher_name?.charAt(0) || '?'}
                                </div>
                                <h5 className="fw-bold mb-1 theme-text-main">{data.teacher_name || 'New Teacher'}</h5>
                                <p className="text-muted small">Teacher Profile Preview</p>
                            </div>

                            <div className="alert alert-info border-0 rounded-4 small mb-0 opacity-75">
                                <i className="fas fa-info-circle me-2"></i>
                                New teachers will be assigned the <strong>Teacher</strong> role and an active status by default.
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .theme-card { background-color: var(--card-bg) !important; color: var(--text-main) !important; }
                .theme-card-header { background-color: var(--card-bg) !important; }
                .theme-card-footer { background-color: var(--bg-main) !important; opacity: 0.9; }
                .theme-text-main { color: var(--text-main) !important; }
                .theme-border { border-color: var(--border-color) !important; }
                .theme-input-bg { background-color: var(--bg-main) !important; color: var(--text-main) !important; }
                .text-inherit { color: inherit !important; }
                
                .card { border-radius: 1.25rem; transition: transform 0.3s ease; }
                .input-group-text { border-radius: 0.75rem 0 0 0.75rem; color: #64748b; }
                .form-control { border-radius: 0 0.75rem 0.75rem 0; }
                .btn-primary { background: linear-gradient(135deg, var(--bs-primary) 0%, #6610f2 100%); border: none; }
                .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 15px rgba(102, 16, 242, 0.3); }
            `}} />
        </AuthenticatedLayout>
    );
}
