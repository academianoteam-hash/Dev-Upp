import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function GroupsReport({ groupsData, period, startDate, endDate }) {
    return (
        <AuthenticatedLayout>
            <Head title="Groups Report - Dev up academy" />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 fw-bold text-dark">
                        <i className="fas fa-users text-primary me-2"></i>
                        Groups & Enrollment Report / تقرير المجموعات والتحصيل
                    </h1>
                    <Link href={route('reports.index')} className="btn btn-outline-secondary rounded-pill shadow-sm px-3">
                        <i className="fas fa-arrow-left me-1"></i> Back to Dashboard
                    </Link>
                </div>

                <div className="card border-0 rounded-4 shadow-sm overflow-hidden mb-4">
                    <div className="card-header bg-white py-3 px-4 border-bottom">
                        <h5 className="mb-0 fw-bold">Group Enrollment Summary</h5>
                        <p className="text-muted small mb-0">From {startDate} to {endDate}</p>
                    </div>
                    <div className="card-body p-0">
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead className="bg-light">
                                    <tr>
                                        <th className="px-4 py-3 border-0">Group / المجموعة</th>
                                        <th className="py-3 border-0">Course / الكورس</th>
                                        <th className="py-3 border-0 text-center">Enrolled Students</th>
                                        <th className="px-4 py-3 border-0 text-center">Growth</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {groupsData.length > 0 ? groupsData.map((group, i) => (
                                        <tr key={i}>
                                            <td className="px-4 py-4 fw-bold text-dark">{group.group_name}</td>
                                            <td className="py-4">{group.course_name}</td>
                                            <td className="py-4 text-center">
                                                <span className="badge bg-primary-subtle text-primary rounded-pill px-3 fs-6">
                                                    {group.student_count} Students
                                                </span>
                                            </td>
                                            <td className="px-4 py-4 text-center">
                                                <div className="progress rounded-pill bg-light" style={{ height: '8px' }}>
                                                    <div
                                                        className="progress-bar bg-success"
                                                        style={{ width: `${Math.min(100, (group.student_count / 30) * 100)}%` }}
                                                    ></div>
                                                </div>
                                            </td>
                                        </tr>
                                    )) : (
                                        <tr><td colSpan="4" className="text-center py-5 text-muted">No group data found for the selected period.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
