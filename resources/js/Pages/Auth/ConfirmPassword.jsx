import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';

export default function ConfirmPassword() {
    const { data, setData, post, processing, errors, reset } = useForm({
        password: '',
    });

    const [showPassword, setShowPassword] = useState(false);

    const submit = (e) => {
        e.preventDefault();
        post(route('password.confirm'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <div className="premium-auth-container min-vh-100 d-flex align-items-center justify-content-center p-4">
            <Head title="Confirm Password | Dev up academy" />

            {/* Abstract Background Shapes */}
            <div className="bg-shape shape-1"></div>
            <div className="bg-shape shape-2"></div>
            <div className="bg-shape shape-3"></div>

            <div className="auth-card-glass shadow-2xl position-relative z-1" style={{ maxWidth: '440px', width: '100%' }}>

                <div className="text-center mb-4 pb-2">
                    <div className="logo-pulse-wrapper mb-3 mx-auto shadow-sm rounded-circle d-flex align-items-center justify-content-center bg-white" style={{ width: '80px', height: '80px', padding: '10px' }}>
                        <img src="/img/dev_up_logo.png" alt="Academy Logo" className="img-fluid" style={{ objectFit: 'contain', width: '100%', height: '100%' }} />
                    </div>
                    <h2 className="fw-900 mb-1 text-dark" style={{ letterSpacing: '-0.5px' }}>Confirm Password</h2>
                    <p className="text-secondary small">This is a secure area of the application. Please confirm your password before continuing.</p>
                </div>

                <form onSubmit={submit} className="auth-form">
                    <div className="form-floating-custom mb-4">
                        <label className="text-muted small fw-bold mb-2">Password</label>
                        <div className="input-group-premium">
                            <span className="premium-icon"><i className="fas fa-lock"></i></span>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                className="form-control premium-input"
                                placeholder="••••••••"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                required
                            />
                            <button
                                type="button"
                                className="premium-icon-btn"
                                onClick={() => setShowPassword(!showPassword)}
                                tabIndex="-1"
                            >
                                <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                            </button>
                        </div>
                        {errors.password && <div className="text-danger mt-2 small">{errors.password}</div>}
                    </div>

                    <button 
                        type="submit" 
                        className="btn btn-primary w-100 py-3 rounded-3 shadow-sm fw-bold premium-btn d-flex align-items-center justify-content-center" 
                        disabled={processing}
                    >
                        {processing ? (
                            <span><i className="fas fa-circle-notch fa-spin me-2"></i>Confirming...</span>
                        ) : (
                            <span>Confirm Password <i className="fas fa-arrow-right ms-2"></i></span>
                        )}
                    </button>
                </form>
            </div>
            
            <style jsx="true">{`
                .premium-auth-container {
                    background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
                    position: relative;
                    overflow: hidden;
                }
                .bg-shape {
                    position: absolute;
                    filter: blur(80px);
                    z-index: 0;
                    opacity: 0.6;
                }
                .shape-1 { top: -10%; left: -10%; width: 400px; height: 400px; background: #3b82f6; border-radius: 50%; }
                .shape-2 { bottom: -10%; right: -10%; width: 500px; height: 500px; background: #10b981; border-radius: 50%; }
                .shape-3 { top: 40%; right: 20%; width: 300px; height: 300px; background: #8b5cf6; border-radius: 50%; }
                .auth-card-glass {
                    background: rgba(255, 255, 255, 0.85);
                    backdrop-filter: blur(16px);
                    -webkit-backdrop-filter: blur(16px);
                    border: 1px solid rgba(255, 255, 255, 0.4);
                    border-radius: 24px;
                    padding: 2.5rem;
                }
                .logo-pulse-wrapper {
                    animation: pulse-soft 3s infinite;
                }
                @keyframes pulse-soft {
                    0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.1); }
                    70% { box-shadow: 0 0 0 15px rgba(59, 130, 246, 0); }
                    100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
                }
                .form-floating-custom { position: relative; }
                .input-group-premium {
                    display: flex;
                    align-items: center;
                    background: #f8fafc;
                    border: 2px solid #e2e8f0;
                    border-radius: 12px;
                    transition: all 0.3s ease;
                    overflow: hidden;
                }
                .input-group-premium:focus-within {
                    border-color: #3b82f6;
                    box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1);
                    background: #ffffff;
                }
                .premium-icon {
                    padding: 0 1rem;
                    color: #94a3b8;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .input-group-premium:focus-within .premium-icon { color: #3b82f6; }
                .premium-input {
                    border: none;
                    background: transparent;
                    padding: 1rem 0;
                    font-size: 1rem;
                    color: #1e293b;
                    box-shadow: none !important;
                    flex-grow: 1;
                }
                .premium-input::placeholder { color: #cbd5e1; }
                .premium-icon-btn {
                    background: transparent;
                    border: none;
                    color: #94a3b8;
                    padding: 0 1rem;
                    cursor: pointer;
                    transition: color 0.2s;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .premium-icon-btn:hover { color: #475569; }
                .premium-btn {
                    background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
                    border: none;
                    font-size: 1.1rem;
                    transition: all 0.3s ease;
                }
                .premium-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 10px 25px -5px rgba(59, 130, 246, 0.4) !important;
                }
            `}</style>
        </div>
    );
}
