import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import axios from 'axios';
import { Modal, Button, Spinner } from 'react-bootstrap';

export default function SessionAttendanceQR({ session, show, onClose }) {
    const [qrToken, setQrToken] = useState(null);
    const [expiresAt, setExpiresAt] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch a new QR cryptographic token
    const fetchNewToken = async () => {
        try {
            setError(null);
            const response = await axios.get(`/api/sessions/${session.id}/qr-token`);

            if (response.data.success) {
                setQrToken(response.data.token);
                setExpiresAt(new Date(response.data.expires_at));
                setIsLoading(false);

                // Return the precise refresh interval requested by the server
                return response.data.refresh_interval_ms;
            }
        } catch (err) {
            console.error('Failed to fetch QR token:', err);
            setError(err.response?.data?.error || 'Connection error. Please check your internet.');
            setIsLoading(false);
            return null;
        }
    };

    // The Polling Loop Engine
    useEffect(() => {
        let timeoutId;

        const startPolling = async () => {
            if (show && session) {
                setIsLoading(true);
                const intervalMs = await fetchNewToken();

                // If successful, queue the next fetch slightly before expiration
                if (intervalMs) {
                    timeoutId = setTimeout(startPolling, intervalMs);
                }
            }
        };

        if (show) {
            startPolling();
        }

        // Cleanup exactly when modal closes or unmounts
        return () => {
            if (timeoutId) clearTimeout(timeoutId);
        };
    }, [show, session]);

    return (
        <Modal show={show} onHide={onClose} size="lg" centered backdrop="static" keyboard={false}>
            <Modal.Header closeButton className="border-0 pb-0">
                <Modal.Title className="fw-bold w-100 text-center">
                    <i className="fa-solid fa-qrcode text-primary me-2"></i>
                    Session Attendance
                </Modal.Title>
            </Modal.Header>
            <Modal.Body className="text-center py-5">

                <div className="mb-4">
                    <h4 className="fw-bold text-dark">{session?.name || 'Live Session'}</h4>
                    <p className="text-muted">Ask students to scan this code using the Academy App.</p>
                </div>

                {isLoading && !qrToken ? (
                    <div className="py-5">
                        <Spinner animation="border" variant="primary" style={{ width: '3rem', height: '3rem' }} />
                        <h5 className="mt-3 text-muted">Generating Secure Passcode...</h5>
                    </div>
                ) : error ? (
                    <div className="alert alert-danger mx-5">
                        <i className="fa-solid fa-triangle-exclamation fs-3 mb-2"></i>
                        <h5>Security Error</h5>
                        <p className="mb-0">{error}</p>
                        <Button variant="outline-danger" className="mt-3" onClick={fetchNewToken}>
                            Try Again
                        </Button>
                    </div>
                ) : (
                    <div className="qr-container position-relative d-inline-block p-4 bg-white rounded-4 shadow-sm border">
                        {/* Dynamic QR Code */}
                        <QRCodeSVG
                            value={qrToken}
                            size={320}
                            level="H"
                            includeMargin={false}
                        />

                        {/* Visual Security Indicator */}
                        <div className="mt-4 d-flex align-items-center justify-content-center text-success fw-bold">
                            <Spinner animation="grow" size="sm" className="me-2" />
                            Live Secure Connection
                        </div>
                        <small className="text-muted d-block mt-1">Code refreshes automatically every 10 seconds to prevent sharing.</small>
                    </div>
                )}

            </Modal.Body>
            <Modal.Footer className="border-0 justify-content-center pt-0 pb-4">
                <Button variant="secondary" size="lg" className="px-5 rounded-pill" onClick={onClose}>
                    Close Scanner
                </Button>
            </Modal.Footer>
        </Modal>
    );
}
