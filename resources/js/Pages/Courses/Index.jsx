import React, { useState, useEffect } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function Index({ courses, filters }) {
    const [search, setSearch] = useState(filters.search || '');

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('courses.index'), { search }, { preserveState: true, replace: true });
    };

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this course and all its subcourses?')) {
            router.delete(route('courses.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Courses Management" />

            <div className="d-flex justify-content-between align-items-center mb-5 pb-3 border-bottom theme-border">
                <div>
                    <h1 className="h3 fw-bold mb-1 theme-text-main">Courses Management</h1>
                    <p className="text-muted small mb-0">Manage your academy's curriculum and sub-modules.</p>
                </div>
                <div className="d-flex gap-2">
                    <Link href={route('courses.create')} className="btn btn-primary btn-sm px-4 rounded-pill shadow-sm">
                        <i className="fas fa-plus me-2"></i> Add New Course
                    </Link>
                    <Link href="/courses/import" className="btn theme-card btn-sm px-4 rounded-pill shadow-sm border theme-border theme-text-main">
                        <i className="fas fa-file-import me-2"></i> Import
                    </Link>
                </div>
            </div>

            <div className="card border-0 shadow-sm rounded-4 overflow-hidden theme-card mb-4">
                <div className="card-header theme-card border-bottom theme-border p-4">
                    <form onSubmit={handleSearch} className="row g-3">
                        <div className="col-md-6">
                            <div className="input-group theme-border">
                                <span className="input-group-text theme-badge-bg border-0"><i className="fas fa-search text-muted"></i></span>
                                <input
                                    type="text"
                                    className="form-control theme-badge-bg border-0 theme-text-main"
                                    placeholder="Search by name or description..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                                <button type="submit" className="btn btn-primary px-4">Search</button>
                            </div>
                        </div>
                    </form>
                </div>
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0 theme-text-main">
                            <thead className="theme-badge-bg">
                                <tr>
                                    <th className="px-4 py-3 small text-uppercase theme-text-main" style={{ width: '80px' }}>ID</th>
                                    <th className="px-4 py-3 small text-uppercase theme-text-main">Course Name</th>
                                    <th className="px-4 py-3 small text-uppercase theme-text-main">Description</th>
                                    <th className="px-4 py-3 small text-uppercase theme-text-center theme-text-main">Subcourses</th>
                                    <th className="px-4 py-3 small text-uppercase theme-text-center theme-text-main">Students</th>
                                    <th className="px-4 py-3 small text-uppercase text-end theme-text-main">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {courses.data.length > 0 ? courses.data.map((course) => (
                                    <tr key={course.course_id} className="theme-border">
                                        <td className="px-4 py-3"><span className="badge theme-badge-bg theme-text-main border theme-border">{course.course_id}</span></td>
                                        <td className="px-4 py-3 fw-bold text-primary">{course.course_name}</td>
                                        <td className="px-4 py-3">
                                            <div className="text-muted small text-truncate" style={{ maxWidth: '300px' }}>
                                                {course.description || 'No description provided'}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-center">
                                            <span className="badge bg-info bg-opacity-10 text-info px-3 py-2 rounded-pill">
                                                {course.subcourse_count || 0} Modules
                                            </span>
                                            {course.subcourse_count > 0 && (
                                                <Link href={route('subcourses', course.uuid ?? course.course_id)} className="ms-2 text-info">
                                                    <i className="fas fa-eye small"></i>
                                                </Link>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 text-center">
                                            <span className="fw-medium theme-text-main">{course.student_count || 0}</span>
                                        </td>
                                        <td className="px-4 py-3 text-end">
                                            <div className="btn-group btn-group-sm rounded-pill overflow-hidden shadow-sm border theme-border">
                                                <Link href={route('courses.edit', course.uuid ?? course.course_id)} className="btn theme-card border-end theme-border" title="Edit">
                                                    <i className="fas fa-edit text-primary"></i>
                                                </Link>
                                                <button onClick={() => handleDelete(course.course_id)} className="btn theme-card text-danger" title="Delete">
                                                    <i className="fas fa-trash"></i>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="6" className="text-center py-5">
                                            <div className="text-muted">
                                                <i className="fas fa-box-open fa-3x mb-3 opacity-25"></i>
                                                <p className="mb-0">No courses found matching your criteria.</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
                {/* Pagination */}
                {courses.links.length > 3 && (
                    <div className="card-footer theme-card border-top theme-border p-4 d-flex justify-content-center">
                        <nav>
                            <ul className="pagination pagination-sm mb-0 gap-1">
                                {courses.links.map((link, i) => (
                                    <li key={i} className={`page-item ${link.active ? 'active' : ''} ${!link.url ? 'disabled' : ''}`}>
                                        <Link
                                            className="page-link rounded-3 border theme-border shadow-sm px-3 theme-card theme-text-main"
                                            href={link.url || '#'}
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                        />
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>
                )}
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .theme-card { background-color: var(--card-bg) !important; color: var(--text-main) !important; }
                .theme-text-main { color: var(--text-main) !important; }
                .theme-border { border-color: var(--border-color) !important; }
                .theme-badge-bg { background-color: var(--bg-main) !important; }
                
                .page-link { color: #4f46e5; }
                .page-item.active .page-link { background-color: #4f46e5 !important; color: white !important; border-color: #4f46e5 !important; }
                [data-bs-theme='dark'] .table-hover tbody tr:hover { background-color: rgba(255,255,255,0.05); }
            `}} />
        </AuthenticatedLayout>
    );
}
