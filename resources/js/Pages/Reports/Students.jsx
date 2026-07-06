import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
} from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
);

export default function StudentReports({
    period,
    startDate,
    endDate,
    enrollmentTrends,
    topStudents,
    popularGroups
}) {
    const enrollmentChartData = {
        labels: enrollmentTrends.map(d => d.period),
        datasets: [
            {
                label: 'New Enrollments',
                data: enrollmentTrends.map(d => d.count),
                backgroundColor: 'rgba(54, 162, 235, 0.7)',
                borderColor: 'rgb(54, 162, 235)',
                borderWidth: 1,
            }
        ],
    };

    const popularGroupsData = {
        labels: popularGroups.map(g => g.name),
        datasets: [
            {
                data: popularGroups.map(g => g.students),
                backgroundColor: [
                    '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C2', '#9966FF', '#C9CBCF'
                ],
            }
        ],
    };

    return (
        <AuthenticatedLayout>
            <Head title="Student Reports - Dev up academy" />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 fw-bold text-dark">
                        <i className="fas fa-user-graduate text-primary me-2"></i>
                        Student Reports
                    </h1>
                    <div className="d-flex gap-2">
                        <Link href={route('reports.index')} className="btn btn-outline-secondary rounded-pill shadow-sm px-3">
                            <i className="fas fa-arrow-left me-1"></i> Back to Dashboard
                        </Link>
                    </div>
                </div>

                <div className="row g-4 mb-4">
                    {/* Enrollment Trends */}
                    <div className="col-lg-8">
                        <div className="card border-0 rounded-4 shadow-sm h-100">
                            <div className="card-header bg-white py-3 px-4 border-bottom">
                                <h5 className="mb-0 fw-bold">Enrollment Trends</h5>
                            </div>
                            <div className="card-body p-4">
                                <div style={{ height: '300px' }}>
                                    <Bar
                                        data={enrollmentChartData}
                                        options={{
                                            responsive: true,
                                            maintainAspectRatio: false,
                                            plugins: { legend: { display: false } }
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Popular Groups */}
                    <div className="col-lg-4">
                        <div className="card border-0 rounded-4 shadow-sm h-100">
                            <div className="card-header bg-white py-3 px-4 border-bottom">
                                <h5 className="mb-0 fw-bold">Group Distribution</h5>
                            </div>
                            <div className="card-body p-4 d-flex align-items-center justify-content-center">
                                <div style={{ height: '250px' }}>
                                    <Pie
                                        data={popularGroupsData}
                                        options={{ responsive: true, maintainAspectRatio: false }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Top Performing Students */}
                <div className="card border-0 rounded-4 shadow-sm">
                    <div className="card-header bg-white py-3 px-4 border-bottom">
                        <h5 className="mb-0 fw-bold">Top Performing Students</h5>
                    </div>
                    <div className="card-body p-0">
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead className="bg-light">
                                    <tr>
                                        <th className="px-4 py-3 border-0">Student Name</th>
                                        <th className="py-3 border-0 text-center">Avg Score</th>
                                        <th className="py-3 border-0 text-center">Quizzes Taken</th>
                                        <th className="px-4 py-3 border-0 text-end">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {topStudents.map((student, i) => (
                                        <tr key={i}>
                                            <td className="px-4 py-3">
                                                <div className="d-flex align-items-center">
                                                    <div className="rounded-circle bg-primary-subtle text-primary p-2 me-3 fw-bold small">
                                                        {student.student_name?.[0]?.toUpperCase()}
                                                    </div>
                                                    <div className="fw-bold text-dark">{student.student_name}</div>
                                                </div>
                                            </td>
                                            <td className="py-3 text-center">
                                                <div className="d-flex align-items-center justify-content-center">
                                                    <span className={`badge rounded-pill px-3 ${student.avg_score >= 85 ? 'bg-success' : 'bg-primary'}`}>
                                                        {parseFloat(student.avg_score).toFixed(1)}%
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="py-3 text-center">
                                                <span className="text-muted">{student.quizzes_taken}</span>
                                            </td>
                                            <td className="px-4 py-3 text-end">
                                                <button className="btn btn-sm btn-light rounded-pill px-3 border">
                                                    View Profile
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
