import React from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function SubcoursesIndex({ course, subcourses = [] }) {
    return (
        <AuthenticatedLayout>
            <Head title={`Subcourses — ${course?.course_name}`} />
            <div className="container py-4 min-vh-100 theme-bg-main">
                <div className="d-flex align-items-center justify-content-between mb-4">
                    <div>
                        <h4 className="fw-bold mb-0 theme-text-main"><i className="fas fa-list-ol text-warning me-2"></i>Subcourses</h4>
                        <p className="text-muted small mb-0">Course: <strong className="theme-text-main">{course?.course_name || 'All Courses'}</strong></p>
                    </div>
                    <div className="d-flex gap-2">
                        <Link href={route('courses.index')} className="btn theme-card border theme-border rounded-pill px-3 theme-text-main"><i className="fas fa-arrow-left me-1"></i> Courses</Link>
                        <Link href={route('subcourses.create', { course_id: course?.course_id })} className="btn btn-warning rounded-pill px-4 fw-bold">
                            <i className="fas fa-plus me-2"></i>Add Subcourse
                        </Link>
                    </div>
                </div>
                <div className="card border-0 shadow-sm rounded-4 theme-card">
                    <div className="card-body p-0 table-responsive">
                        <table className="table table-hover align-middle mb-0 theme-text-main">
                            <thead className="theme-badge-bg text-muted small text-uppercase fw-semibold">
                                <tr>
                                    <th className="px-4 py-3 theme-text-main">#</th>
                                    <th className="px-4 py-3 theme-text-main">Subcourse Name</th>
                                    <th className="px-4 py-3 theme-text-main">Order</th>
                                    <th className="px-4 py-3 theme-text-main">Duration (h)</th>
                                    <th className="px-4 py-3 theme-text-main">Description</th>
                                    <th className="px-4 py-3 text-end theme-text-main">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {subcourses.map((s, i) => (
                                    <tr key={i} className="border-bottom theme-border">
                                        <td className="px-4 py-3 text-muted">{i + 1}</td>
                                        <td className="px-4 py-3 fw-medium theme-text-main">{s.subcourse_name}</td>
                                        <td className="px-4 py-3"><span className="badge bg-warning text-dark rounded-pill">{s.subcourse_number}</span></td>
                                        <td className="px-4 py-3 text-muted">{s.duration_hours || '—'}</td>
                                        <td className="px-4 py-3 text-muted small">{s.description?.slice(0, 60) || '—'}</td>
                                        <td className="px-4 py-3 text-end">
                                            <div className="d-flex justify-content-end gap-1">
                                                <Link href={route('subcourses.edit', s.subcourse_id)} className="btn btn-sm btn-outline-warning rounded-pill border-0 shadow-sm">
                                                    <i className="fas fa-edit"></i>
                                                </Link>
                                                <button
                                                    onClick={() => {
                                                        if (confirm('Are you sure you want to delete this subcourse?')) {
                                                            router.delete(route('subcourses.destroy', s.subcourse_id));
                                                        }
                                                    }}
                                                    className="btn btn-sm btn-outline-danger rounded-pill border-0 shadow-sm"
                                                >
                                                    <i className="fas fa-trash"></i>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {subcourses.length === 0 && (
                                    <tr><td colSpan={6} className="text-center text-muted py-5 border-0">No subcourses yet — add one above</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
                <style dangerouslySetInnerHTML={{
                    __html: `
                    .theme-card { background-color: var(--card-bg) !important; color: var(--text-main) !important; }
                    .theme-text-main { color: var(--text-main) !important; }
                    .theme-border { border-color: var(--border-color) !important; }
                    .theme-badge-bg { background-color: var(--bg-main) !important; }
                    .theme-bg-main { background-color: var(--bg-main) !important; }
                    [data-bs-theme='dark'] .table-hover tbody tr:hover { background-color: rgba(255,255,255,0.05) !important; }
                `}} />
            </div>
        </AuthenticatedLayout>
    );
}
