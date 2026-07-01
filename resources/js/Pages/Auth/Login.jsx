import React, { useState, useEffect } from 'react';
import { Head, useForm, Link } from '@inertiajs/react';

export default function Login({ errors: serverErrors, status }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        login: '',
        pass: '',
        remember: false,
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loginTypeInfo, setLoginTypeInfo] = useState({
        text: 'Enter your email, username, or phone number',
        color: '#64748b' // Slate 500
    });

    useEffect(() => {
        const value = data.login;
        if (value.includes('@') && value.includes('.')) {
            setLoginTypeInfo({ text: 'Logging in with email', color: '#10b981' }); // Emerald 500
        } else if (/^[0-9+\-\s\(\)]+$/.test(value)) {
            setLoginTypeInfo({ text: 'Logging in with phone number', color: '#3b82f6' }); // Blue 500
        } else if (value.length > 0) {
            setLoginTypeInfo({ text: 'Logging in with username', color: '#8b5cf6' }); // Violet 500
        } else {
            setLoginTypeInfo({ text: 'Enter your email, username, or phone number', color: '#64748b' });
        }
    }, [data.login]);

    const submit = (e) => {
        e.preventDefault();
        post(route('login.post'), {
            onFinish: () => reset('pass'),
        });
    };

    return (
        <div className="premium-auth-container min-vh-100 d-flex align-items-center justify-content-center p-4">
            <Head title="Login | ICT Academy" />

            {/* Abstract Background Shapes */}
            <div className="bg-shape shape-1"></div>
            <div className="bg-shape shape-2"></div>
            <div className="bg-shape shape-3"></div>

            <div className="auth-card-glass shadow-2xl position-relative z-1" style={{ maxWidth: '440px', width: '100%' }}>

                <div className="text-center mb-4 pb-2">
                    <div className="logo-pulse-wrapper mb-3 mx-auto shadow-sm rounded-circle d-flex align-items-center justify-content-center bg-white" style={{ width: '80px', height: '80px', padding: '10px' }}>
                        <img src="/img/ictlogo1.png" alt="Academy Logo" className="img-fluid" style={{ objectFit: 'contain', width: '100%', height: '100%' }} />
                    </div>
                    <h2 className="fw-900 mb-1 text-dark" style={{ letterSpacing: '-0.5px' }}>Welcome Back</h2>
                    <p className="text-secondary small">Access your personalized learning dashboard</p>
                </div>

                {status && <div className="alert alert-success border-0 rounded-3 shadow-sm py-2 mb-4 small fw-medium"><i className="fas fa-check-circle me-2"></i>{status}</div>}
                {Object.keys(errors).length > 0 && <div className="alert alert-danger border-0 rounded-3 shadow-sm py-2 mb-4 small fw-medium"><i className="fas fa-exclamation-circle me-2"></i>{errors[Object.keys(errors)[0]]}</div>}

                <form onSubmit={submit} className="auth-form">
                    <div className="form-floating-custom mb-4">
                        <label className="text-muted small fw-bold mb-2">Account Identifier</label>
                        <div className="input-group-premium">
                            <span className="premium-icon"><i className="fas fa-user"></i></span>
                            <input
                                type="text"
                                className="form-control premium-input"
                                placeholder="Email, Username, or Phone"
                                value={data.login}
                                onChange={(e) => setData('login', e.target.value)}
                                required
                            />
                        </div>
                        <div className="mt-2 small fw-medium auth-hint-transition" style={{ fontSize: '0.75rem', color: loginTypeInfo.color }}>
                            {loginTypeInfo.text}
                        </div>
                    </div>

                    <div className="form-floating-custom mb-4">
                        <label className="text-muted small fw-bold mb-2">Password</label>
                        <div className="input-group-premium">
                            <span className="premium-icon"><i className="fas fa-lock"></i></span>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                className="form-control premium-input"
                                placeholder="••••••••"
                                value={data.pass}
                                onChange={(e) => setData('pass', e.target.value)}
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
                    </div>

                    <div className="d-flex justify-content-between align-items-center mb-4 pb-2">
                        <div className="form-check custom-checkbox">
                            <input
                                type="checkbox"
                                className="form-check-input"
                                id="remember"
                                checked={data.remember}
                                onChange={(e) => setData('remember', e.target.checked)}
                            />
                            <label className="form-check-label small fw-medium text-secondary" style={{ paddingTop: '2px', cursor: 'pointer' }} htmlFor="remember">Remember me</label>
                        </div>
                        <Link href={route('help')} className="small fw-bold text-decoration-none premium-link">Forgot password?</Link>
                    </div>

                    <button
                        type="submit"
                        className="btn premium-btn-primary w-100 py-3 mb-4 shadow-lg d-flex justify-content-center align-items-center gap-2"
                        disabled={processing}
                    >
                        {processing ? (
                            <><span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Authenticating...</>
                        ) : (
                            <>Sign In <i className="fas fa-arrow-right"></i></>
                        )}
                    </button>

                    <div className="position-relative text-center my-4">
                        <hr className="divider-line" />
                        <span className="divider-text small fw-bold text-muted px-3">OR CONTINUE WITH</span>
                    </div>

                    <div className="d-flex gap-3 mb-4">
                        <a href={route('auth.google')} className="btn premium-btn-social flex-fill d-flex align-items-center justify-content-center gap-2 py-2">
                            <img src="https://fonts.gstatic.com/s/i/productlogos/googleg/v6/24px.svg" alt="Google" style={{ width: '18px' }} />
                            <span className="small fw-bold text-dark">Google</span>
                        </a>
                        <a href={route('auth.github')} className="btn premium-btn-social flex-fill d-flex align-items-center justify-content-center gap-2 py-2">
                            <i className="fab fa-github fs-5 text-dark"></i>
                            <span className="small fw-bold text-dark">GitHub</span>
                        </a>
                    </div>

                    <div className="text-center mt-4">
                        <p className="text-secondary small fw-medium mb-0">
                            New to ICT Academy? <Link href={route('register')} className="fw-bold premium-link text-decoration-none">Create an account</Link>
                        </p>
                    </div>
                </form>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .premium-auth-container {
                    background-color: #f8fafc;
                    position: relative;
                    overflow: hidden;
                    font-family: 'Outfit', 'Inter', sans-serif;
                }

                /* Animated Background Shapes */
                .bg-shape {
                    position: absolute;
                    border-radius: 50%;
                    filter: blur(80px);
                    z-index: 0;
                    opacity: 0.6;
                    animation: float 20s infinite alternate;
                }

                .shape-1 {
                    width: 500px;
                    height: 500px;
                    background: rgba(59, 130, 246, 0.3); /* Blue */
                    top: -100px;
                    left: -100px;
                    transform-origin: center;
                }

                .shape-2 {
                    width: 400px;
                    height: 400px;
                    background: rgba(139, 92, 246, 0.3); /* Violet */
                    bottom: -50px;
                    right: -100px;
                    animation-delay: -5s;
                }

                .shape-3 {
                    width: 300px;
                    height: 300px;
                    background: rgba(16, 185, 129, 0.2); /* Emerald */
                    bottom: 20%;
                    left: 20%;
                    animation-delay: -10s;
                }

                @keyframes float {
                    0% { transform: translate(0, 0) scale(1); }
                    50% { transform: translate(50px, 30px) scale(1.1); }
                    100% { transform: translate(-30px, 50px) scale(0.9); }
                }

                .auth-card-glass {
                    background: rgba(255, 255, 255, 0.85);
                    backdrop-filter: blur(20px);
                    -webkit-backdrop-filter: blur(20px);
                    border: 1px solid rgba(255, 255, 255, 0.5);
                    border-radius: 24px;
                    padding: 3rem 2.5rem;
                    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(0,0,0,0.02);
                    animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }

                @keyframes slideUpFade {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                .logo-pulse-wrapper {
                    animation: subtlePulse 3s infinite;
                }

                @keyframes subtlePulse {
                    0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.2); }
                    70% { box-shadow: 0 0 0 15px rgba(59, 130, 246, 0); }
                    100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
                }

                .fw-900 { font-weight: 800; }

                /* Inputs */
                .input-group-premium {
                    display: flex;
                    align-items: center;
                    background: #f1f5f9;
                    border-radius: 12px;
                    border: 2px solid transparent;
                    transition: all 0.2s ease;
                    overflow: hidden;
                }

                .input-group-premium:focus-within {
                    background: #fff;
                    border-color: #3b82f6;
                    box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1);
                }

                .premium-icon {
                    padding: 0 1rem;
                    color: #94a3b8;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .input-group-premium:focus-within .premium-icon {
                    color: #3b82f6;
                }

                .premium-input {
                    border: none;
                    background: transparent;
                    padding: 0.85rem 1rem 0.85rem 0;
                    box-shadow: none !important;
                    font-weight: 500;
                    color: #0f172a;
                }

                .premium-input::placeholder {
                    color: #94a3b8;
                    font-weight: 400;
                }

                .premium-icon-btn {
                    border: none;
                    background: transparent;
                    padding: 0 1rem;
                    color: #94a3b8;
                    cursor: pointer;
                    transition: color 0.2s;
                }

                .premium-icon-btn:hover { color: #475569; }

                /* Primary Button */
                .premium-btn-primary {
                    background: linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%);
                    border: none;
                    color: white;
                    border-radius: 12px;
                    font-weight: 700;
                    letter-spacing: 0.5px;
                    transition: all 0.3s ease;
                    position: relative;
                    overflow: hidden;
                }

                .premium-btn-primary::after {
                    content: '';
                    position: absolute;
                    top: 0; left: 0; right: 0; bottom: 0;
                    background: linear-gradient(135deg, rgba(255,255,255,0.2) 0%, transparent 100%);
                    opacity: 0;
                    transition: opacity 0.3s;
                }

                .premium-btn-primary:hover:not(:disabled) {
                    transform: translateY(-2px);
                    box-shadow: 0 10px 20px -5px rgba(59, 130, 246, 0.4) !important;
                }

                .premium-btn-primary:hover::after { opacity: 1; }

                /* Social Buttons */
                .premium-btn-social {
                    background: #fff;
                    border: 1px solid #e2e8f0;
                    border-radius: 10px;
                    transition: all 0.2s;
                }

                .premium-btn-social:hover {
                    background: #f8fafc;
                    border-color: #cbd5e1;
                    transform: translateY(-1px);
                    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
                }

                /* Links */
                .premium-link {
                    color: #3b82f6;
                    transition: color 0.2s;
                }
                .premium-link:hover { color: #1d4ed8; text-decoration: underline !important; }

                /* Divider */
                .divider-line {
                    border-color: #cbd5e1;
                    opacity: 1;
                }
                .divider-text {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    background: rgba(255,255,255,0.85); /* Matches card backdrop */
                    letter-spacing: 1px;
                    font-size: 0.7rem;
                }

                /* Custom Checkbox */
                .custom-checkbox .form-check-input {
                    width: 1.1rem;
                    height: 1.1rem;
                    border-color: #cbd5e1;
                    border-radius: 4px;
                    cursor: pointer;
                }
                .custom-checkbox .form-check-input:checked {
                    background-color: #3b82f6;
                    border-color: #3b82f6;
                }
                .custom-checkbox .form-check-input:focus {
                    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
                }
                
                .auth-hint-transition {
                    transition: color 0.3s ease;
                }

                @media (max-width: 576px) {
                    .auth-card-glass { padding: 2rem 1.5rem; border-radius: 20px; }
                }
                
                /* Dark Mode Adjustments */
                [data-bs-theme="dark"] .premium-auth-container { background-color: #0f172a; }
                [data-bs-theme="dark"] .auth-card-glass { 
                    background: rgba(30, 41, 59, 0.7); 
                    border-color: rgba(255,255,255,0.08); 
                }
                [data-bs-theme="dark"] h2.text-dark { color: #f8fafc !important; }
                [data-bs-theme="dark"] .logo-pulse-wrapper { background: #1e293b !important; }
                [data-bs-theme="dark"] .input-group-premium { background: #1e293b; color: #f8fafc; }
                [data-bs-theme="dark"] .premium-input { color: #f8fafc; }
                [data-bs-theme="dark"] .premium-btn-social { background: #1e293b; border-color: #334155; }
                [data-bs-theme="dark"] .premium-btn-social span { color: #f8fafc !important; }
                [data-bs-theme="dark"] .premium-btn-social i { color: #f8fafc !important; }
                [data-bs-theme="dark"] .premium-btn-social:hover { background: #334155; border-color: #475569; }
                [data-bs-theme="dark"] .divider-text { background: transparent; color: #94a3b8 !important; }
            ` }} />
        </div>
    );
}
