import React, { useState, useEffect } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import axios from 'axios';

export default function VideoEngagementDashboard({ videoId }) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, [videoId]);

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await axios.get(route('videos.details', videoId));
            setData(response.data);
        } catch (error) {
            console.error("Error fetching engagement data", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return (
        <AuthenticatedLayout>
            <div className="p-8 text-center">
                <div className="spinner-border text-primary" role="status"></div>
                <p className="mt-2 theme-text-main">Loading engagement data...</p>
            </div>
        </AuthenticatedLayout>
    );

    const { video, engagement } = data;

    const renderTimeline = (segments, duration) => {
        if (!segments || segments.length === 0) return <div className="timeline-empty">No data</div>;
        
        // Duration might not be known if it's a new video or YouTube
        // We'll estimate duration from segments if not provided
        const maxTime = duration || Math.max(...segments.map(s => s[1]), 1);

        return (
            <div className="video-timeline-container bg-light rounded-pill overflow-hidden" style={{ height: '8px', position: 'relative' }}>
                {segments.map((segment, idx) => {
                    const left = (segment[0] / maxTime) * 100;
                    const width = ((segment[1] - segment[0]) / maxTime) * 100;
                    return (
                        <div 
                            key={idx} 
                            className="bg-primary position-absolute h-100" 
                            style={{ left: `${left}%`, width: `${width}%` }}
                            title={`Watched: ${Math.round(segment[0])}s - ${Math.round(segment[1])}s`}
                        ></div>
                    );
                })}
            </div>
        );
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Engagement: ${video.title}`} />

            <div className="mb-5 d-flex justify-content-between align-items-center">
                <div>
                    <h1 className="h3 fw-bold theme-text-main mb-1">Video Engagement</h1>
                    <p className="text-muted mb-0">{video.title}</p>
                </div>
                <button onClick={fetchData} className="btn theme-card border theme-border theme-text-main rounded-pill px-4">
                    <i className="fas fa-sync-alt me-2"></i> Refresh Data
                </button>
            </div>

            <div className="row">
                <div className="col-12">
                    <div className="card theme-card border-0 shadow-sm rounded-4 overflow-hidden">
                        <div className="card-header theme-badge-bg border-0 py-3 px-4">
                            <h5 className="mb-0 fw-bold theme-text-main">Student Watch Progress</h5>
                        </div>
                        <div className="card-body p-0">
                            <div className="table-responsive">
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="theme-badge-bg">
                                        <tr className="theme-text-main border-bottom theme-border">
                                            <th className="px-4 py-3">Student</th>
                                            <th className="py-3">Watched</th>
                                            <th className="py-3" style={{ width: '40%' }}>Timeline (where they watched)</th>
                                            <th className="py-3 text-center">Status</th>
                                            <th className="px-4 py-3 text-end">Last Seen</th>
                                        </tr>
                                    </thead>
                                    <tbody className="theme-text-main">
                                        {engagement.length > 0 ? engagement.map(record => (
                                            <tr key={record.id} className="border-bottom theme-border">
                                                <td className="px-4 py-3">
                                                    <div className="fw-bold">{record.student?.student_name}</div>
                                                    <small className="text-muted">ID: {record.student_id}</small>
                                                </td>
                                                <td className="py-3">
                                                    <div className="fw-bold text-primary">{Math.round(record.watched_percentage || 0)}% Complete</div>
                                                    <small className="text-muted">{Math.round(record.watched_seconds / 60)} min watched</small>
                                                </td>
                                                <td className="py-3">
                                                    {renderTimeline(record.watched_segments, 0)}
                                                </td>
                                                <td className="py-3 text-center">
                                                    {record.is_completed ? (
                                                        <span className="badge bg-success-subtle text-success rounded-pill px-3">Completed</span>
                                                    ) : (
                                                        <span className="badge bg-warning-subtle text-warning rounded-pill px-3">In Progress</span>
                                                    )}
                                                </td>
                                                <td className="px-4 py-3 text-end text-muted small">
                                                    {new Date(record.last_heartbeat_at).toLocaleString()} 
                                                    <br />
                                                    at {Math.round(record.last_position)}s
                                                </td>
                                            </tr>
                                        )) : (
                                            <tr>
                                                <td colSpan="5" className="text-center py-5 text-muted">
                                                    <i className="fas fa-chart-line fa-3x mb-3 opacity-25"></i>
                                                    <p>No engagement data found for this video yet.</p>
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                .video-timeline-container {
                    min-width: 200px;
                }
                .timeline-empty {
                    font-size: 0.8rem;
                    color: #94a3b8;
                    font-style: italic;
                }
            `}} />
        </AuthenticatedLayout>
    );
}
