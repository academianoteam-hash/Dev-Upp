import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Pagination from '@/Components/Pagination';
import { useForm } from '@inertiajs/react';

export default function PendingStudents({ pendingStudents, courses, filters }) {
    const { data, setData, get } = useForm({
        search: filters.search || '',
        course_id: filters.course_id || '',
        date_from: filters.date_from || '',
        date_to: filters.date_to || '',
    });

    const handleFilter = (e) => {
        e.preventDefault();
        get(route('users.pending-students'), { preserveState: true });
    };

    const handleActivate = (id) => {
        if (confirm('Are you sure you want to activate this student?')) {
            router.post(route('users.activate-student', id));
        }
    };

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this pending student?')) {
            router.delete(route('users.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Pending Students" />
            <div className="container py-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h4 className="fw-bold mb-0">Pending Students</h4>
                    <span className="badge bg-danger rounded-pill px-3">{pendingStudents.total} Pending Approval</span>
                </div>

                <div className="card border-0 shadow-sm rounded-4 p-4 mb-4">
                    <form onSubmit={handleFilter} className="row g-3">
                        <div className="col-md-3">
                            <label className="form-label small fw-bold text-uppercase">Search</label>
                            <input
                                type="text"
                                className="form-control rounded-3"
                                placeholder="Name, email or phone..."
                                value={data.search}
                                onChange={e => setData('search', e.target.value)}
                            />
                        </div>
                        <div className="col-md-3">
                            <label className="form-label small fw-bold text-uppercase">Course</label>
                            <select
                                className="form-select rounded-3"
                                value={data.course_id}
                                onChange={e => setData('course_id', e.target.value)}
                            >
                                <option value="">All Courses</option>
                                {courses.map(c => (
                                    <option key={c.course_id} value={c.course_id}>{c.course_name}</option>
                                ))}
                            </select>
                        </div>
                        <div className="col-md-2">
                            <label className="form-label small fw-bold text-uppercase">From</label>
                            <input
                                type="date"
                                className="form-control rounded-3"
                                value={data.date_from}
                                onChange={e => setData('date_from', e.target.value)}
                            />
                        </div>
                        <div className="col-md-2">
                            <label className="form-label small fw-bold text-uppercase">To</label>
                            <input
                                type="date"
                                className="form-control rounded-3"
                                value={data.date_to}
                                onChange={e => setData('date_to', e.target.value)}
                            />
                        </div>
                        <div className="col-md-2 d-flex align-items-end">
                            <button type="submit" className="btn btn-primary w-100 rounded-pill shadow-sm">
                                <i className="fas fa-filter me-2"></i> Filter
                            </button>
                        </div>
                    </form>
                </div>

                <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                    <div className="table-responsive">
                        <table className="table hover align-middle mb-0">
                            <thead className="bg-body-secondary text-muted small text-uppercase">
                                <tr>
                                    <th className="px-4 py-3">Student Info</th>
                                    <th className="px-4 py-3">Preferred Course</th>
                                    <th className="px-4 py-3">Registration Date</th>
                                    <th className="px-4 py-3 text-end">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pendingStudents.data.map((user) => (
                                    <tr key={user.id}>
                                        <td className="px-4 py-3">
                                            <div className="d-flex align-items-center">
                                                <div className="bg-danger bg-opacity-10 text-danger rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: 40, height: 40 }}>
                                                    <i className="fas fa-user-clock"></i>
                                                </div>
                                                <div>
                                                    <h6 className="fw-bold mb-0">{user.profile?.nickname || user.username}</h6>
                                                    <small className="text-muted d-block">{user.email}</small>
                                                    <small className="text-muted">{user.profile?.phone_number || 'No phone'}</small>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className="badge bg-body-secondary text-primary border rounded-pill px-3">
                                                {user.student?.preferred_course?.course_name || 'N/A'}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-muted small">
                                            {new Date(user.created_at).toLocaleString()}
                                        </td>
                                        <td className="px-4 py-3 text-end">
                                            <div className="d-flex gap-2 justify-content-end">
                                                <button onClick={() => handleActivate(user.id)}
                                                    className="btn btn-sm btn-success rounded-pill px-3 shadow-sm">
                                                    <i className="fas fa-check me-1"></i> Activate
                                                </button>
                                                <button onClick={() => handleDelete(user.id)}
                                                    className="btn btn-sm btn-outline-danger rounded-pill px-3">
                                                    <i className="fas fa-trash me-1"></i> Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {pendingStudents.data.length === 0 && (
                                    <tr><td colSpan="4" className="text-center py-5 text-muted">No pending students found.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="mt-4">
                    <Pagination links={pendingStudents.links} />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
