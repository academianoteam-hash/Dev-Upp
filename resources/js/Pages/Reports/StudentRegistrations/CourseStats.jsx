import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function CourseStatistics({ courseStats }) {
    const totalSelections = courseStats.reduce((sum, s) => sum + s.total_selections, 0);

    return (
        <AuthenticatedLayout>
            <Head title="Course Registration Statistics" />
            <div className="container py-4 min-vh-100 bg-light">
                <div className="d-flex align-items-center justify-content-between mb-4">
                    <div>
                        <h2 className="fw-bold mb-0">
                            <i className="fas fa-chart-bar text-primary me-2"></i>Course Statistics
                        </h2>
                        <p className="text-muted small mb-0">Demand and registration trends per course</p>
                    </div>
                    <Link href={route('reports.student-registrations')} className="btn btn-light border rounded-pill px-4">
                        <i className="fas fa-arrow-left me-2"></i>Back to Registrations
                    </Link>
                </div>

                <div className="row g-4">
                    {courseStats.map((stat, i) => (
                        <div key={i} className="col-md-6 col-xl-4">
                            <div className="card border-0 shadow-sm rounded-4 h-100 p-2 overflow-hidden">
                                <div className="card-body p-3">
                                    <div className="d-flex justify-content-between align-items-start mb-3">
                                        <div className="flex-grow-1">
                                            <h5 className="fw-bold mb-1 text-primary">{stat.course?.course_name}</h5>
                                            <p className="text-muted small mb-0">Total: <strong>{stat.total_selections}</strong> registrations</p>
                                        </div>
                                        <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center fw-bold"
                                            style={{ width: 44, height: 44 }}>
                                            {Math.round((stat.total_selections / totalSelections) * 100)}%
                                        </div>
                                    </div>

                                    <div className="progress rounded-pill mb-4" style={{ height: 10 }}>
                                        <div className="progress-bar bg-primary" role="progressbar"
                                            style={{ width: `${(stat.total_selections / totalSelections) * 100}%` }}
                                            aria-valuenow={stat.total_selections} aria-valuemin="0" aria-valuemax={totalSelections}></div>
                                    </div>

                                    <div className="row g-2">
                                        <div className="col-6">
                                            <div className="bg-info bg-opacity-10 rounded-3 p-3 text-center">
                                                <p className="small text-muted mb-1 text-uppercase fw-bold">Initial</p>
                                                <h4 className="fw-bold mb-0 text-info">{stat.initial_selections}</h4>
                                            </div>
                                        </div>
                                        <div className="col-6">
                                            <div className="bg-warning bg-opacity-10 rounded-3 p-3 text-center">
                                                <p className="small text-muted mb-1 text-uppercase fw-bold">Updated</p>
                                                <h4 className="fw-bold mb-0 text-warning">{stat.updated_selections}</h4>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-light p-3 border-top mt-3 text-center">
                                    <Link href={route('reports.student-registrations', { course_id: stat.course_id })}
                                        className="text-primary text-decoration-none small fw-bold">
                                        View Students <i className="fas fa-chevron-right ms-1"></i>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}

                    {courseStats.length === 0 && (
                        <div className="col-12 text-center py-5">
                            <div className="bg-white rounded-5 p-5 shadow-sm inline-block">
                                <i className="fas fa-chart-line fa-4x text-light mb-4"></i>
                                <h4 className="fw-bold">No statistics data</h4>
                                <p className="text-muted">There are no registration selections recorded yet.</p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Visual Summary Card */}
                {courseStats.length > 0 && (
                    <div className="card border-0 shadow-sm rounded-4 mt-5 bg-primary text-white p-4">
                        <div className="row g-4 align-items-center">
                            <div className="col-md-8">
                                <h4 className="fw-bold mb-2">Total Combined Registrations</h4>
                                <p className="mb-0 opacity-75">This includes both initial selections made by students during registration and updates made by administrators afterwards.</p>
                            </div>
                            <div className="col-md-4 text-center">
                                <h1 className="fw-bold display-4 mb-0">{totalSelections}</h1>
                                <p className="small text-uppercase fw-bold mb-0">Selections</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}

// Helper to provide the layout since standard wrap might differ
function Layout({ children }) {
    return (
        <AuthenticatedLayout>
            {children}
        </AuthenticatedLayout>
    );
}
