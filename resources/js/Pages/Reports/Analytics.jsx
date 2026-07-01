import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

const fmt = (v) => Number(v || 0).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });

export default function AnalyticsReport({ analyticsData = {}, period, startDate, endDate }) {
    return (
        <AuthenticatedLayout>
            <Head title="General Analytics" />
            <div className="container py-4 min-vh-100 bg-light">
                <div className="d-flex align-items-center justify-content-between mb-4">
                    <div>
                        <h2 className="fw-bold mb-0"><i className="fas fa-chart-pie text-dark me-2"></i>General Analytics</h2>
                        <p className="text-muted small mb-0">Period: {period} ({startDate?.slice(0, 10)} to {endDate?.slice(0, 10)})</p>
                    </div>
                </div>

                <div className="row g-4 mb-4">
                    {[
                        { label: 'Total Registrations', value: analyticsData.total_registrations, icon: 'fas fa-users', color: 'primary' },
                        { label: 'Active Courses', value: analyticsData.active_courses, icon: 'fas fa-book', color: 'warning' },
                        { label: 'Total Revenue', value: fmt(analyticsData.total_revenue) + ' EGP', icon: 'fas fa-coins', color: 'success' },
                        { label: 'Total Expenses', value: fmt(analyticsData.total_expenses) + ' EGP', icon: 'fas fa-receipt', color: 'danger' },
                    ].map((s, i) => (
                        <div key={i} className="col-md-3">
                            <div className="card border-0 shadow-sm rounded-4 h-100">
                                <div className="card-body p-4 text-center">
                                    <div className={`bg-${s.color} bg-opacity-10 text-${s.color} rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3`}
                                        style={{ width: 64, height: 64 }}>
                                        <i className={`${s.icon} fa-2x`}></i>
                                    </div>
                                    <p className="text-muted small fw-bold mb-1 text-uppercase">{s.label}</p>
                                    <h4 className="fw-bold mb-0">{s.value}</h4>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
