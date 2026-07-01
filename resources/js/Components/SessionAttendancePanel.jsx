import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { router } from '@inertiajs/react';

export default function SessionAttendancePanel({ session, show, onClose }) {
    const [isOpen, setIsOpen] = useState(false);
    const [teacherSubnet, setTeacherSubnet] = useState(null);
    const [presentCount, setPresentCount] = useState(0);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState('');

    const sessionParam = session.uuid ?? session.session_id;

    const fetchStatus = async (showLoadingObj = false) => {
        if (showLoadingObj) setLoading(true);
        try {
            const { data } = await axios.get(route('api.teacher.session.attendance.status', sessionParam));
            setIsOpen(data.is_open);
            setTeacherSubnet(data.teacher_subnet);
            setPresentCount(data.present_count);
            setError(null);
        } catch (err) {
            console.error(err);
            setError('Failed to fetch attendance status.');
        } finally {
            if (showLoadingObj) setLoading(false);
        }
    };

    useEffect(() => {
        if (show) {
            fetchStatus(true);
        }
    }, [show]);

    // Polling every 5 seconds when window is open
    useEffect(() => {
        let interval;
        if (show && isOpen) {
            interval = setInterval(() => {
                fetchStatus(false);
                // Also trigger an Inertia reload for the background table so it stays synced
                router.reload({ only: ['attendanceData'] });
            }, 5000);
        }
        return () => clearInterval(interval);
    }, [show, isOpen]);

    const handleOpen = async () => {
        setActionLoading(true);
        setError(null);
        setSuccessMessage('');
        try {
            const { data } = await axios.post(route('api.teacher.session.attendance.open', sessionParam));
            setIsOpen(true);
            setTeacherSubnet(data.teacher_subnet);
            setSuccessMessage(data.message);
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.error || 'Failed to open attendance window.');
        } finally {
            setActionLoading(false);
            setTimeout(() => setSuccessMessage(''), 3000);
        }
    };

    const handleClose = async () => {
        setActionLoading(true);
        setError(null);
        setSuccessMessage('');
        try {
            const { data } = await axios.post(route('api.teacher.session.attendance.close', sessionParam));
            setIsOpen(false);
            setSuccessMessage(data.message);
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.error || 'Failed to close attendance window.');
        } finally {
            setActionLoading(false);
            setTimeout(() => setSuccessMessage(''), 3000);
        }
    };

    if (!show) return null;

    return (
        <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(5px)' }} tabIndex="-1">
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content border-0 shadow-lg" style={{ borderRadius: '1rem', overflow: 'hidden' }}>
                    <div className="modal-header bg-white border-bottom-0 pt-4 px-4">
                        <h5 className="modal-title fw-bold text-dark d-flex align-items-center">
                            <i className="fas fa-wifi text-primary me-2"></i> Local Network Attendance
                        </h5>
                        <button type="button" className="btn-close shadow-none" onClick={onClose}></button>
                    </div>

                    <div className="modal-body p-4 text-center">
                        {loading ? (
                            <div className="py-5">
                                <div className="spinner-border text-primary" role="status"></div>
                                <p className="text-muted mt-3 mb-0">Loading status...</p>
                            </div>
                        ) : (
                            <>
                                <div className="mb-4">
                                    <div className={`d-inline-flex align-items-center justify-content-center rounded-circle ${isOpen ? 'bg-success bg-opacity-10 text-success' : 'bg-secondary bg-opacity-10 text-secondary'} mb-3`} style={{ width: '80px', height: '80px' }}>
                                        <i className={`fas ${isOpen ? 'fa-broadcast-tower' : 'fa-power-off'} fa-3x`}></i>
                                    </div>
                                    <h4 className="fw-bold mb-1">
                                        {isOpen ? 'Attendance is OPEN' : 'Attendance is CLOSED'}
                                    </h4>
                                    <p className="text-muted small">
                                        {isOpen
                                            ? 'Students on the exact same WiFi network can currently check in.'
                                            : 'Open the window to allow students to check in from your local network.'}
                                    </p>
                                </div>

                                {isOpen && teacherSubnet && (
                                    <div className="bg-light rounded-3 p-3 mb-4 text-start border">
                                        <div className="d-flex justify-content-between align-items-center mb-2">
                                            <span className="text-muted small fw-bold text-uppercase">Active Subnet</span>
                                            <span className="badge bg-primary rounded-pill px-3 py-2">{teacherSubnet}.x</span>
                                        </div>
                                        <div className="d-flex justify-content-between align-items-center">
                                            <span className="text-muted small fw-bold text-uppercase">Check-ins</span>
                                            <span className="badge bg-success rounded-pill px-3 py-2">{presentCount} Present</span>
                                        </div>
                                    </div>
                                )}

                                {error && (
                                    <div className="alert alert-danger py-2 small rounded-3 mb-4">{error}</div>
                                )}
                                {successMessage && (
                                    <div className="alert alert-success py-2 small rounded-3 mb-4">{successMessage}</div>
                                )}

                                <div className="d-grid gap-2">
                                    {isOpen ? (
                                        <button
                                            className="btn btn-danger btn-lg rounded-pill fw-bold shadow-sm"
                                            onClick={handleClose}
                                            disabled={actionLoading}
                                        >
                                            {actionLoading ? <i className="fas fa-spinner fa-spin me-2"></i> : <i className="fas fa-times-circle me-2"></i>}
                                            Close Attendance
                                        </button>
                                    ) : (
                                        <button
                                            className="btn btn-primary btn-lg rounded-pill fw-bold shadow-sm"
                                            onClick={handleOpen}
                                            disabled={actionLoading}
                                        >
                                            {actionLoading ? <i className="fas fa-spinner fa-spin me-2"></i> : <i className="fas fa-play-circle me-2"></i>}
                                            Open Attendance Window
                                        </button>
                                    )}
                                </div>
                            </>
                        )}
                    </div>
                    {isOpen && (
                        <div className="modal-footer bg-light border-0 justify-content-center py-3">
                            <span className="text-muted small">
                                <i className="fas fa-circle-notch fa-spin me-2"></i> Monitoring for new check-ins...
                            </span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
