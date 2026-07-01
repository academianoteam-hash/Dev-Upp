import React, { useState, useEffect } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Index() {
    const [students, setStudents] = useState([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all');

    const [showWaitingModal, setShowWaitingModal] = useState(false);
    const [waitingStudent, setWaitingStudent] = useState(null);
    const [waitingGroups, setWaitingGroups] = useState([]);
    const [waitingGroupId, setWaitingGroupId] = useState('');
    const [waitingNotes, setWaitingNotes] = useState('');
    const [submittingWaiting, setSubmittingWaiting] = useState(false);

    const fetchStudents = async (targetPage = 1, targetSearch = '', targetFilter = 'all') => {
        setLoading(true);
        try {
            const params = new URLSearchParams({
                page: targetPage,
                search: targetSearch,
                filter: targetFilter
            });
            const response = await fetch(`/students/fetch?${params}`);
            const data = await response.json();
            if (data.success) {
                setStudents(data.students);
                setTotal(data.total);
                setTotalPages(data.totalPages);
                setPage(data.page);
            }
        } catch (error) {
            console.error('Error fetching students:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStudents(page, search, filter);
    }, [page, filter]);

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            fetchStudents(1, search, filter);
        }, 500);
        return () => clearTimeout(timeoutId);
    }, [search]);

    const handleOpenWaitingModal = async (student) => {
        setWaitingStudent(student);
        setShowWaitingModal(true);
        try {
            const response = await fetch('/api/waiting-groups');
            const data = await response.json();
            setWaitingGroups(data);
        } catch (error) {
            console.error('Error loading waiting groups:', error);
        }
    };

    const handleSubmitWaiting = async (e) => {
        e.preventDefault();
        setSubmittingWaiting(true);
        try {
            const response = await fetch('/students/add-to-waiting-group', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
                },
                body: JSON.stringify({
                    student_id: waitingStudent.student_id,
                    waiting_group_id: waitingGroupId,
                    notes: waitingNotes
                })
            });
            const data = await response.json();
            if (data.success) {
                setShowWaitingModal(false);
                setWaitingGroupId('');
                setWaitingNotes('');
                fetchStudents(page, search, filter);
            } else {
                alert(data.message || 'Failed to add to waiting group');
            }
        } catch (error) {
            console.error('Error submitting waiting group:', error);
        } finally {
            setSubmittingWaiting(false);
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Students Management" />

            <div className="d-flex justify-content-between align-items-center mb-4 pt-3 pb-2 border-bottom border-theme">
                <h1 className="h3 fw-bold mb-0 text-main">
                    <i className="fas fa-users me-2 text-primary"></i>Students Management
                </h1>
            </div>

            <div className="card shadow-sm rounded-4 bg-theme border-theme mb-4">
                <div className="card-body p-4">
                    <div className="row g-3 align-items-end mb-4">
                        <div className="col-md-4">
                            <label className="form-label fw-bold small text-main">Filter Students</label>
                            <select
                                className="form-select rounded-pill border-theme bg-light-theme text-main"
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                            >
                                <option value="all">All Students</option>
                                <option value="no_groups">No Group Enrollments</option>
                                <option value="no_active_groups">No Active/Current Groups</option>
                            </select>
                        </div>
                        <div className="col-md-5">
                            <label className="form-label fw-bold small text-main">Search</label>
                            <div className="input-group rounded-pill overflow-hidden border-theme">
                                <span className="input-group-text bg-theme border-0"><i className="fas fa-search text-muted"></i></span>
                                <input
                                    type="text"
                                    className="form-control border-0 px-0 bg-theme text-main"
                                    placeholder="Search by name, email, phone..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="col-md-3 text-end d-flex align-items-center justify-content-end gap-2">
                            <a
                                href="/students/export"
                                className="btn btn-sm btn-outline-success rounded-pill px-3"
                                title="Export current list to CSV"
                            >
                                <i className="fas fa-file-csv me-1"></i> Export
                            </a>
                            <span className="badge bg-primary rounded-pill px-3 py-2">Total: {total}</span>
                        </div>
                    </div>

                    <div className="table-responsive">
                        <table className="table table-hover align-middle">
                            <thead className="bg-light">
                                <tr>
                                    <th className="border-0 rounded-start">ID</th>
                                    <th className="border-0">Name</th>
                                    <th className="border-0">Email</th>
                                    <th className="border-0">Groups</th>
                                    <th className="border-0">Phone</th>
                                    <th className="border-0">Age</th>
                                    <th className="border-0">Status</th>
                                    <th className="border-0 rounded-end">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr>
                                        <td colSpan="8" className="text-center py-5">
                                            <div className="spinner-border text-primary" role="status">
                                                <span className="visually-hidden">Loading...</span>
                                            </div>
                                        </td>
                                    </tr>
                                ) : students.length > 0 ? (
                                    students.map((student) => (
                                        <tr key={student.student_id} className="border-theme">
                                            <td><span className="text-muted small">#{student.student_id}</span></td>
                                            <td className="fw-bold text-main">{student.username}</td>
                                            <td className="small text-muted">{student.email}</td>
                                            <td><span className="badge bg-info-subtle text-info rounded-pill">{student.group_count}</span></td>
                                            <td className="small text-nowrap text-muted">{student.phone_number || 'N/A'}</td>
                                            <td className="text-main">{student.age || 'N/A'}</td>
                                            <td>
                                                <span className={`badge rounded-pill ${student.is_active ? 'bg-success' : 'bg-secondary'}`}>
                                                    {student.is_active ? 'Active' : 'Inactive'}
                                                </span>
                                            </td>
                                            <td>
                                                <div className="d-flex gap-2">
                                                    <Link
                                                        href={route('student.info.show', { id: student.student_id })}
                                                        className="btn btn-sm btn-outline-primary rounded-pill"
                                                        title="View Info"
                                                    >
                                                        <i className="fas fa-eye"></i>
                                                    </Link>
                                                    <button
                                                        onClick={() => handleOpenWaitingModal(student)}
                                                        className="btn btn-sm btn-outline-info rounded-pill"
                                                        title="Add to Waiting Group"
                                                    >
                                                        <i className="fas fa-user-clock"></i>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="8" className="text-center py-5 text-muted">No students found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {totalPages > 1 && (
                        <nav className="mt-4">
                            <ul className="pagination justify-content-center">
                                <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                                    <button className="page-link rounded-start-pill" onClick={() => setPage(page - 1)}>Previous</button>
                                </li>
                                {[...Array(totalPages)].map((_, i) => (
                                    <li key={i + 1} className={`page-item ${page === i + 1 ? 'active' : ''}`}>
                                        <button className="page-link" onClick={() => setPage(i + 1)}>{i + 1}</button>
                                    </li>
                                ))}
                                <li className={`page-item ${page === totalPages ? 'disabled' : ''}`}>
                                    <button className="page-link rounded-end-pill" onClick={() => setPage(page + 1)}>Next</button>
                                </li>
                            </ul>
                        </nav>
                    )}
                </div>
            </div>

            {/* Waiting Group Modal */}
            {showWaitingModal && (
                <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content border-0 shadow-lg rounded-4">
                            <div className="modal-header bg-info text-white border-0 rounded-top-4">
                                <h5 className="modal-title font-weight-bold">
                                    <i className="fas fa-user-clock me-2"></i>Add to Waiting Group
                                </h5>
                                <button type="button" className="btn-close btn-close-white" onClick={() => setShowWaitingModal(false)}></button>
                            </div>
                            <form onSubmit={handleSubmitWaiting}>
                                <div className="modal-body p-4">
                                    <div className="mb-3">
                                        <label className="form-label small fw-bold">Student</label>
                                        <input type="text" className="form-control bg-light border-0 px-3 py-2 rounded-3" value={waitingStudent?.username || ''} readOnly />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label small fw-bold">Waiting Group</label>
                                        <select
                                            className="form-select bg-light border-0 px-3 py-2 rounded-3"
                                            value={waitingGroupId}
                                            onChange={(e) => setWaitingGroupId(e.target.value)}
                                            required
                                        >
                                            <option value="">Select a group</option>
                                            {waitingGroups.map(group => (
                                                <option key={group.id} value={group.id}>
                                                    {group.name} ({group.course_name || 'General'})
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label small fw-bold">Notes</label>
                                        <textarea
                                            className="form-control bg-light border-0 px-3 py-2 rounded-3"
                                            rows="3"
                                            value={waitingNotes}
                                            onChange={(e) => setWaitingNotes(e.target.value)}
                                            placeholder="Special requirements, available times..."
                                        ></textarea>
                                    </div>
                                </div>
                                <div className="modal-footer border-0 p-4 pt-0">
                                    <button type="button" className="btn btn-light rounded-pill px-4" onClick={() => setShowWaitingModal(false)}>Cancel</button>
                                    <button type="submit" className="btn btn-info rounded-pill px-4 text-white fw-bold" disabled={submittingWaiting}>
                                        {submittingWaiting ? 'Processing...' : 'Add Student'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            <style dangerouslySetInnerHTML={{
                __html: `
                .text-main { color: var(--text-main); }
                .text-muted { color: var(--text-muted); }
                .bg-theme { background-color: var(--card-bg) !important; }
                .bg-light-theme { background-color: var(--input-bg) !important; }
                .border-theme { border-color: var(--card-border) !important; }
                .bg-info-subtle { background-color: rgba(0, 188, 212, 0.1); }
                .pagination .page-link { border: 1px solid var(--card-border); background: var(--card-bg); color: var(--text-muted); padding: 10px 15px; }
                .pagination .page-item.active .page-link { background-color: var(--app-primary-color); color: white; border-color: var(--app-primary-color); }
                .table-hover tbody tr:hover { background-color: var(--input-bg); transition: all 0.2s ease; }
            `}} />
        </AuthenticatedLayout>
    );
}
