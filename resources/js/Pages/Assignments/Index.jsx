import React, { useState, useEffect, useCallback } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function AssignmentsIndex({ assignments, filters }) {
    const [search, setSearch] = useState(filters?.search || '');
    const [debounced, setDebounced] = useState(search);

    useEffect(() => {
        const timer = setTimeout(() => setDebounced(search), 400);
        return () => clearTimeout(timer);
    }, [search]);

    useEffect(() => {
        if (debounced !== (filters?.search || '')) {
            router.get(route('assignments.index'), { search: debounced }, { preserveState: true, replace: true });
        }
    }, [debounced]);

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    };

    const isOverdue = (dueDate) => {
        if (!dueDate) return false;
        return new Date(dueDate) < new Date();
    };

    return (
        <AuthenticatedLayout>
            <Head title="Assignments - Dev up academy" />

            <div className="container-fluid py-4 min-vh-100 theme-bg">
                {/* Header */}
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 fw-bold theme-text-main">
                        <i className="fas fa-tasks text-primary me-2"></i>
                        Assignments
                    </h1>
                </div>

                {/* Search Card */}
                <div className="card shadow-sm border theme-border theme-card rounded-4 mb-4">
                    <div className="card-body p-3">
                        <div className="input-group">
                            <span className="input-group-text theme-card border-end-0 theme-border">
                                <i className="fas fa-search text-muted"></i>
                            </span>
                            <input
                                type="text"
                                className="form-control border-start-0 ps-0 theme-card theme-border theme-text-main"
                                placeholder="Search assignments by title, description, group or course..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                            />
                            {search && (
                                <button className="btn btn-outline-secondary theme-border" onClick={() => setSearch('')}>
                                    <i className="fas fa-times"></i>
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Assignments Table */}
                <div className="card shadow-sm border theme-border rounded-4 theme-card">
                    <div className="card-header theme-card py-3 border-bottom theme-border">
                        <h5 className="mb-0 fw-bold theme-text-main">
                            <i className="fas fa-list text-primary me-2"></i>
                            Assignment List
                            {assignments && (
                                <span className="badge bg-primary rounded-pill ms-2">
                                    {assignments.total ?? assignments.length ?? 0}
                                </span>
                            )}
                        </h5>
                    </div>
                    <div className="card-body p-0">
                        {!assignments || (assignments.data ?? assignments).length === 0 ? (
                            <div className="d-flex flex-column align-items-center justify-content-center py-5 text-center">
                                <i className="fas fa-tasks fa-4x text-muted mb-4"></i>
                                <h4 className="text-muted fw-bold">No Assignments Found</h4>
                                <p className="text-muted">
                                    {search ? 'No assignments match your search.' : 'No assignments have been created yet.'}
                                </p>
                            </div>
                        ) : (
                            <div className="table-responsive">
                                <table className="table table-hover align-middle mb-0 theme-text-main">
                                    <thead className="theme-badge-bg text-muted small text-uppercase theme-border">
                                        <tr>
                                            <th className="px-4 py-3 theme-text-main">Title</th>
                                            <th className="px-4 py-3 theme-text-main">Group / Course</th>
                                            <th className="px-4 py-3 theme-text-main">Session</th>
                                            <th className="px-4 py-3 theme-text-main">Due Date</th>
                                            <th className="px-4 py-3 theme-text-main">Submissions</th>
                                            <th className="px-4 py-3 theme-text-main">Avg Score</th>
                                            <th className="px-4 py-3 theme-text-main">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="border-top-0 theme-border">
                                        {(assignments.data ?? assignments).map(assignment => (
                                            <tr key={assignment.assignment_id} className="theme-border">
                                                <td className="px-4 py-3">
                                                    <div className="fw-semibold theme-text-main">{assignment.title}</div>
                                                    {assignment.description && (
                                                        <div className="text-muted small mt-1" style={{ maxWidth: 220 }}>
                                                            {assignment.description.substring(0, 80)}{assignment.description.length > 80 ? '...' : ''}
                                                        </div>
                                                    )}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="fw-medium theme-text-main">{assignment.group_name}</div>
                                                    <div className="text-muted small">{assignment.course_name}</div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    {assignment.session_topic ? (
                                                        <div>
                                                            <div className="small fw-medium">{assignment.session_topic}</div>
                                                            <div className="text-muted small">{formatDate(assignment.session_date)}</div>
                                                        </div>
                                                    ) : (
                                                        <span className="text-muted small">N/A</span>
                                                    )}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className={`badge rounded-pill px-3 py-2 ${isOverdue(assignment.due_date) ? 'bg-danger-subtle text-danger' : 'bg-success-subtle text-success'}`}>
                                                        <i className={`fas fa-${isOverdue(assignment.due_date) ? 'exclamation-triangle' : 'calendar-check'} me-1`}></i>
                                                        {formatDate(assignment.due_date)}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="d-flex align-items-center gap-2">
                                                        <span className="fw-bold text-primary">{assignment.submissions_count ?? 0}</span>
                                                        {assignment.graded_count > 0 && (
                                                            <span className="badge bg-success-subtle text-success small">
                                                                {assignment.graded_count} graded
                                                            </span>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    {assignment.submissions_count > 0 ? (
                                                        <span className="fw-medium">
                                                            {Number(assignment.avg_score ?? 0).toFixed(1)}
                                                            <span className="text-muted small"> / {assignment.assignment_max_score ?? 100}</span>
                                                        </span>
                                                    ) : (
                                                        <span className="text-muted small">—</span>
                                                    )}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="d-flex gap-2">
                                                        <Link
                                                            href={route('assignments.show', assignment.uuid ?? assignment.assignment_id)}
                                                            className="btn btn-sm btn-outline-primary rounded-pill px-3"
                                                        >
                                                            <i className="fas fa-eye me-1"></i> View
                                                        </Link>
                                                        <Link
                                                            href={route('assignments.edit', assignment.uuid ?? assignment.assignment_id)}
                                                            className="btn btn-sm btn-outline-info rounded-pill px-3"
                                                        >
                                                            <i className="fas fa-edit me-1"></i> Edit
                                                        </Link>
                                                        <Link
                                                            href={route('assignments.submissions', assignment.uuid ?? assignment.assignment_id)}
                                                            className="btn btn-sm btn-outline-success rounded-pill px-3"
                                                        >
                                                            <i className="fas fa-file-alt me-1"></i> Submissions
                                                        </Link>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>

                    {/* Pagination */}
                    {assignments?.last_page > 1 && (
                        <div className="card-footer theme-card border-top theme-border py-3">
                            <div className="d-flex justify-content-between align-items-center">
                                <small className="text-muted">
                                    Showing {assignments.from} to {assignments.to} of {assignments.total} results
                                </small>
                                <nav>
                                    <ul className="pagination pagination-sm mb-0">
                                        {assignments.links.map((link, i) => (
                                            <li key={i} className={`page-item ${!link.url ? 'disabled' : ''} ${link.active ? 'active' : ''}`}>
                                                <button
                                                    className={`page-link ${link.active ? 'bg-primary text-white border-primary' : 'theme-card theme-text-main theme-border'}`}
                                                    onClick={() => link.url && router.get(link.url)}
                                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                                />
                                            </li>
                                        ))}
                                    </ul>
                                </nav>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
