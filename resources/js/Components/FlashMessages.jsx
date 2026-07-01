import React, { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';

export default function FlashMessages() {
    const { flash } = usePage().props;
    const [visible, setVisible] = useState(false);
    const [message, setMessage] = useState(null);
    const [type, setType] = useState('success');

    useEffect(() => {
        if (flash?.success) {
            setMessage(flash.success);
            setType('success');
            setVisible(true);
        } else if (flash?.error) {
            setMessage(flash.error);
            setType('danger');
            setVisible(true);
        } else if (flash?.warning) {
            setMessage(flash.warning);
            setType('warning');
            setVisible(true);
        } else if (flash?.info) {
            setMessage(flash.info);
            setType('info');
            setVisible(true);
        }
    }, [flash]);

    useEffect(() => {
        if (visible) {
            const timer = setTimeout(() => {
                setVisible(false);
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [visible]);

    if (!visible || !message) return null;

    const getIcon = () => {
        switch (type) {
            case 'success': return 'check-circle';
            case 'danger': return 'exclamation-triangle';
            case 'warning': return 'exclamation-circle';
            default: return 'info-circle';
        }
    };

    const getGlowColor = () => {
        switch (type) {
            case 'success': return 'rgba(16, 185, 129, 0.2)';
            case 'danger': return 'rgba(239, 68, 68, 0.2)';
            case 'warning': return 'rgba(245, 158, 11, 0.2)';
            default: return 'rgba(59, 130, 246, 0.2)';
        }
    };

    return (
        <div
            className={`premium-flash-toast toast-type-${type} animate__animated animate__fadeInDown`}
            role="alert"
            style={{
                position: 'fixed',
                top: '25px',
                right: '25px',
                zIndex: 9999,
                boxShadow: `0 20px 40px ${getGlowColor()}`
            }}
        >
            <div className="flash-content">
                <div className={`flash-icon-box bg-${type}`}>
                    <i className={`fas fa-${getIcon()}`}></i>
                </div>
                <div className="flash-body px-3">
                    <h6 className="flash-title fw-bold mb-0">System Notification</h6>
                    <p className="flash-message mb-0 smaller fw-bold opacity-75">{message}</p>
                </div>
                <button type="button" className="btn-close-flash" onClick={() => setVisible(false)}>
                    <i className="fas fa-times"></i>
                </button>
            </div>

            <style>{`
                .premium-flash-toast {
                    background: rgba(255, 255, 255, 0.9);
                    backdrop-filter: blur(12px);
                    border: 1px solid rgba(255,255,255,0.4);
                    border-radius: 20px;
                    padding: 12px;
                    min-width: 320px;
                    max-width: 450px;
                    display: flex;
                    align-items: center;
                    animation: slideInRight 0.5s ease forwards;
                    box-shadow: 0 15px 35px rgba(0,0,0,0.1);
                }

                .flash-content {
                    display: flex;
                    align-items: center;
                    width: 100%;
                }

                .flash-icon-box {
                    width: 45px;
                    height: 45px;
                    min-width: 45px;
                    border-radius: 14px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    font-size: 1.2rem;
                }

                .flash-icon-box.bg-success { background: linear-gradient(135deg, #10b981 0%, #059669 100%); }
                .flash-icon-box.bg-danger { background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%); }
                .flash-icon-box.bg-warning { background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); }
                .flash-icon-box.bg-info { background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); }

                .flash-title { 
                    font-size: 0.85rem; 
                    color: #1e293b;
                    letter-spacing: -0.2px;
                }

                .flash-message {
                    font-size: 0.75rem;
                    color: #64748b;
                }

                .btn-close-flash {
                    background: #f1f5f9;
                    border: none;
                    width: 28px;
                    height: 28px;
                    border-radius: 8px;
                    color: #94a3b8;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.2s ease;
                    margin-left: auto;
                }

                .btn-close-flash:hover {
                    background: #e2e8f0;
                    color: #475569;
                    transform: rotate(90deg);
                }

                @keyframes slideInRight {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `}</style>
        </div>
    );
}
