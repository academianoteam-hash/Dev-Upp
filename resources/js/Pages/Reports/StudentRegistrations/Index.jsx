import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function StudentRegistrationsIndex({ registrations, stats, courses, filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const [courseId, setCourseId] = useState(filters.course_id || '');
    const [dateFrom, setDateFrom] = useState(filters.date_from || '');
    const [dateTo, setDateTo] = useState(filters.date_to || '');

    const handleFilter = () => {
        router.get(route('reports.student-registrations'), {
            search,
            course_id: courseId,
            date_from: dateFrom,
            date_to: dateTo
        }, { preserveState: true });
    };

    const handleReset = () => {
        setSearch('');
        setCourseId('');
        setDateFrom('');
        setDateTo('');
        router.get(route('reports.student-registrations'));
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return '—';
        return new Date(dateStr).toLocaleDateString();
    };

    return (
        <AuthenticatedLayout>
            <Head title="Student Registration Report" />
            <div className="container-fluid py-4 min-vh-100 bg-light">
                <div className="d-flex align-items-center justify-content-between mb-4">
                    <div>
                        <h2 className="fw-bold mb-0"><i className="fas fa-user-graduate text-primary me-2"></i>Student Registration Report</h2>
                        <p className="text-muted small mb-0">Track and manage student registrations</p>
                    </div>
                    <div className="d-flex gap-2">
                        <Link href={route('reports.course-statistics')} className="btn btn-outline-primary rounded-pill px-4 fw-bold">
                            <i className="fas fa-chart-bar me-2"></i>Course Stats
                        </Link>
                        <a href={route('reports.student-registrations.export', filters)} className="btn btn-success rounded-pill px-4 fw-bold">
                            <i className="fas fa-file-excel me-2"></i>Export Excel
                        </a>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="row g-3 mb-4">
                    {[
                        { label: 'Total Students', value: stats.total, color: 'primary', icon: 'fa-users' },
                        { label: 'Active', value: stats.active, color: 'success', icon: 'fa-user-check' },
                        { label: 'Pending', value: stats.pending, color: 'warning', icon: 'fa-user-clock' },
                        { label: 'Registered Today', value: stats.today, color: 'info', icon: 'fa-calendar-day' },
                        { label: 'This Week', value: stats.this_week, color: 'dark', icon: 'fa-calendar-week' },
                        { label: 'This Month', value: stats.this_month, color: 'secondary', icon: 'fa-calendar-alt' },
                    ].map((s, i) => (
                        <div key={i} className="col-6 col-md-4 col-xl-2">
                            <div className="card border-0 shadow-sm rounded-4 h-100">
                                <div className="card-body p-3 text-center">
                                    <p className="text-muted small fw-bold mb-1 text-uppercase">{s.label}</p>
                                    <h4 className={`fw-bold mb-0 text-${s.color}`}>{s.value}</h4>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Filters */}
                <div className="card border-0 shadow-sm rounded-4 mb-4">
                    <div className="card-body p-3">
                        <div className="row g-2 align-items-end">
                            <div className="col-md-3">
                                <label className="form-label small fw-bold text-muted">Search</label>
                                <input type="text" className="form-control rounded-3" placeholder="Name, Email, Phone..."
                                    value={search} onChange={e => setSearch(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleFilter()} />
                            </div>
                            <div className="col-md-2">
                                <label className="form-label small fw-bold text-muted">Course</label>
                                <select className="form-select rounded-3" value={courseId} onChange={e => setCourseId(e.target.value)}>
                                    <option value="">All Courses</option>
                                    {courses.map(c => <option key={c.course_id} value={c.course_id}>{c.course_name}</option>)}
                                </select>
                            </div>
                            <div className="col-md-2">
                                <label className="form-label small fw-bold text-muted">From</label>
                                <input type="date" className="form-control rounded-3" value={dateFrom} onChange={e => setDateFrom(e.target.value)} />
                            </div>
                            <div className="col-md-2">
                                <label className="form-label small fw-bold text-muted">To</label>
                                <input type="date" className="form-control rounded-3" value={dateTo} onChange={e => setDateTo(e.target.value)} />
                            </div>
                            <div className="col-md-3 d-flex gap-2">
                                <button className="btn btn-primary rounded-pill flex-grow-1 fw-bold" onClick={handleFilter}>
                                    <i className="fas fa-filter me-2"></i>Filter
                                </button>
                                <button className="btn btn-light border rounded-pill flex-grow-1" onClick={handleReset}>
                                    <i className="fas fa-undo me-2"></i>Reset
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Results Table */}
                <div className="card border-0 shadow-sm rounded-4">
                    <div className="card-body p-0 table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="bg-light text-muted small text-uppercase fw-semibold">
                                <tr>
                                    <th className="px-4 py-3">Student</th>
                                    <th className="px-4 py-3">Course(s)</th>
                                    <th className="px-4 py-3">Registered At</th>
                                    <th className="px-4 py-3 text-center">Status</th>
                                    <th className="px-4 py-3 text-end">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {registrations.data.map((reg) => (
                                    <tr key={reg.id} className="border-bottom border-light">
                                        <td className="px-4 py-3">
                                            <div className="d-flex align-items-center">
                                                <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center fw-bold me-3"
                                                    style={{ width: 40, height: 40 }}>
                                                    {(reg.profile?.nickname || reg.username)[0].toUpperCase()}
                                                </div>
                                                <div>
                                                    <div className="fw-bold">{reg.profile?.nickname || reg.username}</div>
                                                    <div className="text-muted small">{reg.email}</div>
                                                    <div className="text-muted small">{reg.profile?.phone_number}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            {reg.student?.course_selections?.map((sel, i) => (
                                                <span key={i} className="badge bg-light text-dark border rounded-pill me-1 mb-1">
                                                    {sel.course?.course_name}
                                                </span>
                                            ))}
                                            {(!reg.student?.course_selections || reg.student.course_selections.length === 0) && <span className="text-muted small">No courses selected</span>}
                                        </td>
                                        <td className="px-4 py-3 text-muted small">{formatDate(reg.created_at)}</td>
                                        <td className="px-4 py-3 text-center">
                                            <span className={`badge rounded-pill ${reg.is_active ? 'bg-success' : 'bg-warning'}`}>
                                                {reg.is_active ? 'Active' : 'Pending'}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-end">
                                            <Link href={route('reports.student-registrations.show', reg.uuid)} className="btn btn-sm btn-light border rounded-pill px-3">
                                                <i className="fas fa-eye me-1"></i>Details
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                                {registrations.data.length === 0 && (
                                    <tr><td colSpan={5} className="text-center text-muted py-5">No registrations found matching your criteria</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    {/* Pagination */}
                    <div className="card-footer bg-white border-0 p-3 d-flex justify-content-center gap-2">
                        {registrations.links.map((link, i) => (
                            <button key={i} onClick={() => link.url && router.get(link.url, {}, { preserveState: true })}
                                disabled={!link.url}
                                className={`btn btn-sm rounded-pill px-3 ${link.active ? 'btn-primary' : 'btn-light border'} ${!link.url ? 'opacity-50' : ''}`}
                                dangerouslySetInnerHTML={{ __html: link.label }} />
                        ))}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
