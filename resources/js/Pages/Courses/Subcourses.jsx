import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function Subcourses({ course, subcourses }) {
    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this subcourse?')) {
            router.delete(route('subcourses.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Subcourses - ${course.course_name}`} />

            <div className="d-flex justify-content-between align-items-center mb-5 pb-3 border-bottom">
                <div>
                    <h1 className="h3 fw-bold mb-1">Subcourses: {course.course_name}</h1>
                    <p className="text-muted small mb-0">Detailed list of modules for this course.</p>
                </div>
                <div className="d-flex gap-2">
                    <Link href={route('courses.edit', course.uuid ?? course.course_id)} className="btn btn-primary btn-sm px-4 rounded-pill shadow-sm">
                        <i className="fas fa-edit me-2"></i> Edit All
                    </Link>
                    <Link href={route('courses.index')} className="btn btn-outline-secondary btn-sm px-4 rounded-pill shadow-sm bg-white">
                        <i className="fas fa-arrow-left me-2"></i> Back to Courses
                    </Link>
                </div>
            </div>

            <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white mb-4">
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="bg-light">
                                <tr>
                                    <th className="px-4 py-3 small text-uppercase" style={{ width: '80px' }}>#</th>
                                    <th className="px-4 py-3 small text-uppercase">Module Name</th>
                                    <th className="px-4 py-3 small text-uppercase">Description</th>
                                    <th className="px-4 py-3 small text-uppercase text-center">Duration</th>
                                    <th className="px-4 py-3 small text-uppercase text-end">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {subcourses.length > 0 ? subcourses.map((sub) => (
                                    <tr key={sub.subcourse_id}>
                                        <td className="px-4 py-3"><span className="badge bg-light text-dark border">{sub.subcourse_number}</span></td>
                                        <td className="px-4 py-3 fw-bold text-primary">{sub.subcourse_name}</td>
                                        <td className="px-4 py-3">
                                            <div className="text-muted small">
                                                {sub.description || 'No description'}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-center">
                                            <span className="badge bg-success bg-opacity-10 text-success px-3 py-2 rounded-pill">
                                                {sub.duration_hours} Hours
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-end">
                                            <div className="btn-group btn-group-sm rounded-pill overflow-hidden shadow-sm">
                                                <Link href={route('subcourses.edit', sub.subcourse_id)} className="btn btn-white border-end" title="Edit">
                                                    <i className="fas fa-edit text-primary"></i>
                                                </Link>
                                                <button onClick={() => handleDelete(sub.subcourse_id)} className="btn btn-white text-danger" title="Delete">
                                                    <i className="fas fa-trash"></i>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="5" className="text-center py-5">
                                            <div className="text-muted">
                                                <i className="fas fa-layer-group fa-3x mb-3 opacity-25"></i>
                                                <p className="mb-0">No subcourses found for this course.</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .btn-white { background: white; border: 1px solid #eee; }
                .btn-white:hover { background: #f8f9fa; }
            `}} />
        </AuthenticatedLayout>
    );
}
