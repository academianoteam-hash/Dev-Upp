import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

const fmt = (v) => Number(v || 0).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });

export default function CoursesReport({ coursesData = [], period, startDate, endDate }) {
    return (
        <AuthenticatedLayout>
            <Head title="Course Analytics Report" />
            <div className="container py-4 min-vh-100 bg-light">
                <div className="d-flex align-items-center justify-content-between mb-4">
                    <div>
                        <h2 className="fw-bold mb-0"><i className="fas fa-graduation-cap text-warning me-2"></i>Course Analytics</h2>
                        <p className="text-muted small mb-0">Period: {period} ({startDate?.slice(0, 10)} to {endDate?.slice(0, 10)})</p>
                    </div>
                </div>

                <div className="card border-0 shadow-sm rounded-4">
                    <div className="card-body p-0 table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="bg-light text-muted small text-uppercase fw-semibold">
                                <tr>
                                    <th className="px-4 py-3">Course Name</th>
                                    <th className="px-4 py-3 text-center">Students</th>
                                    <th className="px-4 py-3 text-end">Revenue</th>
                                </tr>
                            </thead>
                            <tbody>
                                {coursesData.map((d, i) => (
                                    <tr key={i} className="border-bottom border-light">
                                        <td className="px-4 py-3 fw-medium">{d.course_name}</td>
                                        <td className="px-4 py-3 text-center"><span className="badge bg-warning text-dark rounded-pill px-3">{d.student_count}</span></td>
                                        <td className="px-4 py-3 text-end text-success fw-bold">{fmt(d.revenue)} EGP</td>
                                    </tr>
                                ))}
                                {coursesData.length === 0 && (
                                    <tr><td colSpan={3} className="text-center text-muted py-5">No course data for this period</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
