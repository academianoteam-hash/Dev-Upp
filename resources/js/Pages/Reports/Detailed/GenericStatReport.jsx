import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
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
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend
);

export default function GenericStatReport({ data, title, label, period, startDate, endDate }) {
    const chartData = {
        labels: data.map(d => d.period),
        datasets: [
            {
                label: label,
                data: data.map(d => d.avg_score || d.enrollments || d.certificates_count || 0),
                borderColor: 'rgb(13, 110, 253)',
                backgroundColor: 'rgba(13, 110, 253, 0.5)',
                tension: 0.3,
            }
        ],
    };

    const handleFilterChange = (newPeriod) => {
        const currentUrl = window.location.pathname;
        router.get(currentUrl, {
            period: newPeriod,
            start_date: startDate,
            end_date: endDate
        }, { preserveState: true });
    };

    return (
        <AuthenticatedLayout>
            <Head title={`${title} - Dev up academy`} />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 fw-bold text-dark">
                        <i className="fas fa-chart-line text-primary me-2"></i>
                        {title}
                    </h1>
                    <div className="btn-group shadow-sm rounded-pill overflow-hidden">
                        <button
                            className={`btn ${period === 'daily' ? 'btn-primary' : 'btn-white'}`}
                            onClick={() => handleFilterChange('daily')}
                        >Daily</button>
                        <button
                            className={`btn ${period === 'monthly' ? 'btn-primary' : 'btn-white'}`}
                            onClick={() => handleFilterChange('monthly')}
                        >Monthly</button>
                        <button
                            className={`btn ${period === 'yearly' ? 'btn-primary' : 'btn-white'}`}
                            onClick={() => handleFilterChange('yearly')}
                        >Yearly</button>
                    </div>
                </div>

                <div className="card border-0 rounded-4 shadow-sm mb-4">
                    <div className="card-header bg-white py-3 px-4 border-bottom">
                        <h5 className="mb-0 fw-bold text-muted small text-uppercase">Trend Analysis</h5>
                    </div>
                    <div className="card-body p-4">
                        <div style={{ height: '400px' }}>
                            <Line
                                data={chartData}
                                options={{
                                    responsive: true,
                                    maintainAspectRatio: false,
                                    plugins: { legend: { position: 'top' } },
                                    scales: { y: { beginAtZero: true } }
                                }}
                            />
                        </div>
                    </div>
                </div>

                <div className="card border-0 rounded-4 shadow-sm">
                    <div className="card-header bg-white py-3 px-4 border-bottom">
                        <h5 className="mb-0 fw-bold">Detailed Data Breakdown</h5>
                    </div>
                    <div className="card-body p-0">
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead className="bg-light">
                                    <tr>
                                        <th className="px-4 py-3 border-0">Period</th>
                                        <th className="px-4 py-3 border-0 text-end">{label}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.map((item, i) => (
                                        <tr key={i}>
                                            <td className="px-4 py-3 fw-bold">{item.period}</td>
                                            <td className="px-4 py-3 text-end">
                                                <span className="badge bg-primary-subtle text-primary rounded-pill px-3">
                                                    {item.avg_score !== undefined ? `${parseFloat(item.avg_score).toFixed(1)}%` :
                                                        item.enrollments !== undefined ? item.enrollments :
                                                            item.certificates_count}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                    {data.length === 0 && (
                                        <tr><td colSpan="2" className="text-center py-5 text-muted">No data available for the selected period.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .btn-white { background-color: #fff; border: 1px solid #dee2e6; }
                .btn-white:hover { background-color: #f8f9fa; }
            ` }} />
        </AuthenticatedLayout>
    );
}
