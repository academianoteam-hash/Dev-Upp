import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

export default function QuizReports({
    quizStats,
    startDate,
    endDate,
    performanceData,
    topGroups,
    difficultyStats,
    summary
}) {
    const performanceChartData = {
        labels: performanceData.map(d => d.period),
        datasets: [
            {
                label: 'Avg Score (%)',
                data: performanceData.map(d => d.avg_score),
                backgroundColor: 'rgba(75, 192, 192, 0.7)',
                borderColor: 'rgb(75, 192, 192)',
                borderWidth: 1,
            }
        ],
    };

    return (
        <AuthenticatedLayout>
            <Head title="Quiz Reports - Dev up academy" />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                {/* Header */}
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 fw-bold text-dark">
                        <i className="fas fa-question-circle text-primary me-2"></i>
                        Quiz Performance Reports
                    </h1>
                    <div className="d-flex gap-2">
                        <Link href={route('reports.index')} className="btn btn-outline-secondary rounded-pill shadow-sm px-3">
                            <i className="fas fa-arrow-left me-1"></i> Back
                        </Link>
                    </div>
                </div>

                {/* Summary Stats */}
                <div className="row g-4 mb-4">
                    {Object.entries(summary || {}).map(([key, value], i) => (
                        <div key={i} className="col-md-3">
                            <div className="card border-0 rounded-4 shadow-sm">
                                <div className="card-body p-4">
                                    <div className="text-muted small fw-bold text-uppercase mb-1">{key.replace(/_/g, ' ')}</div>
                                    <h4 className="fw-bold mb-0">
                                        {typeof value === 'number' && key.includes('score') ? `${Math.round(value)}%` : value}
                                    </h4>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Performance Chart */}
                <div className="card border-0 rounded-4 shadow-sm mb-4">
                    <div className="card-header bg-white py-3 px-4 border-bottom">
                        <h5 className="mb-0 fw-bold">Performance Trends</h5>
                    </div>
                    <div className="card-body p-4">
                        <div style={{ height: '300px' }}>
                            <Bar
                                data={performanceChartData}
                                options={{
                                    responsive: true,
                                    maintainAspectRatio: false,
                                    plugins: { legend: { display: false } },
                                    scales: { y: { beginAtZero: true, max: 100 } }
                                }}
                            />
                        </div>
                    </div>
                </div>

                {/* Quiz Breakdown Table */}
                <div className="card border-0 rounded-4 shadow-sm">
                    <div className="card-header bg-white py-3 px-4 border-bottom">
                        <h5 className="mb-0 fw-bold">Individual Quiz Performance</h5>
                    </div>
                    <div className="card-body p-0">
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead className="bg-light">
                                    <tr>
                                        <th className="px-4 py-3 border-0">Quiz Title</th>
                                        <th className="py-3 border-0">Group / Session</th>
                                        <th className="py-3 border-0 text-center">Participants</th>
                                        <th className="px-4 py-3 border-0 text-center">Avg Score</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {quizStats.map((quiz, i) => (
                                        <tr key={i}>
                                            <td className="px-4 py-3 fw-bold">{quiz.title}</td>
                                            <td className="py-3 text-muted small">
                                                {quiz.group_name} <br /> {quiz.topic}
                                            </td>
                                            <td className="py-3 text-center">
                                                <span className="badge bg-light text-dark border rounded-pill px-3">{quiz.participants}</span>
                                            </td>
                                            <td className="px-4 py-3 text-center">
                                                <span className={`badge rounded-pill px-3 ${quiz.avg_score >= 70 ? 'bg-success' : 'bg-warning'}`}>
                                                    {quiz.avg_score}%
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
        </AuthenticatedLayout>
    );
}
