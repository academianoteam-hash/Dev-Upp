import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function TeachersReport({ teachersData, period, startDate, endDate }) {
    return (
        <AuthenticatedLayout>
            <Head title="Teachers Report - Dev up academy" />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 fw-bold text-dark">
                        <i className="fas fa-chalkboard-teacher text-primary me-2"></i>
                        Teachers Performance Report / تقرير أداء المحاضرين
                    </h1>
                    <Link href={route('reports.index')} className="btn btn-outline-secondary rounded-pill shadow-sm px-3">
                        <i className="fas fa-arrow-left me-1"></i> Back to Dashboard
                    </Link>
                </div>

                <div className="card border-0 rounded-4 shadow-sm overflow-hidden mb-4">
                    <div className="card-header bg-white py-3 px-4 border-bottom">
                        <h5 className="mb-0 fw-bold">Teacher Performance Summary</h5>
                        <p className="text-muted small mb-0">Analyzed from {startDate} to {endDate}</p>
                    </div>
                    <div className="card-body p-0">
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead className="bg-light">
                                    <tr>
                                        <th className="px-4 py-3 border-0">Teacher Name / المحاضر</th>
                                        <th className="py-3 border-0 text-center">Active Groups</th>
                                        <th className="py-3 border-0 text-center">Total Students</th>
                                        <th className="py-3 border-0 text-center">Avg Student Score</th>
                                        <th className="px-4 py-3 border-0 text-center">Efficiency Score</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {teachersData.length > 0 ? teachersData.map((teacher, i) => (
                                        <tr key={i}>
                                            <td className="px-4 py-4 fw-bold text-dark">{teacher.teacher_name}</td>
                                            <td className="py-4 text-center">
                                                <span className="badge bg-light text-dark border rounded-pill px-3">
                                                    {teacher.groups_count} Groups
                                                </span>
                                            </td>
                                            <td className="py-4 text-center">
                                                <span className="badge bg-primary-subtle text-primary rounded-pill px-3">
                                                    {teacher.students_count} Students
                                                </span>
                                            </td>
                                            <td className="py-4 text-center">
                                                <div className="fw-bold text-success">{parseFloat(teacher.avg_performance).toFixed(1)}%</div>
                                            </td>
                                            <td className="px-4 py-4 text-center">
                                                <div className="progress rounded-pill bg-light" style={{ height: '8px' }}>
                                                    <div
                                                        className={`progress-bar ${teacher.avg_performance > 80 ? 'bg-success' : teacher.avg_performance > 60 ? 'bg-info' : 'bg-warning'}`}
                                                        style={{ width: `${teacher.avg_performance}%` }}
                                                    ></div>
                                                </div>
                                            </td>
                                        </tr>
                                    )) : (
                                        <tr><td colSpan="5" className="text-center py-5 text-muted">No teacher performance data found.</td></tr>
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
