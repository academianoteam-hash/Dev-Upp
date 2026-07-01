import React, { useState, useEffect } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { Modal, Button, Spinner } from 'react-bootstrap';
import axios from 'axios';

export default function StudentProximityScanner({ session, show, onClose, onAttendanceRecorded }) {
    const [scanResult, setScanResult] = useState(null);
    const [error, setError] = useState(null);
    const [isVerifying, setIsVerifying] = useState(false);
    const [successMessage, setSuccessMessage] = useState(null);

    useEffect(() => {
        if (!show) return;

        // Reset state on open
        setScanResult(null);
        setError(null);
        setIsVerifying(false);
        setSuccessMessage(null);

        // Required to ensure the DOM element exists before initializing
        const timeoutId = setTimeout(() => {
            const scanner = new Html5QrcodeScanner(
                "reader",
                { fps: 10, qrbox: { width: 250, height: 250 } },
                /* verbose= */ false
            );

            // Handle successful scan
            scanner.render(async (decodedText) => {
                // Pause scanner to prevent double requests
                scanner.pause();
                setScanResult(decodedText);
                setIsVerifying(true);
                setError(null);

                try {
                    // Send the 10-second token to the backend for cryptographic validation
                    const response = await axios.post('/api/student/attendance/scan', {
                        token: decodedText
                    });

                    // Attendance Recorded Successfully
                    setSuccessMessage(response.data.message);

                    // Stop the camera
                    scanner.clear();

                    // Optional callback to refresh the parent view
                    if (onAttendanceRecorded) {
                        onAttendanceRecorded();
                    }

                } catch (err) {
                    console.error('Attendance Validation Error:', err);
                    // The token was invalid, expired, or the student isn't enrolled
                    setError(err.response?.data?.error || 'Verification failed. Please try again.');

                    // Resume scanning so they can try again if it was a bad scan/expired
                    setTimeout(() => {
                        scanner.resume();
                        setIsVerifying(false);
                        setScanResult(null);
                    }, 3000); // Wait 3 seconds before allowing next scan for UX
                }
            }, (err) => {
                // Ignored - fires continuously while searching for a QR
            });

            return () => {
                scanner.clear().catch(error => console.error("Failed to clear html5QrcodeScanner. ", error));
            };
        }, 100);

        return () => clearTimeout(timeoutId);
    }, [show, session]);

    return (
        <Modal show={show} onHide={onClose} size="lg" centered backdrop="static" keyboard={false}>
            <Modal.Header closeButton className="border-0 pb-0">
                <Modal.Title className="fw-bold w-100 text-center">
                    <i className="fa-solid fa-expand text-primary me-2"></i>
                    Scan Attendance
                </Modal.Title>
            </Modal.Header>
            <Modal.Body className="text-center py-4">

                <div className="mb-4">
                    <h4 className="fw-bold text-dark">{session?.topic || 'Live Session'}</h4>
                    <p className="text-muted">Point your camera at the Teacher's screen to log your attendance.</p>
                </div>

                {successMessage ? (
                    <div className="py-5 bg-success-subtle rounded-4 text-success border border-success-subtle">
                        <i className="fa-solid fa-circle-check fa-4x mb-3"></i>
                        <h4 className="fw-bold">Present</h4>
                        <p className="mb-0 px-4">{successMessage}</p>
                    </div>
                ) : (
                    <div className="position-relative">
                        {/* The Div required by Html5QrcodeScanner */}
                        <div id="reader" className="mx-auto rounded-4 overflow-hidden shadow-sm border" style={{ maxWidth: '400px' }}></div>

                        {/* Verifying Overlay */}
                        {isVerifying && (
                            <div className="position-absolute top-0 w-100 h-100 d-flex flex-column align-items-center justify-content-center rounded-4" style={{ backgroundColor: 'rgba(255,255,255,0.9)', zIndex: 10 }}>
                                <Spinner animation="border" variant="primary" />
                                <h5 className="mt-3 fw-bold text-primary">Verifying Connection...</h5>
                            </div>
                        )}
                    </div>
                )}

                {/* Error Banner */}
                {error && (
                    <div className="alert alert-danger mx-auto mt-4" style={{ maxWidth: '400px' }}>
                        <i className="fa-solid fa-circle-xmark me-2"></i>
                        {error}
                    </div>
                )}

            </Modal.Body>
            <Modal.Footer className="border-0 justify-content-center pt-0 pb-4">
                {successMessage ? (
                    <Button variant="success" size="lg" className="px-5 rounded-pill shadow" onClick={onClose}>
                        Done
                    </Button>
                ) : (
                    <Button variant="secondary" size="lg" className="px-5 rounded-pill shadow-sm" onClick={onClose}>
                        Cancel
                    </Button>
                )}
            </Modal.Footer>
        </Modal>
    );
}
