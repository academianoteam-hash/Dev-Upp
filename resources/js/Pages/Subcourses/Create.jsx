import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function SubcoursesCreate({ courses = [], selected_course_id = '' }) {
    const { data, setData, post, processing, errors } = useForm({
        course_id: selected_course_id || '',
        subcourse_name: '',
        subcourse_number: '',
        description: '',
        duration_hours: '',
    });

    return (
        <AuthenticatedLayout>
            <Head title="Add Subcourse" />
            <div className="container py-4 min-vh-100 theme-bg-main">
                <div className="row justify-content-center">
                    <div className="col-lg-7">
                        <div className="d-flex align-items-center mb-4 gap-3">
                            <Link href={route('courses.index')} className="btn theme-card border theme-border rounded-pill px-3 theme-text-main"><i className="fas fa-arrow-left me-1"></i> Back</Link>
                            <h4 className="fw-bold mb-0 theme-text-main"><i className="fas fa-layer-group text-warning me-2"></i>Add Subcourse</h4>
                        </div>
                        <div className="card border-0 shadow-sm rounded-4 theme-card">
                            <div className="card-body p-4">
                                <form onSubmit={e => { e.preventDefault(); post('/subcourses'); }}>
                                    <div className="mb-3">
                                        <label className="form-label fw-bold theme-text-main">Course <span className="text-danger">*</span></label>
                                        <select className={`form-select rounded-3 theme-badge-bg theme-text-main theme-border ${errors.course_id ? 'is-invalid' : ''}`}
                                            value={data.course_id} onChange={e => setData('course_id', e.target.value)} required>
                                            <option value="" className="theme-card">Select course...</option>
                                            {courses.map(c => <option key={c.course_id} value={c.course_id} className="theme-card">{c.course_name}</option>)}
                                        </select>
                                    </div>
                                    <div className="row g-3">
                                        <div className="col-md-8">
                                            <label className="form-label fw-bold theme-text-main">Subcourse Name <span className="text-danger">*</span></label>
                                            <input type="text" className={`form-control rounded-3 theme-badge-bg theme-text-main theme-border ${errors.subcourse_name ? 'is-invalid' : ''}`}
                                                value={data.subcourse_name} onChange={e => setData('subcourse_name', e.target.value)} required />
                                        </div>
                                        <div className="col-md-4">
                                            <label className="form-label fw-bold theme-text-main">Order # <span className="text-danger">*</span></label>
                                            <input type="number" className={`form-control rounded-3 theme-badge-bg theme-text-main theme-border ${errors.subcourse_number ? 'is-invalid' : ''}`}
                                                value={data.subcourse_number} onChange={e => setData('subcourse_number', e.target.value)} required min={1} />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold theme-text-main">Duration (hours)</label>
                                            <input type="number" className="form-control rounded-3 theme-badge-bg theme-text-main theme-border" value={data.duration_hours}
                                                onChange={e => setData('duration_hours', e.target.value)} min={0} />
                                        </div>
                                        <div className="col-12">
                                            <label className="form-label fw-bold theme-text-main">Description</label>
                                            <textarea className="form-control rounded-3 theme-badge-bg theme-text-main theme-border" rows={3} value={data.description}
                                                onChange={e => setData('description', e.target.value)} />
                                        </div>
                                    </div>
                                    <div className="d-flex justify-content-end mt-4">
                                        <button type="submit" className="btn btn-warning rounded-pill px-5 fw-bold" disabled={processing}>
                                            <i className="fas fa-save me-2"></i>{processing ? 'Saving...' : 'Add Subcourse'}
                                        </button>
                                    </div>
                                </form>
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
                    .theme-badge-bg { background-color: var(--bg-main) !important; }
                    .theme-bg-main { background-color: var(--bg-main) !important; }
                `}} />
            </div>
        </AuthenticatedLayout>
    );
}
