import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function Index({ groups, courses, teachers, students, statusFilter }) {
    const handleFilterChange = (status) => {
        router.get(route('groups.index'), { status }, { preserveState: true });
    };

    const handleDelete = (group) => {
        if (confirm('Are you sure you want to delete this group and all its related records? This action cannot be undone.')) {
            router.delete(route('groups.destroy', { group: group.uuid }));
        }
    };

    const getStatusBadge = (startDate, endDate) => {
        const today = new Date();
        const start = new Date(startDate);
        const end = new Date(endDate);

        if (today < start) return <span className="badge bg-secondary-subtle text-secondary rounded-pill px-3">Not Started</span>;
        if (today > end) return <span className="badge bg-success-subtle text-success rounded-pill px-3">Completed</span>;

        const daysRemaining = Math.ceil((end - today) / (1000 * 60 * 60 * 24));
        if (daysRemaining <= 7) return <span className="badge bg-warning-subtle text-warning rounded-pill px-3">Almost Done</span>;

        return <span className="badge bg-primary-subtle text-primary rounded-pill px-3">In Progress</span>;
    };

    return (
        <AuthenticatedLayout>
            <Head title="Groups Management" />

            <div className="d-flex justify-content-between align-items-center mb-5 pb-3 border-bottom theme-border">
                <div>
                    <h1 className="h3 fw-bold mb-1 text-primary">Groups Management</h1>
                    <p className="text-muted small mb-0">Manage your active, pending, and completed study groups.</p>
                </div>
                <div className="d-flex gap-2">
                    <Link href={route('groups.create')} className="btn btn-primary px-4 rounded-pill shadow-sm">
                        <i className="fas fa-plus me-2"></i> New Group
                    </Link>
                </div>
            </div>

            <div className="card border-0 shadow-sm rounded-4 theme-card mb-4">
                <div className="card-body p-3">
                    <div className="row g-2 align-items-center">
                        <div className="col-md-8">
                            <div className="btn-group rounded-pill overflow-hidden border theme-border shadow-sm">
                                <button
                                    className={`btn btn-sm px-4 ${statusFilter === '' ? 'btn-primary' : 'theme-card'}`}
                                    onClick={() => handleFilterChange('')}
                                >
                                    All Groups
                                </button>
                                <button
                                    className={`btn btn-sm px-4 ${statusFilter === 'In Progress' ? 'btn-primary' : 'theme-card'}`}
                                    onClick={() => handleFilterChange('In Progress')}
                                >
                                    In Progress
                                </button>
                                <button
                                    className={`btn btn-sm px-4 ${statusFilter === 'Not Started' ? 'btn-primary' : 'theme-card'}`}
                                    onClick={() => handleFilterChange('Not Started')}
                                >
                                    Not Started
                                </button>
                                <button
                                    className={`btn btn-sm px-4 ${statusFilter === 'Completed' ? 'btn-primary' : 'theme-card'}`}
                                    onClick={() => handleFilterChange('Completed')}
                                >
                                    Completed
                                </button>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="input-group rounded-pill border theme-border overflow-hidden shadow-sm">
                                <span className="input-group-text theme-card border-0"><i className="fas fa-search text-muted"></i></span>
                                <input type="text" className="form-control theme-card border-0 text-inherit" placeholder="Search groups..." />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row g-4">
                {groups.data.map((group) => (
                    <div key={group.group_id} className="col-md-6 col-lg-4">
                        <div className="card h-100 border-0 shadow-sm rounded-4 hover-shadow transition theme-card overflow-hidden">
                            <div className="card-header theme-card-header border-bottom theme-border p-3 d-flex justify-content-between align-items-center">
                                <div>
                                    <p className="text-muted smaller mb-0 fw-bold text-uppercase">{group.course?.course_name}</p>
                                    <h5 className="fw-bold mb-0 theme-text-main">{group.group_name}</h5>
                                </div>
                                <div>
                                    {getStatusBadge(group.start_date, group.end_date)}
                                </div>
                            </div>
                            <div className="card-body p-3">
                                <div className="d-flex align-items-center mb-3">
                                    <div className="theme-badge-bg p-2 rounded-circle me-3">
                                        <i className="fas fa-chalkboard-teacher text-primary"></i>
                                    </div>
                                    <div>
                                        <p className="small text-muted mb-0">Teacher</p>
                                        <p className="fw-bold mb-0 theme-text-main">{group.teacher?.teacher_name}</p>
                                    </div>
                                </div>
                                <div className="row g-3 mb-3">
                                    <div className="col-6">
                                        <div className="theme-badge-bg p-2 rounded-3 border theme-border">
                                            <p className="small text-muted mb-0"><i className="fas fa-users me-1 text-info"></i> Students</p>
                                            <p className="fw-bold mb-0 theme-text-main">{group.students?.length || 0} Enrolled</p>
                                        </div>
                                    </div>
                                    <div className="col-6">
                                        <div className="theme-badge-bg p-2 rounded-3 border theme-border">
                                            <p className="small text-muted mb-0"><i className="fas fa-money-bill-wave me-1 text-success"></i> Price</p>
                                            <p className="fw-bold mb-0 theme-text-main">{group.price} EGP</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="d-flex align-items-center small text-muted">
                                    <i className="fas fa-clock me-2"></i>
                                    <span className="text-truncate">{group.schedule}</span>
                                </div>
                            </div>
                            <div className="card-footer theme-card-footer border-0 p-2 d-flex gap-1">
                                <Link href={route('groups.show', { group: group.uuid })} className="btn theme-card btn-sm border theme-border rounded-pill flex-grow-1">
                                    <i className="fas fa-eye me-1 text-info"></i> View
                                </Link>
                                <Link href={route('groups.edit', { group: group.uuid })} className="btn theme-card btn-sm border theme-border rounded-pill flex-grow-1">
                                    <i className="fas fa-edit me-1 text-warning"></i> Edit
                                </Link>
                                <button
                                    className="btn theme-card btn-sm border theme-border rounded-pill"
                                    onClick={() => handleDelete(group)}
                                >
                                    <i className="fas fa-trash text-danger"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Pagination Placeholder */}
            {groups.links.length > 3 && (
                <div className="mt-5 d-flex justify-content-center">
                    <nav>
                        <ul className="pagination pagination-sm">
                            {groups.links.map((link, i) => (
                                <li key={i} className={`page-item ${link.active ? 'active' : ''} ${!link.url ? 'disabled' : ''}`}>
                                    <Link
                                        href={link.url || '#'}
                                        className="page-link rounded-circle mx-1"
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            )}

            <style dangerouslySetInnerHTML={{
                __html: `
                .theme-card { background-color: var(--card-bg) !important; color: var(--text-main) !important; }
                .theme-card-header { background-color: var(--card-bg) !important; }
                .theme-card-footer { background-color: var(--bg-main) !important; opacity: 0.9; }
                .theme-text-main { color: var(--text-main) !important; }
                .theme-border { border-color: var(--border-color) !important; }
                .theme-badge-bg { background-color: var(--bg-main) !important; }
                .text-inherit { color: inherit !important; }
                .smaller { font-size: 0.75rem; }
                
                .hover-shadow:hover { transform: translateY(-5px); box-shadow: 0 1rem 3rem rgba(0,0,0,.175)!important; }
                .transition { transition: all 0.3s ease; }
                
                .pagination .page-link { background-color: var(--card-bg); border-color: var(--border-color); color: var(--text-main); }
                .pagination .page-item.active .page-link { background-color: var(--bs-primary); border-color: var(--bs-primary); color: white; }
                .pagination .page-item.disabled .page-link { background-color: var(--bg-main); opacity: 0.5; }
            `}} />
        </AuthenticatedLayout>
    );
}
