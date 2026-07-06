import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
);

export default function ReportsIndex({
    revenueData,
    groupsData,
    totalRevenue,
    totalExpenses,
    totalStudents,
    activeStudents,
    averageScore,
    attendanceRate,
    monthlyStats
}) {
    const revenueChartData = {
        labels: revenueData.map(item => item.month),
        datasets: [
            {
                label: 'Revenue (EGP)',
                data: revenueData.map(item => item.amount),
                borderColor: 'rgb(13, 110, 253)',
                backgroundColor: 'rgba(13, 110, 253, 0.5)',
                tension: 0.3,
            }
        ],
    };

    const groupsChartData = {
        labels: groupsData.map(item => item.name),
        datasets: [
            {
                label: 'Students per Group',
                data: groupsData.map(item => item.students),
                backgroundColor: [
                    'rgba(255, 99, 132, 0.7)',
                    'rgba(54, 162, 235, 0.7)',
                    'rgba(255, 206, 86, 0.7)',
                    'rgba(75, 192, 192, 0.7)',
                    'rgba(153, 102, 255, 0.7)',
                ],
            }
        ],
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EGP' }).format(amount);
    };

    return (
        <AuthenticatedLayout>
            <Head title="Reports Dashboard - Dev up academy" />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 fw-bold text-dark">
                        <i className="fas fa-chart-pie text-primary me-2"></i>
                        Reports Dashboard
                    </h1>
                    <div className="d-flex gap-2">
                        <Link href={route('reports.financial')} className="btn btn-primary rounded-pill shadow-sm px-4">
                            <i className="fas fa-file-invoice-dollar me-2"></i>Financial Reports
                        </Link>
                        <Link href={route('reports.students.index')} className="btn btn-info text-white rounded-pill shadow-sm px-4">
                            <i className="fas fa-user-graduate me-2"></i>Student Reports
                        </Link>
                        <Link href={route('reports.students.financial.details')} className="btn btn-warning text-dark rounded-pill shadow-sm px-4">
                            <i className="fas fa-file-invoice-dollar me-2"></i>Detailed Financials
                        </Link>
                    </div>
                </div>

                {/* Detailed Report Quick Links */}
                <div className="row row-cols-1 row-cols-md-5 g-3 mb-4">
                    <div className="col">
                        <Link href={route('reports.performance')} className="text-decoration-none">
                            <div className="card border-0 rounded-4 shadow-sm hover-lift transition-all h-100">
                                <div className="card-body p-3 text-center">
                                    <i className="fas fa-chart-line text-primary mb-2 fa-lg"></i>
                                    <div className="small fw-bold text-dark">Performance</div>
                                </div>
                            </div>
                        </Link>
                    </div>
                    <div className="col">
                        <Link href={route('reports.registrations.index')} className="text-decoration-none">
                            <div className="card border-0 rounded-4 shadow-sm hover-lift transition-all h-100">
                                <div className="card-body p-3 text-center">
                                    <i className="fas fa-user-plus text-success mb-2 fa-lg"></i>
                                    <div className="small fw-bold text-dark">Enrollment</div>
                                </div>
                            </div>
                        </Link>
                    </div>
                    <div className="col">
                        <Link href={route('reports.attendance')} className="text-decoration-none">
                            <div className="card border-0 rounded-4 shadow-sm hover-lift transition-all h-100">
                                <div className="card-body p-3 text-center">
                                    <i className="fas fa-calendar-check text-info mb-2 fa-lg"></i>
                                    <div className="small fw-bold text-dark">Attendance</div>
                                </div>
                            </div>
                        </Link>
                    </div>
                    <div className="col">
                        <Link href={route('reports.groups')} className="text-decoration-none">
                            <div className="card border-0 rounded-4 shadow-sm hover-lift transition-all h-100">
                                <div className="card-body p-3 text-center">
                                    <i className="fas fa-users-viewfinder text-info mb-2 fa-lg"></i>
                                    <div className="small fw-bold text-dark">Groups</div>
                                </div>
                            </div>
                        </Link>
                    </div>
                    <div className="col">
                        <Link href={route('reports.teachers')} className="text-decoration-none">
                            <div className="card border-0 rounded-4 shadow-sm hover-lift transition-all h-100">
                                <div className="card-body p-3 text-center">
                                    <i className="fas fa-chalkboard-teacher text-warning mb-2 fa-lg"></i>
                                    <div className="small fw-bold text-dark">Teachers</div>
                                </div>
                            </div>
                        </Link>
                    </div>
                </div>

                {/* Summary Cards */}
                <div className="row g-4 mb-4">
                    <div className="col-md-3">
                        <div className="card border-0 rounded-4 shadow-sm h-100">
                            <div className="card-body p-4">
                                <div className="d-flex align-items-center mb-3">
                                    <div className="rounded-circle bg-primary-subtle text-primary p-3 me-3">
                                        <i className="fas fa-dollar-sign fa-lg"></i>
                                    </div>
                                    <div>
                                        <div className="text-muted small fw-bold text-uppercase">30-Day Revenue</div>
                                        <h4 className="fw-bold mb-0">{formatCurrency(totalRevenue)}</h4>
                                    </div>
                                </div>
                                <div className="progress rounded-pill" style={{ height: '6px' }}>
                                    <div className="progress-bar bg-primary" style={{ width: '70%' }}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card border-0 rounded-4 shadow-sm h-100">
                            <div className="card-body p-4">
                                <div className="d-flex align-items-center mb-3">
                                    <div className="rounded-circle bg-success-subtle text-success p-3 me-3">
                                        <i className="fas fa-users fa-lg"></i>
                                    </div>
                                    <div>
                                        <div className="text-muted small fw-bold text-uppercase">Total Students</div>
                                        <h4 className="fw-bold mb-0">{totalStudents}</h4>
                                    </div>
                                </div>
                                <div className="text-muted small">
                                    <span className="text-success fw-bold">{activeStudents}</span> active currently
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card border-0 rounded-4 shadow-sm h-100">
                            <div className="card-body p-4">
                                <div className="d-flex align-items-center mb-3">
                                    <div className="rounded-circle bg-warning-subtle text-warning p-3 me-3">
                                        <i className="fas fa-star fa-lg"></i>
                                    </div>
                                    <div>
                                        <div className="text-muted small fw-bold text-uppercase">Avg Quiz Score</div>
                                        <h4 className="fw-bold mb-0">{Math.round(averageScore)}%</h4>
                                    </div>
                                </div>
                                <div className="progress rounded-pill" style={{ height: '6px' }}>
                                    <div className="progress-bar bg-warning" style={{ width: `${averageScore}%` }}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card border-0 rounded-4 shadow-sm h-100">
                            <div className="card-body p-4">
                                <div className="d-flex align-items-center mb-3">
                                    <div className="rounded-circle bg-info-subtle text-info p-3 me-3">
                                        <i className="fas fa-calendar-check fa-lg"></i>
                                    </div>
                                    <div>
                                        <div className="text-muted small fw-bold text-uppercase">Attendance Rate</div>
                                        <h4 className="fw-bold mb-0">{Math.round(attendanceRate)}%</h4>
                                    </div>
                                </div>
                                <div className="progress rounded-pill" style={{ height: '6px' }}>
                                    <div className="progress-bar bg-info" style={{ width: `${attendanceRate}%` }}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Charts Section */}
                <div className="row g-4 mb-4">
                    <div className="col-lg-8">
                        <div className="card border-0 rounded-4 shadow-sm h-100">
                            <div className="card-header bg-white py-3 px-4 border-bottom">
                                <h5 className="mb-0 fw-bold">Revenue Growth (Last 12 Months)</h5>
                            </div>
                            <div className="card-body p-4">
                                <div style={{ height: '300px' }}>
                                    <Line
                                        data={revenueChartData}
                                        options={{
                                            responsive: true,
                                            maintainAspectRatio: false,
                                            plugins: { legend: { display: false } },
                                            scales: { y: { beginAtZero: true } }
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4">
                        <div className="card border-0 rounded-4 shadow-sm h-100">
                            <div className="card-header bg-white py-3 px-4 border-bottom">
                                <h5 className="mb-0 fw-bold">Top Groups (by Enrollment)</h5>
                            </div>
                            <div className="card-body p-4">
                                <div style={{ height: '300px' }}>
                                    <Bar
                                        data={groupsChartData}
                                        options={{
                                            responsive: true,
                                            maintainAspectRatio: false,
                                            indexAxis: 'y',
                                            plugins: { legend: { display: false } }
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Detailed Stats Table */}
                <div className="card border-0 rounded-4 shadow-sm">
                    <div className="card-header bg-white py-3 px-4 border-bottom d-flex align-items-center justify-content-between">
                        <h5 className="mb-0 fw-bold">Monthly Performance Summary</h5>
                        <button className="btn btn-sm btn-outline-secondary rounded-pill px-3">
                            <i className="fas fa-download me-1"></i>Export Data
                        </button>
                    </div>
                    <div className="card-body p-0">
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead className="bg-light">
                                    <tr>
                                        <th className="px-4 py-3 border-0">Month</th>
                                        <th className="py-3 border-0">Revenue</th>
                                        <th className="py-3 border-0">Expenses</th>
                                        <th className="py-3 border-0 text-center">Enrollments</th>
                                        <th className="py-3 border-0 text-center">Attendance</th>
                                        <th className="px-4 py-3 border-0 text-center">Success Rate</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {monthlyStats.map((stat, i) => (
                                        <tr key={i}>
                                            <td className="px-4 py-3 fw-bold">{stat.month}</td>
                                            <td className="py-3 text-success fw-semibold">{formatCurrency(stat.revenue)}</td>
                                            <td className="py-3 text-danger">{formatCurrency(stat.expenses)}</td>
                                            <td className="py-3 text-center">
                                                <span className="badge bg-light text-dark border rounded-pill px-3">{stat.enrollments}</span>
                                            </td>
                                            <td className="py-3 text-center">
                                                <div className="d-flex align-items-center justify-content-center">
                                                    <div className="me-2 small">{Math.round(stat.attendance_rate)}%</div>
                                                    <div className="progress rounded-pill w-50" style={{ height: '4px' }}>
                                                        <div className="progress-bar bg-info" style={{ width: `${stat.attendance_rate}%` }}></div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-center">
                                                <span className={`badge rounded-pill px-3 ${stat.success_rate > 70 ? 'bg-success' : 'bg-warning'}`}>
                                                    {Math.round(stat.success_rate)}%
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .hover-lift:hover { transform: translateY(-5px); }
                .transition-all { transition: all 0.3s ease; }
            ` }} />
        </AuthenticatedLayout>
    );
}
