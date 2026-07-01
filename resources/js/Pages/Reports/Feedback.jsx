import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function FeedbackReport({ feedbackData = [], period, startDate, endDate }) {
    return (
        <AuthenticatedLayout>
            <Head title="Student Feedback Report" />
            <div className="container py-4 min-vh-100 bg-light">
                <div className="d-flex align-items-center justify-content-between mb-4">
                    <div>
                        <h2 className="fw-bold mb-0"><i className="fas fa-comment-dots text-info me-2"></i>Feedback Report</h2>
                        <p className="text-muted small mb-0">Period: {period} ({startDate?.slice(0, 10)} to {endDate?.slice(0, 10)})</p>
                    </div>
                </div>

                <div className="card border-0 shadow-sm rounded-4">
                    <div className="card-body p-0 table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="bg-light text-muted small text-uppercase fw-semibold">
                                <tr>
                                    <th className="px-4 py-3">Period</th>
                                    <th className="px-4 py-3 text-center">Avg Rating</th>
                                    <th className="px-4 py-3 text-center">Total Feedback</th>
                                </tr>
                            </thead>
                            <tbody>
                                {feedbackData.map((d, i) => (
                                    <tr key={i} className="border-bottom border-light">
                                        <td className="px-4 py-3 fw-medium">{d.period}</td>
                                        <td className="px-4 py-3 text-center">
                                            <span className="fw-bold text-warning"><i className="fas fa-star me-1"></i>{Number(d.avg_rating).toFixed(1)} / 5.0</span>
                                        </td>
                                        <td className="px-4 py-3 text-center"><span className="badge bg-info bg-opacity-10 text-info rounded-pill px-3">{d.feedback_count}</span></td>
                                    </tr>
                                ))}
                                {feedbackData.length === 0 && (
                                    <tr><td colSpan={3} className="text-center text-muted py-5">No feedback data for this period</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
