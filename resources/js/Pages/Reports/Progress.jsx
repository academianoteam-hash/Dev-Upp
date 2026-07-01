import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function ProgressReport({ progressData = [], period, startDate, endDate }) {
    return (
        <AuthenticatedLayout>
            <Head title="Student Progress Report" />
            <div className="container py-4 min-vh-100 bg-light">
                <div className="d-flex align-items-center justify-content-between mb-4">
                    <div>
                        <h2 className="fw-bold mb-0"><i className="fas fa-tasks text-primary me-2"></i>Student Progress</h2>
                        <p className="text-muted small mb-0">Period: {period} ({startDate?.slice(0, 10)} to {endDate?.slice(0, 10)})</p>
                    </div>
                </div>

                <div className="card border-0 shadow-sm rounded-4">
                    <div className="card-body p-0 table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="bg-light text-muted small text-uppercase fw-semibold">
                                <tr>
                                    <th className="px-4 py-3">Student Name</th>
                                    <th className="px-4 py-3 text-center">Attended Sessions</th>
                                    <th className="px-4 py-3 text-center">Avg Score</th>
                                </tr>
                            </thead>
                            <tbody>
                                {progressData.map((d, i) => (
                                    <tr key={i} className="border-bottom border-light">
                                        <td className="px-4 py-3 fw-medium">{d.student_name}</td>
                                        <td className="px-4 py-3 text-center"><span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-3">{d.sessions_attended}</span></td>
                                        <td className="px-4 py-3 text-center">
                                            <div className="d-flex align-items-center justify-content-center gap-2">
                                                <div className="progress flex-grow-1" style={{ width: 100, height: 8 }}>
                                                    <div className="progress-bar bg-success" style={{ width: `${d.average_score}%` }}></div>
                                                </div>
                                                <span className="fw-bold">{d.average_score}%</span>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {progressData.length === 0 && (
                                    <tr><td colSpan={3} className="text-center text-muted py-5">No progress data for this period</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
