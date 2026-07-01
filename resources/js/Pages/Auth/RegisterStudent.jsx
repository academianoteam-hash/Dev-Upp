import React, { useState } from 'react';
import { Head, useForm, Link } from '@inertiajs/react';

export default function RegisterStudent({ courses, bookingData }) {
    const { data, setData, post, processing, errors } = useForm({
        full_name: bookingData?.name || '',
        email: bookingData?.email || '',
        phone: bookingData?.phone || '',
        date_of_birth: '',
        gender: '',
        education_level: '',
        parent_phone: '',
        interests: '',
        how_know_us: '',
        course_id: '',
        password: '',
        password_confirmation: '',
        terms: false,
        booking_id: bookingData?.booking_id || '',
    });

    const [currentStep, setCurrentStep] = useState(1);

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('register.submit'));
    };

    const nextStep = () => setCurrentStep(prev => prev + 1);
    const prevStep = () => setCurrentStep(prev => prev - 1);

    return (
        <div className="premium-auth-container min-vh-100 d-flex align-items-center justify-content-center p-4">
            <Head title="Student Registration | ICT Academy" />

            {/* Abstract Background Shapes */}
            <div className="bg-shape shape-1"></div>
            <div className="bg-shape shape-2"></div>
            <div className="bg-shape shape-3"></div>

            <div className="auth-card-glass shadow-2xl position-relative z-1 my-4" style={{ maxWidth: '800px', width: '100%' }}>

                <div className="text-center mb-5">
                    <div className="logo-pulse-wrapper mb-3 mx-auto shadow-sm rounded-circle d-flex align-items-center justify-content-center bg-white" style={{ width: '70px', height: '70px', padding: '10px' }}>
                        <img src="/img/ictlogo1.png" alt="Academy Logo" className="img-fluid" style={{ objectFit: 'contain', width: '100%', height: '100%' }} />
                    </div>
                    <h2 className="fw-900 mb-1 text-dark text-gradient-primary">Join ICT Academy</h2>
                    <p className="text-secondary small">Start your learning journey with world-class mentors</p>
                </div>

                {/* Progress Stepper */}
                <div className="d-flex justify-content-between mb-5 position-relative px-3">
                    <div className="position-absolute top-50 start-0 end-0 translate-middle-y border-top border-2 border-primary-subtle" style={{ zIndex: 0 }}></div>
                    {[1, 2, 3].map(step => (
                        <div key={step} className="text-center position-relative" style={{ zIndex: 1, flex: 1 }}>
                            <div className={`mx-auto rounded-circle d-flex align-items-center justify-content-center fw-bold mb-2 shadow-sm transition-all ${currentStep >= step ? 'bg-gradient-primary text-white scale-110' : 'bg-white text-muted border border-2'}`} style={{ width: '45px', height: '45px', transition: 'all 0.3s' }}>
                                {currentStep > step ? <i className="fas fa-check"></i> : step}
                            </div>
                            <div className={`small fw-bold transition-all ${currentStep >= step ? 'text-primary' : 'text-muted'}`}>
                                {step === 1 ? 'Personal' : step === 2 ? 'Academic' : 'Account'}
                            </div>
                        </div>
                    ))}
                </div>

                {bookingData && (
                    <div className="alert alert-info-glass border-0 rounded-4 mb-4 d-flex align-items-center shadow-sm">
                        <div className="icon-box rounded-circle bg-info bg-opacity-10 text-info p-2 me-3">
                            <i className="fas fa-info-circle fs-5"></i>
                        </div>
                        <div><strong className="text-info-emphasis">Great!</strong> We've pre-filled the form with your booking information.</div>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="auth-form px-1 px-md-3">
                    {currentStep === 1 && (
                        <div className="step-content animate-in">
                            <div className="row g-4">
                                <div className="col-md-6">
                                    <div className="form-floating-custom">
                                        <label className="text-muted small fw-bold mb-2">Full Name</label>
                                        <div className={`input-group-premium ${errors.full_name ? 'is-invalid-group' : ''}`}>
                                            <span className="premium-icon"><i className="fas fa-user-circle"></i></span>
                                            <input type="text" className="form-control premium-input" placeholder="e.g. John Doe" value={data.full_name} onChange={e => setData('full_name', e.target.value)} required />
                                        </div>
                                        {errors.full_name && <div className="text-danger small mt-1 fw-medium">{errors.full_name}</div>}
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="form-floating-custom">
                                        <label className="text-muted small fw-bold mb-2">Email Address</label>
                                        <div className={`input-group-premium ${errors.email ? 'is-invalid-group' : ''}`}>
                                            <span className="premium-icon"><i className="fas fa-envelope"></i></span>
                                            <input type="email" className="form-control premium-input" placeholder="name@example.com" value={data.email} onChange={e => setData('email', e.target.value)} required />
                                        </div>
                                        {errors.email && <div className="text-danger small mt-1 fw-medium">{errors.email}</div>}
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="form-floating-custom">
                                        <label className="text-muted small fw-bold mb-2">Phone Number</label>
                                        <div className={`input-group-premium ${errors.phone ? 'is-invalid-group' : ''}`}>
                                            <span className="premium-icon fw-bold text-dark">+20</span>
                                            <input type="tel" className="form-control premium-input border-start ps-3" placeholder="100 000 0000" value={data.phone} onChange={e => setData('phone', e.target.value)} required />
                                        </div>
                                        {errors.phone && <div className="text-danger small mt-1 fw-medium">{errors.phone}</div>}
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="form-floating-custom">
                                        <label className="text-muted small fw-bold mb-2">Date of Birth</label>
                                        <div className={`input-group-premium ${errors.date_of_birth ? 'is-invalid-group' : ''}`}>
                                            <span className="premium-icon"><i className="fas fa-calendar-alt"></i></span>
                                            <input type="date" className="form-control premium-input" value={data.date_of_birth} onChange={e => setData('date_of_birth', e.target.value)} required />
                                        </div>
                                        {errors.date_of_birth && <div className="text-danger small mt-1 fw-medium">{errors.date_of_birth}</div>}
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="form-floating-custom">
                                        <label className="text-muted small fw-bold mb-2">Gender</label>
                                        <div className={`input-group-premium ${errors.gender ? 'is-invalid-group' : ''}`}>
                                            <span className="premium-icon"><i className="fas fa-venus-mars"></i></span>
                                            <select className="form-select premium-input border-0 shadow-none bg-transparent" value={data.gender} onChange={e => setData('gender', e.target.value)} required>
                                                <option value="" disabled>Select Gender</option>
                                                <option value="male">Male</option>
                                                <option value="female">Female</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="form-floating-custom">
                                        <label className="text-muted small fw-bold mb-2">Parent Phone (Optional)</label>
                                        <div className="input-group-premium">
                                            <span className="premium-icon"><i className="fas fa-phone-alt"></i></span>
                                            <input type="tel" className="form-control premium-input" placeholder="Parent's number" value={data.parent_phone} onChange={e => setData('parent_phone', e.target.value)} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-5 text-end">
                                <button type="button" className="btn premium-btn-primary px-5 py-3 shadow-lg d-inline-flex align-items-center gap-2" onClick={nextStep}>
                                    Continue <i className="fas fa-arrow-right"></i>
                                </button>
                            </div>
                        </div>
                    )}

                    {currentStep === 2 && (
                        <div className="step-content animate-in">
                            <div className="row g-4">
                                <div className="col-md-6">
                                    <div className="form-floating-custom">
                                        <label className="text-muted small fw-bold mb-2">Education Level</label>
                                        <div className="input-group-premium">
                                            <span className="premium-icon"><i className="fas fa-graduation-cap"></i></span>
                                            <select className="form-select premium-input border-0 shadow-none bg-transparent" value={data.education_level} onChange={e => setData('education_level', e.target.value)}>
                                                <option value="" disabled>Select Level</option>
                                                <option value="primary">Primary</option>
                                                <option value="preparatory">Preparatory</option>
                                                <option value="secondary">Secondary</option>
                                                <option value="university">University</option>
                                                <option value="graduate">Graduate</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="form-floating-custom">
                                        <label className="text-muted small fw-bold mb-2">Course of Interest</label>
                                        <div className={`input-group-premium ${errors.course_id ? 'is-invalid-group' : ''}`}>
                                            <span className="premium-icon"><i className="fas fa-book-open"></i></span>
                                            <select className="form-select premium-input border-0 shadow-none bg-transparent" value={data.course_id} onChange={e => setData('course_id', e.target.value)} required>
                                                <option value="" disabled>Choose a Course</option>
                                                {courses.map(course => (
                                                    <option key={course.course_id} value={course.course_id}>{course.course_name}</option>
                                                ))}
                                            </select>
                                        </div>
                                        {errors.course_id && <div className="text-danger small mt-1 fw-medium">{errors.course_id}</div>}
                                    </div>
                                </div>
                                <div className="col-12">
                                    <div className="form-floating-custom">
                                        <label className="text-muted small fw-bold mb-2">Interests</label>
                                        <div className="input-group-premium align-items-start pt-2">
                                            <span className="premium-icon pt-1"><i className="fas fa-star"></i></span>
                                            <textarea className="form-control premium-input" rows="2" value={data.interests} onChange={e => setData('interests', e.target.value)} placeholder="e.g. Web Development, AI, Design..."></textarea>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-12">
                                    <div className="form-floating-custom">
                                        <label className="text-muted small fw-bold mb-2">How did you hear about us?</label>
                                        <div className="input-group-premium">
                                            <span className="premium-icon"><i className="fas fa-bullhorn"></i></span>
                                            <input type="text" className="form-control premium-input" value={data.how_know_us} onChange={e => setData('how_know_us', e.target.value)} placeholder="Friend, Social Media, Google..." />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-5 d-flex justify-content-between">
                                <button type="button" className="btn premium-btn-secondary px-5 py-3 d-inline-flex align-items-center gap-2" onClick={prevStep}>
                                    <i className="fas fa-arrow-left"></i> Back
                                </button>
                                <button type="button" className="btn premium-btn-primary px-5 py-3 shadow-lg d-inline-flex align-items-center gap-2" onClick={nextStep}>
                                    Almost Done <i className="fas fa-arrow-right"></i>
                                </button>
                            </div>
                        </div>
                    )}

                    {currentStep === 3 && (
                        <div className="step-content animate-in">
                            <div className="row g-4">
                                <div className="col-md-6">
                                    <div className="form-floating-custom">
                                        <label className="text-muted small fw-bold mb-2">Set Password</label>
                                        <div className={`input-group-premium ${errors.password ? 'is-invalid-group' : ''}`}>
                                            <span className="premium-icon"><i className="fas fa-key"></i></span>
                                            <input type="password" className="form-control premium-input" placeholder="••••••••" value={data.password} onChange={e => setData('password', e.target.value)} required />
                                        </div>
                                        {errors.password && <div className="text-danger small mt-1 fw-medium">{errors.password}</div>}
                                        <small className="text-secondary mt-2 d-block opacity-75"><i className="fas fa-shield-alt me-1 text-success"></i> Min 8 characters, at least one uppercase letter.</small>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="form-floating-custom">
                                        <label className="text-muted small fw-bold mb-2">Confirm Password</label>
                                        <div className="input-group-premium">
                                            <span className="premium-icon"><i className="fas fa-lock"></i></span>
                                            <input type="password" className="form-control premium-input" placeholder="••••••••" value={data.password_confirmation} onChange={e => setData('password_confirmation', e.target.value)} required />
                                        </div>
                                    </div>
                                </div>
                                <div className="col-12 mt-4">
                                    <div className="p-3 bg-white rounded-4 border border-light shadow-sm terms-box transition-all">
                                        <div className="form-check custom-checkbox d-flex align-items-center gap-2">
                                            <input className={`form-check-input mt-0 ${errors.terms ? 'is-invalid' : ''}`} type="checkbox" checked={data.terms} onChange={e => setData('terms', e.target.checked)} id="termsCheck" required />
                                            <label className="form-check-label small fw-medium text-dark" htmlFor="termsCheck">
                                                I agree to the <Link href="#" className="premium-link fw-bold">Terms of Service</Link> and <Link href="#" className="premium-link fw-bold">Privacy Policy</Link>.
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-5 d-flex justify-content-between flex-column flex-sm-row gap-3">
                                <button type="button" className="btn premium-btn-secondary px-5 py-3 d-inline-flex align-items-center justify-content-center gap-2" onClick={prevStep}>
                                    <i className="fas fa-arrow-left"></i> Back
                                </button>
                                <button type="submit" className="btn premium-btn-success px-5 py-3 shadow-lg d-inline-flex align-items-center justify-content-center gap-2" disabled={processing}>
                                    {processing ? (
                                        <><span className="spinner-border spinner-border-sm"></span> Creating Account...</>
                                    ) : (
                                        <>Complete Registration <i className="fas fa-rocket"></i></>
                                    )}
                                </button>
                            </div>
                        </div>
                    )}
                </form>

                <div className="mt-5 text-center">
                    <p className="text-secondary small fw-medium mb-0">
                        Already have an account? <Link href="/loginpage" className="fw-bold premium-link text-decoration-none">Sign in here</Link>
                    </p>
                </div>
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

                .shape-1 { width: 500px; height: 500px; background: rgba(59, 130, 246, 0.3); top: -100px; left: -100px; transform-origin: center; }
                .shape-2 { width: 400px; height: 400px; background: rgba(139, 92, 246, 0.3); bottom: -50px; right: -100px; animation-delay: -5s; }
                .shape-3 { width: 300px; height: 300px; background: rgba(16, 185, 129, 0.2); bottom: 20%; left: 20%; animation-delay: -10s; }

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
                    padding: 3rem;
                    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(0,0,0,0.02);
                    animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }

                @keyframes slideUpFade {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                .logo-pulse-wrapper { animation: subtlePulse 3s infinite; }
                @keyframes subtlePulse {
                    0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.2); }
                    70% { box-shadow: 0 0 0 15px rgba(59, 130, 246, 0); }
                    100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
                }

                .fw-900 { font-weight: 800; }
                .text-gradient-primary {
                    background: linear-gradient(135deg, #1e40af, #3b82f6);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
                .bg-gradient-primary { background: linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%); }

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
                .is-invalid-group { border-color: #ef4444; background: #fef2f2; }
                
                .premium-icon { padding: 0 1rem; color: #94a3b8; display: flex; align-items: center; justify-content: center; width: 45px; }
                .input-group-premium:focus-within .premium-icon { color: #3b82f6; }

                .premium-input {
                    border: none;
                    background: transparent;
                    padding: 0.85rem 1rem 0.85rem 0;
                    box-shadow: none !important;
                    font-weight: 500;
                    color: #0f172a;
                    width: 100%;
                }
                .premium-input::placeholder { color: #94a3b8; font-weight: 400; }
                .premium-input:focus { background: transparent; }

                /* Buttons */
                .premium-btn-primary, .premium-btn-success {
                    border: none;
                    color: white;
                    border-radius: 12px;
                    font-weight: 700;
                    letter-spacing: 0.5px;
                    transition: all 0.3s ease;
                    position: relative;
                    overflow: hidden;
                }
                .premium-btn-primary { background: linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%); }
                .premium-btn-success { background: linear-gradient(135deg, #047857 0%, #10b981 100%); }

                .premium-btn-primary::after, .premium-btn-success::after {
                    content: ''; position: absolute; top: 0; left: 0; right: 0; bottom: 0;
                    background: linear-gradient(135deg, rgba(255,255,255,0.2) 0%, transparent 100%);
                    opacity: 0; transition: opacity 0.3s;
                }
                .premium-btn-primary:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 10px 20px -5px rgba(59, 130, 246, 0.4) !important; color: white; }
                .premium-btn-success:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 10px 20px -5px rgba(16, 185, 129, 0.4) !important; color: white; }
                .premium-btn-primary:hover::after, .premium-btn-success:hover::after { opacity: 1; }

                .premium-btn-secondary {
                    background: #f1f5f9;
                    color: #475569;
                    border: 1px solid #e2e8f0;
                    border-radius: 12px;
                    font-weight: 700;
                    transition: all 0.2s;
                }
                .premium-btn-secondary:hover {
                    background: #e2e8f0;
                    color: #0f172a;
                    transform: translateY(-1px);
                    border-color: #cbd5e1;
                }

                /* Links & Checkbox */
                .premium-link { color: #3b82f6; transition: color 0.2s; }
                .premium-link:hover { color: #1d4ed8; text-decoration: underline !important; }
                
                .custom-checkbox .form-check-input { width: 1.25rem; height: 1.25rem; border-color: #cbd5e1; border-radius: 6px; cursor: pointer; }
                .custom-checkbox .form-check-input:checked { background-color: #3b82f6; border-color: #3b82f6; }
                .custom-checkbox .form-check-input:focus { box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2); }
                
                .terms-box:hover { border-color: #cbd5e1 !important; background-color: #f8fafc !important; }

                .alert-info-glass { background: rgba(56, 189, 248, 0.1); border-left: 4px solid #38bdf8 !important; }

                .animate-in { animation: slideUp 0.4s ease-out forwards; }
                @keyframes slideUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                
                .scale-110 { transform: scale(1.1); }

                @media (max-width: 768px) {
                    .auth-card-glass { padding: 2rem 1.5rem; border-radius: 20px; }
                }

                /* Dark Mode Adjustments */
                [data-bs-theme="dark"] .premium-auth-container { background-color: #0f172a; }
                [data-bs-theme="dark"] .auth-card-glass { background: rgba(30, 41, 59, 0.7); border-color: rgba(255,255,255,0.08); }
                [data-bs-theme="dark"] .text-dark { color: #f8fafc !important; }
                [data-bs-theme="dark"] .logo-pulse-wrapper { background: #1e293b !important; }
                [data-bs-theme="dark"] .input-group-premium { background: #1e293b; color: #f8fafc; }
                [data-bs-theme="dark"] .premium-input { color: #f8fafc; }
                [data-bs-theme="dark"] .premium-input option { background: #1e293b; }
                [data-bs-theme="dark"] .premium-btn-secondary { background: #1e293b; color: #cbd5e1; border-color: #334155; }
                [data-bs-theme="dark"] .premium-btn-secondary:hover { background: #334155; color: #f8fafc; }
                [data-bs-theme="dark"] .bg-white.text-muted.border { background: #1e293b !important; border-color: #334155 !important; }
                [data-bs-theme="dark"] .terms-box { background: #1e293b !important; border-color: #334155 !important; }
                [data-bs-theme="dark"] .terms-box:hover { background: #334155 !important; }
            ` }} />
        </div>
    );
}
