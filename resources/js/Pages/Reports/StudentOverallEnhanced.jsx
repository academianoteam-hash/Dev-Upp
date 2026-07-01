import React from 'react';
import { Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function StudentOverallEnhanced({ data }) {
    const stats = data.stats || {};

    return (
        <AuthenticatedLayout>
            <Head title="Overall Student Report" />
            <div className="container py-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h4 className="fw-bold mb-1">Overall Student Report</h4>
                        <p className="text-muted small mb-0">Financial and enrollment status summary</p>
                    </div>
                    <div className="text-end">
                        <small className="text-muted d-block">Generated At</small>
                        <span className="badge bg-light text-dark border rounded-pill px-3">{data.generated_at}</span>
                    </div>
                </div>

                {/* Stats Overview */}
                <div className="row g-4 mb-4">
                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm rounded-4 p-4 h-100 bg-danger bg-opacity-10">
                            <h6 className="text-danger small fw-bold text-uppercase mb-3">Expired with Unpaid</h6>
                            <div className="d-flex align-items-center justify-content-between">
                                <h2 className="fw-bold mb-0">{stats.total_expired_with_unpaid} <small className="fs-6 text-muted">Groups</small></h2>
                                <div className="text-end">
                                    <div className="fw-bold text-danger">{(stats.total_unpaid_amount_expired || 0).toLocaleString()} EGP</div>
                                    <small className="text-muted">Total Due</small>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm rounded-4 p-4 h-100 bg-warning bg-opacity-10">
                            <h6 className="text-warning small fw-bold text-uppercase mb-3">About to Expire</h6>
                            <div className="d-flex align-items-center justify-content-between">
                                <h2 className="fw-bold mb-0">{stats.total_about_to_expire} <small className="fs-6 text-muted">Groups</small></h2>
                                <div className="text-end">
                                    <div className="fw-bold text-warning">{(stats.total_unpaid_amount_about_to_expire || 0).toLocaleString()} EGP</div>
                                    <small className="text-muted">Total Due</small>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm rounded-4 p-4 h-100 bg-success bg-opacity-10">
                            <h6 className="text-success small fw-bold text-uppercase mb-3">Paid (No Active Groups)</h6>
                            <div className="d-flex align-items-center justify-content-between">
                                <h2 className="fw-bold mb-0">{stats.total_paid_students_no_active} <small className="fs-6 text-muted">Students</small></h2>
                                <div className="text-end">
                                    <div className="fw-bold text-success">{(stats.total_paid_amount_students || 0).toLocaleString()} EGP</div>
                                    <small className="text-muted">Total Paid</small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Expired Groups Table */}
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
                    <div className="card-header bg-white border-0 py-3 px-4">
                        <h5 className="fw-bold mb-0">Groups Expired with Unpaid Balances</h5>
                    </div>
                    <div className="table-responsive">
                        <table className="table align-middle mb-0">
                            <thead className="bg-light small text-uppercase">
                                <tr>
                                    <th className="px-4 py-3">Group Details</th>
                                    <th className="px-4 py-3">Students</th>
                                    <th className="px-4 py-3">Total Due</th>
                                    <th className="px-4 py-3">Expired Since</th>
                                </tr>
                            </thead>
                            <tbody>
                                {(data.expired_with_unpaid || []).map((group) => (
                                    <tr key={group.group_id}>
                                        <td className="px-4 py-3">
                                            <div className="fw-bold">{group.group_name}</div>
                                            <small className="text-muted">{group.course_name} • {group.teacher_name}</small>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className="badge bg-danger rounded-pill px-2">{group.unpaid_students?.length || 0} unpaid</span>
                                        </td>
                                        <td className="px-4 py-3 fw-bold text-danger">
                                            {(group.total_due || 0).toLocaleString()} EGP
                                        </td>
                                        <td className="px-4 py-3 text-muted">
                                            {group.days_since_expiry} days ago
                                        </td>
                                    </tr>
                                ))}
                                {(data.expired_with_unpaid || []).length === 0 && (
                                    <tr><td colSpan="4" className="text-center py-5 text-muted">No data available</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Paid Students (No Active Groups) */}
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                    <div className="card-header bg-white border-0 py-3 px-4">
                        <h5 className="fw-bold mb-0">Paid Students (No Active Groups)</h5>
                    </div>
                    <div className="table-responsive">
                        <table className="table align-middle mb-0">
                            <thead className="bg-light small text-uppercase">
                                <tr>
                                    <th className="px-4 py-3">Student</th>
                                    <th className="px-4 py-3">Last Group</th>
                                    <th className="px-4 py-3">Total Contributed</th>
                                    <th className="px-4 py-3">Last Activity</th>
                                </tr>
                            </thead>
                            <tbody>
                                {(data.paid_students_no_active_groups || []).map((student) => (
                                    <tr key={student.student_id}>
                                        <td className="px-4 py-3">
                                            <div className="fw-bold">{student.student_name}</div>
                                            <small className="text-muted">{student.email || student.username}</small>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="small">{student.last_group_name}</div>
                                            <small className="text-muted">{student.last_course_name}</small>
                                        </td>
                                        <td className="px-4 py-3 fw-bold text-success">
                                            {(student.total_paid || 0).toLocaleString()} EGP
                                        </td>
                                        <td className="px-4 py-3 text-muted">
                                            {student.last_group_end}
                                        </td>
                                    </tr>
                                ))}
                                {(data.paid_students_no_active_groups || []).length === 0 && (
                                    <tr><td colSpan="4" className="text-center py-5 text-muted">No data available</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
