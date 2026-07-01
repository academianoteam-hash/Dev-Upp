import React, { useState } from 'react';
import axios from 'axios';
import { router } from '@inertiajs/react';

export default function StudentWiFiCheckIn({ show, onClose, session, onAttendanceRecorded }) {
    const [status, setStatus] = useState('idle'); // idle, scanning, success, error
    const [errorMessage, setErrorMessage] = useState('');

    if (!show || !session) return null;

    const sessionParam = session.uuid ?? session.session_id;

    const handleCheckIn = async () => {
        setStatus('scanning');
        setErrorMessage('');

        try {
            const { data } = await axios.post(route('api.student.attendance.checkin', sessionParam));

            setStatus('success');
            setTimeout(() => {
                if (onAttendanceRecorded) onAttendanceRecorded();
                else {
                    onClose();
                    router.reload({ only: ['attendance'] });
                }
            }, 2000);

        } catch (err) {
            console.error(err);
            setStatus('error');
            setErrorMessage(err.response?.data?.error || 'حدث خطأ أثناء الاتصال بالسيرفر. تأكد من اتصالك بالإنترنت.');
        }
    };

    return (
        <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(5px)' }} tabIndex="-1">
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content border-0 shadow-lg" style={{ borderRadius: '1.25rem', overflow: 'hidden' }}>
                    <div className="modal-header border-bottom-0 pb-0 pt-4 px-4">
                        <h5 className="modal-title fw-bold text-dark d-flex align-items-center">
                            <i className="fas fa-wifi text-primary me-2"></i> تسجيل الحضور المحلي
                        </h5>
                        <button type="button" className="btn-close shadow-none" onClick={onClose} disabled={status === 'scanning'}></button>
                    </div>

                    <div className="modal-body p-4 text-center">
                        <p className="text-muted small mb-4">
                            يجب أن تكون متصلاً بنفس شبكة الواي فاي (WiFi) التي يعتمدها الأستاذ في مركز الكورسات الآن لتتمكن من تسجيل حضورك.
                        </p>

                        <div className="mb-4">
                            {status === 'idle' && (
                                <div className="d-inline-flex justify-content-center align-items-center rounded-circle bg-light text-primary" style={{ width: '100px', height: '100px' }}>
                                    <i className="fas fa-map-marker-alt fa-3x"></i>
                                </div>
                            )}

                            {status === 'scanning' && (
                                <div className="d-inline-flex justify-content-center align-items-center rounded-circle bg-primary bg-opacity-10 text-primary position-relative" style={{ width: '120px', height: '120px' }}>
                                    <i className="fas fa-wifi fa-3x fa-beat"></i>
                                    <span className="position-absolute top-0 start-100 translate-middle p-2 bg-success border border-light rounded-circle shadow-sm"></span>
                                </div>
                            )}

                            {status === 'success' && (
                                <div className="d-inline-flex justify-content-center align-items-center rounded-circle bg-success bg-opacity-10 text-success" style={{ width: '100px', height: '100px' }}>
                                    <i className="fas fa-check-circle fa-4x animate__animated animate__bounceIn"></i>
                                </div>
                            )}

                            {status === 'error' && (
                                <div className="d-inline-flex justify-content-center align-items-center rounded-circle bg-danger bg-opacity-10 text-danger" style={{ width: '100px', height: '100px' }}>
                                    <i className="fas fa-times-circle fa-4x animate__animated animate__shakeX"></i>
                                </div>
                            )}
                        </div>

                        {status === 'scanning' && (
                            <h5 className="fw-bold animate__animated animate__fadeIn">جاري التحقق من الشبكة...</h5>
                        )}

                        {status === 'success' && (
                            <h5 className="fw-bold text-success animate__animated animate__fadeInUp">تم تسجيل حضورك بنجاح!</h5>
                        )}

                        {status === 'error' && (
                            <div className="alert alert-danger border-danger text-start small fw-bold rounded-4 animate__animated animate__fadeIn">
                                <i className="fas fa-exclamation-triangle me-2"></i> {errorMessage}
                            </div>
                        )}

                        <div className="mt-4">
                            {(status === 'idle' || status === 'error') && (
                                <button
                                    onClick={handleCheckIn}
                                    className="btn btn-primary btn-lg w-100 rounded-pill fw-bold shadow-sm"
                                >
                                    {status === 'error' ? 'إعادة المحاولة' : 'تحقق وسجل حضوري الآن'}
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
