import React, { useState } from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import Swal from 'sweetalert2';

const translations = {
    ar: {
        dir: 'rtl',
        pageTitle: 'تسجيل طالب جديد | Dev up academy',
        title: 'انضم إلى Dev up academy',
        sub: 'ابدأ رحلتك التعليمية مع أفضل المدربين المتخصصين',
        steps: ['البيانات الشخصية', 'المعلومات الأكاديمية', 'إنشاء الحساب'],
        banner: 'تم ملء النموذج مسبقاً ببيانات حجزك — تحقق منها ثم أكمل التسجيل.',
        fields: {
            fullName: 'الاسم الكامل', fullNamePh: 'مثال: أحمد محمد',
            email: 'البريد الإلكتروني',
            phone: 'رقم الهاتف',
            dob: 'تاريخ الميلاد',
            gender: 'الجنس', selectGender: 'اختر الجنس', male: 'ذكر', female: 'أنثى',
            parentPhone: 'هاتف ولي الأمر (اختياري)', parentPhonePh: 'رقم هاتف ولي الأمر',
            eduLevel: 'المستوى الدراسي', selectEdu: 'اختر المستوى',
            primary: 'ابتدائي', prep: 'إعدادي', secondary: 'ثانوي', uni: 'جامعي', grad: 'خريج',
            course: 'الكورس المطلوب', selectCourse: 'اختر الكورس',
            interests: 'اهتماماتك', interestsPh: 'مثال: تطوير الويب، الذكاء الاصطناعي، تصميم الألعاب...',
            howKnow: 'كيف سمعت عنّا؟', howKnowPh: 'صديق، سوشيال ميديا، جوجل...',
            pass: 'كلمة المرور', confirmPass: 'تأكيد كلمة المرور',
            passHint: '8 أحرف على الأقل مع حرف كبير واحد.',
            terms1: 'أوافق على ', termsLink: 'شروط الاستخدام', termsAnd: ' و', privacyLink: 'سياسة الخصوصية'
        },
        btn: {
            next: 'التالي', prev: 'السابق', almost: 'تقريباً انتهينا',
            creating: 'جارٍ إنشاء الحساب...', submit: 'إتمام التسجيل'
        },
        loginText: 'لديك حساب بالفعل؟ ', loginLink: 'سجّل دخولك هنا'
    },
    en: {
        dir: 'ltr',
        pageTitle: 'Register Student | Dev up academy',
        title: 'Join Dev up academy',
        sub: 'Start your learning journey with the best specialized instructors',
        steps: ['Personal Details', 'Academic Info', 'Create Account'],
        banner: 'The form has been pre-filled with your booking data — verify it and complete registration.',
        fields: {
            fullName: 'Full Name', fullNamePh: 'e.g. John Doe',
            email: 'Email Address',
            phone: 'Phone Number',
            dob: 'Date of Birth',
            gender: 'Gender', selectGender: 'Select Gender', male: 'Male', female: 'Female',
            parentPhone: 'Parent Phone (Optional)', parentPhonePh: 'Parent Phone Number',
            eduLevel: 'Education Level', selectEdu: 'Select Level',
            primary: 'Primary', prep: 'Preparatory', secondary: 'Secondary', uni: 'University', grad: 'Graduate',
            course: 'Desired Course', selectCourse: 'Select Course',
            interests: 'Your Interests', interestsPh: 'e.g. Web Dev, AI, Game Design...',
            howKnow: 'How did you hear about us?', howKnowPh: 'Friend, Social Media, Google...',
            pass: 'Password', confirmPass: 'Confirm Password',
            passHint: 'At least 8 characters with one uppercase letter.',
            terms1: 'I agree to the ', termsLink: 'Terms of Use', termsAnd: ' and ', privacyLink: 'Privacy Policy'
        },
        btn: {
            next: 'Next', prev: 'Previous', almost: 'Almost Done',
            creating: 'Creating Account...', submit: 'Complete Registration'
        },
        loginText: 'Already have an account? ', loginLink: 'Log in here'
    }
};

const Field = ({ label, error, children }) => (
    <div className="rg-field">
        <label className="rg-label">{label}</label>
        {children}
        {error && <div className="rg-error"><i className="fas fa-exclamation-circle me-1"></i>{error}</div>}
    </div>
);

const InputGroup = ({ icon, error, children }) => (
    <div className={`rg-input-group ${error ? 'rg-input-error' : ''}`}>
        <span className="rg-input-icon"><i className={`fas ${icon}`}></i></span>
        {children}
    </div>
);

export default function RegisterStudent({ courses, bookingData }) {
    const [lang, setLang] = useState('ar');
    const [theme, setTheme] = useState('dark');
    const t = translations[lang];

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
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('register.submit'), {
            onSuccess: () => {
                // Registration completed; the success page will send EmailJS notification.
            },
            onError: (errors) => {
                const errorMessages = Object.values(errors).join('\n');
                const errorMsg = lang === 'ar' 
                    ? `يرجى مراجعة الخطوات السابقة، هناك بيانات مفقودة أو غير صحيحة:\n\n${errorMessages}` 
                    : `Please review previous steps, some data is missing or invalid:\n\n${errorMessages}`;
                Swal.fire({
                    icon: 'error',
                    title: lang === 'ar' ? 'خطأ في البيانات' : 'Validation Error',
                    text: errorMsg,
                    confirmButtonColor: '#3b82f6',
                });
                
                // If there is an error in step 1 fields, go back to step 1
                if (errors.full_name || errors.email || errors.phone || errors.date_of_birth || errors.gender) {
                    setCurrentStep(1);
                } 
                // Else if error in step 2 fields, go back to step 2
                else if (errors.course_id || errors.education_level || errors.parent_phone) {
                    setCurrentStep(2);
                }
            }
        });
    };

    const nextStep = () => {
        // Validate Step 1
        if (currentStep === 1) {
            if (!data.full_name || !data.email || !data.phone || !data.date_of_birth || !data.gender) {
                Swal.fire({
                    icon: 'warning',
                    text: lang === 'ar' ? 'يرجى تعبئة جميع الحقول المطلوبة (الاسم، البريد، الهاتف، تاريخ الميلاد، الجنس)' : 'Please fill all required fields in this step',
                    confirmButtonColor: '#3b82f6'
                });
                return;
            }
        }
        // Validate Step 2
        if (currentStep === 2) {
            if (!data.course_id) {
                Swal.fire({
                    icon: 'warning',
                    text: lang === 'ar' ? 'يرجى اختيار الكورس المطلوب' : 'Please select a course',
                    confirmButtonColor: '#3b82f6'
                });
                return;
            }
        }
        setCurrentStep(prev => prev + 1);
    };

    const prevStep = () => setCurrentStep(prev => prev - 1);

    const steps = t.steps;

    return (
        <div className={`rg-root rg-${theme}`} dir={t.dir}>
            <Head title={t.pageTitle} />

            {/* ── Floating Controls ── */}
            <div className="w-controls">
                <button className="w-ctrl-btn" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')} title="Switch Language">
                    {lang === 'ar' ? 'EN' : 'ع'}
                </button>
                <button className="w-ctrl-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} title="Toggle Theme">
                    <i className={`fas fa-${theme === 'dark' ? 'sun' : 'moon'}`}></i>
                </button>
                <Link href="/" className="w-ctrl-btn" title="العودة للموقع" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <i className="fas fa-home"></i>
                </Link>
            </div>

            {/* Background */}
            <div className="rg-bg">
                <div className="rg-blob rg-blob-1"></div>
                <div className="rg-blob rg-blob-2"></div>
                <div className="rg-blob rg-blob-3"></div>
                <div className="rg-grid"></div>
            </div>

            <div className="container position-relative my-4" style={{ zIndex: 2, maxWidth: 820 }}>
                <div className="rg-card">
                    {/* Accent bar */}
                    <div className="rg-accent"></div>

                    {/* Header */}
                    <div className="text-center mb-4">
                        <div className="rg-logo-ring mx-auto mb-3">
                            <img src="/img/dev_up_logo.png" alt="Dev up academy" className="rg-logo" />
                        </div>
                        <h1 className="rg-title">{t.title}</h1>
                        <p className="rg-sub">{t.sub}</p>
                    </div>

                    {/* Stepper */}
                    <div className="rg-stepper mb-5">
                        <div className="rg-stepper-line"></div>
                        {steps.map((label, i) => {
                            const step = i + 1;
                            const active = currentStep >= step;
                            const done = currentStep > step;
                            return (
                                <div key={i} className="rg-step">
                                    <div className={`rg-step-bubble ${active ? 'rg-step-active' : ''} ${done ? 'rg-step-done' : ''}`}>
                                        {done ? <i className="fas fa-check"></i> : step}
                                    </div>
                                    <div className={`rg-step-label ${active ? 'rg-step-label-active' : ''}`}>{label}</div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Booking info banner */}
                    {bookingData && (
                        <div className="rg-banner mb-4">
                            <i className="fas fa-magic rg-banner-icon"></i>
                            <span>{t.banner}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="rg-form" noValidate>

                        {/* ── Step 1: Personal ── */}
                        {currentStep === 1 && (
                            <div className="rg-step-content">
                                <div className="row g-4">
                                    <div className="col-md-6">
                                        <Field label={t.fields.fullName} error={errors.full_name}>
                                            <InputGroup icon="fa-user-circle" error={errors.full_name}>
                                                <input type="text" className="rg-input" placeholder={t.fields.fullNamePh}
                                                    value={data.full_name} onChange={e => setData('full_name', e.target.value)} required />
                                            </InputGroup>
                                        </Field>
                                    </div>
                                    <div className="col-md-6">
                                        <Field label={t.fields.email} error={errors.email}>
                                            <InputGroup icon="fa-envelope" error={errors.email}>
                                                <input type="email" className="rg-input" placeholder="name@example.com" dir="ltr"
                                                    value={data.email} onChange={e => setData('email', e.target.value)} required />
                                            </InputGroup>
                                        </Field>
                                    </div>
                                    <div className="col-md-6">
                                        <Field label={t.fields.phone} error={errors.phone}>
                                            <InputGroup icon="fa-phone-alt" error={errors.phone}>
                                                <input type="tel" className="rg-input" placeholder="01X XXXX XXXX" dir="ltr"
                                                    value={data.phone} onChange={e => setData('phone', e.target.value)} required />
                                            </InputGroup>
                                        </Field>
                                    </div>
                                    <div className="col-md-6">
                                        <Field label={t.fields.dob} error={errors.date_of_birth}>
                                            <InputGroup icon="fa-calendar-alt" error={errors.date_of_birth}>
                                                <input type="date" className="rg-input"
                                                    value={data.date_of_birth} onChange={e => setData('date_of_birth', e.target.value)} required />
                                            </InputGroup>
                                        </Field>
                                    </div>
                                    <div className="col-md-6">
                                        <Field label={t.fields.gender} error={errors.gender}>
                                            <InputGroup icon="fa-venus-mars" error={errors.gender}>
                                                <select className="rg-input rg-select"
                                                    value={data.gender} onChange={e => setData('gender', e.target.value)} required>
                                                    <option value="" disabled>{t.fields.selectGender}</option>
                                                    <option value="male">{t.fields.male}</option>
                                                    <option value="female">{t.fields.female}</option>
                                                </select>
                                            </InputGroup>
                                        </Field>
                                    </div>
                                    <div className="col-md-6">
                                        <Field label={t.fields.parentPhone}>
                                            <InputGroup icon="fa-phone">
                                                <input type="tel" className="rg-input" placeholder={t.fields.parentPhonePh} dir="ltr"
                                                    value={data.parent_phone} onChange={e => setData('parent_phone', e.target.value)} />
                                            </InputGroup>
                                        </Field>
                                    </div>
                                </div>
                                <div className={`mt-5 d-flex ${lang === 'ar' ? 'justify-content-end' : 'justify-content-end'}`}>
                                    <button type="button" className="rg-btn rg-btn-primary" onClick={nextStep}>
                                        {t.btn.next} <i className={`fas fa-arrow-${lang === 'ar' ? 'left' : 'right'} ms-2`}></i>
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* ── Step 2: Academic ── */}
                        {currentStep === 2 && (
                            <div className="rg-step-content">
                                <div className="row g-4">
                                    <div className="col-md-6">
                                        <Field label={t.fields.eduLevel}>
                                            <InputGroup icon="fa-graduation-cap">
                                                <select className="rg-input rg-select"
                                                    value={data.education_level} onChange={e => setData('education_level', e.target.value)}>
                                                    <option value="" disabled>{t.fields.selectEdu}</option>
                                                    <option value="primary">{t.fields.primary}</option>
                                                    <option value="preparatory">{t.fields.prep}</option>
                                                    <option value="secondary">{t.fields.secondary}</option>
                                                    <option value="university">{t.fields.uni}</option>
                                                    <option value="graduate">{t.fields.grad}</option>
                                                </select>
                                            </InputGroup>
                                        </Field>
                                    </div>
                                    <div className="col-md-6">
                                        <Field label={t.fields.course} error={errors.course_id}>
                                            <InputGroup icon="fa-book-open" error={errors.course_id}>
                                                <select className="rg-input rg-select"
                                                    value={data.course_id} onChange={e => setData('course_id', e.target.value)} required>
                                                    <option value="" disabled>{t.fields.selectCourse}</option>
                                                    {courses.map(course => (
                                                        <option key={course.course_id} value={course.course_id}>
                                                            {lang === 'ar' ? course.course_name : (course.course_name_en || course.course_name)}
                                                        </option>
                                                    ))}
                                                </select>
                                            </InputGroup>
                                        </Field>
                                    </div>
                                    <div className="col-12">
                                        <Field label={t.fields.interests}>
                                            <div className="rg-input-group">
                                                <span className="rg-input-icon"><i className="fas fa-star"></i></span>
                                                <textarea className="rg-input" rows="2"
                                                    value={data.interests} onChange={e => setData('interests', e.target.value)}
                                                    placeholder={t.fields.interestsPh}></textarea>
                                            </div>
                                        </Field>
                                    </div>
                                    <div className="col-12">
                                        <Field label={t.fields.howKnow}>
                                            <InputGroup icon="fa-bullhorn">
                                                <input type="text" className="rg-input"
                                                    value={data.how_know_us} onChange={e => setData('how_know_us', e.target.value)}
                                                    placeholder={t.fields.howKnowPh} />
                                            </InputGroup>
                                        </Field>
                                    </div>
                                </div>
                                <div className="mt-5 d-flex justify-content-between">
                                    <button type="button" className="rg-btn rg-btn-ghost" onClick={prevStep}>
                                        <i className={`fas fa-arrow-${lang === 'ar' ? 'right' : 'left'} me-2`}></i> {t.btn.prev}
                                    </button>
                                    <button type="button" className="rg-btn rg-btn-primary" onClick={nextStep}>
                                        {t.btn.almost} <i className={`fas fa-arrow-${lang === 'ar' ? 'left' : 'right'} ms-2`}></i>
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* ── Step 3: Account ── */}
                        {currentStep === 3 && (
                            <div className="rg-step-content">
                                <div className="row g-4">
                                    <div className="col-md-6">
                                        <Field label={t.fields.pass} error={errors.password}>
                                            <div className={`rg-input-group ${errors.password ? 'rg-input-error' : ''}`}>
                                                <span className="rg-input-icon"><i className="fas fa-key"></i></span>
                                                <input type={showPassword ? 'text' : 'password'} className="rg-input"
                                                    placeholder="••••••••" dir="ltr"
                                                    value={data.password} onChange={e => setData('password', e.target.value)} required />
                                                <button type="button" className="rg-eye" onClick={() => setShowPassword(!showPassword)}>
                                                    <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                                                </button>
                                            </div>
                                            <div className="rg-hint"><i className="fas fa-shield-alt me-1" style={{ color: '#10b981' }}></i>{t.fields.passHint}</div>
                                        </Field>
                                    </div>
                                    <div className="col-md-6">
                                        <Field label={t.fields.confirmPass} error={errors.password_confirmation}>
                                            <div className="rg-input-group">
                                                <span className="rg-input-icon"><i className="fas fa-lock"></i></span>
                                                <input type={showConfirm ? 'text' : 'password'} className="rg-input"
                                                    placeholder="••••••••" dir="ltr"
                                                    value={data.password_confirmation} onChange={e => setData('password_confirmation', e.target.value)} required />
                                                <button type="button" className="rg-eye" onClick={() => setShowConfirm(!showConfirm)}>
                                                    <i className={`fas ${showConfirm ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                                                </button>
                                            </div>
                                        </Field>
                                    </div>
                                    <div className="col-12">
                                        <div className="rg-terms">
                                            <input type="checkbox" id="termsCheck" className="rg-checkbox"
                                                checked={data.terms} onChange={e => setData('terms', e.target.checked)} required />
                                            <label htmlFor="termsCheck" className="rg-terms-label">
                                                {t.fields.terms1}<Link href={route('terms')} className="rg-link">{t.fields.termsLink}</Link>{t.fields.termsAnd}<Link href={route('privacy-policy')} className="rg-link">{t.fields.privacyLink}</Link>
                                            </label>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-5 d-flex justify-content-between flex-column flex-sm-row gap-3">
                                    <button type="button" className="rg-btn rg-btn-ghost" onClick={prevStep}>
                                        <i className={`fas fa-arrow-${lang === 'ar' ? 'right' : 'left'} me-2`}></i> {t.btn.prev}
                                    </button>
                                    <button type="submit" className="rg-btn rg-btn-success" disabled={processing}>
                                        {processing ? (
                                            <><span className="rg-spinner"></span> {t.btn.creating}</>
                                        ) : (
                                            <>{t.btn.submit} <i className="fas fa-rocket ms-2"></i></>
                                        )}
                                    </button>
                                </div>
                            </div>
                        )}
                    </form>

                    {/* Already have account */}
                    <div className="text-center mt-4 pt-2" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                        <p className="rg-signin-text">
                            {t.loginText}
                            <a href={route('login')} className="rg-link">{t.loginLink}</a>
                        </p>
                    </div>
                </div>
            </div>

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=Outfit:wght@400;500;600;700&display=swap');

                /* ── Floating Controls ── */
                .w-controls {
                    position: fixed;
                    bottom: 24px;
                    right: 24px;
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                    z-index: 999;
                }
                .w-ctrl-btn {
                    width: 48px; height: 48px;
                    border-radius: 50%;
                    border: 1px solid rgba(255,255,255,0.1);
                    background: rgba(15,23,42,0.8);
                    color: #fff;
                    display: flex; align-items: center; justify-content: center;
                    font-size: 1.1rem;
                    cursor: pointer;
                    backdrop-filter: blur(8px);
                    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
                    transition: all 0.3s ease;
                    font-weight: 700; font-family: 'Outfit', sans-serif;
                }
                .w-ctrl-btn:hover {
                    transform: scale(1.1);
                    background: #3b82f6;
                    border-color: #3b82f6;
                    box-shadow: 0 4px 16px rgba(59,130,246,0.4);
                }
                .rg-root[dir="ltr"] .w-controls { right: auto; left: 24px; }

                /* ─── Root ─── */
                .rg-root {
                    min-height: 100vh;
                    padding: 32px 16px 60px;
                    background: linear-gradient(145deg, #060e1e 0%, #0b1628 50%, #0f172a 100%);
                    font-family: 'Cairo', 'Outfit', sans-serif;
                    position: relative;
                    overflow: hidden;
                    transition: background 0.4s ease;
                }

                /* BG */
                .rg-bg { position: absolute; inset: 0; pointer-events: none; }
                .rg-grid {
                    position: absolute; inset: 0;
                    background-image:
                        linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px);
                    background-size: 50px 50px;
                }
                .rg-blob { position: absolute; border-radius: 50%; filter: blur(90px); opacity: 0.6; }
                .rg-blob-1 { width: 480px; height: 480px; background: rgba(59,130,246,0.2);  top: -100px; left: -80px; animation: rg-float 16s ease-in-out infinite; }
                .rg-blob-2 { width: 320px; height: 320px; background: rgba(139,92,246,0.18); bottom: -60px; right: -60px; animation: rg-float 12s ease-in-out infinite reverse; }
                .rg-blob-3 { width: 200px; height: 200px; background: rgba(16,185,129,0.12); top: 50%; left: 40%; animation: rg-float 20s ease-in-out infinite; }
                @keyframes rg-float {
                    0%   { transform: translate(0,0) scale(1); }
                    33%  { transform: translate(25px,-18px) scale(1.03); }
                    66%  { transform: translate(-12px,14px) scale(0.97); }
                    100% { transform: translate(0,0) scale(1); }
                }

                /* ─── Card ─── */
                .rg-card {
                    background: rgba(15,23,42,0.78);
                    backdrop-filter: blur(24px);
                    -webkit-backdrop-filter: blur(24px);
                    border: 1px solid rgba(59,130,246,0.18);
                    border-radius: 28px;
                    padding: 44px 42px;
                    box-shadow: 0 30px 80px rgba(0,0,0,0.45), 0 0 0 1px rgba(59,130,246,0.06);
                    position: relative;
                    overflow: hidden;
                    animation: rg-slide-up 0.55s cubic-bezier(0.16,1,0.3,1) forwards;
                }
                @keyframes rg-slide-up {
                    from { opacity: 0; transform: translateY(28px); }
                    to   { opacity: 1; transform: translateY(0); }
                }

                .rg-accent {
                    position: absolute; top: 0; left: 0; right: 0; height: 3px;
                    background: linear-gradient(90deg, #1d4ed8, #3b82f6, #818cf8, #3b82f6, #1d4ed8);
                    background-size: 200%;
                    animation: rg-shimmer 4s linear infinite;
                }
                @keyframes rg-shimmer { 0% { background-position: 0; } 100% { background-position: 200%; } }

                /* Logo */
                .rg-logo-ring {
                    width: 72px; height: 72px;
                    background: linear-gradient(135deg, #1d4ed8, #3b82f6);
                    border-radius: 50%;
                    padding: 3px;
                    display: flex; align-items: center; justify-content: center;
                    box-shadow: 0 0 0 0 rgba(59,130,246,0.4);
                    animation: rg-pulse 2.5s infinite;
                    overflow: hidden;
                }
                @keyframes rg-pulse {
                    0%   { box-shadow: 0 0 0 0   rgba(59,130,246,0.4); }
                    70%  { box-shadow: 0 0 0 14px rgba(59,130,246,0); }
                    100% { box-shadow: 0 0 0 0   rgba(59,130,246,0); }
                }
                .rg-logo { width: 100%; height: 100%; object-fit: contain; border-radius: 50%; background: #060e1e; padding: 4px; }

                /* Header text */
                .rg-title {
                    font-size: 1.6rem; font-weight: 900;
                    background: linear-gradient(135deg, #93c5fd, #3b82f6);
                    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
                    margin-bottom: 6px;
                }
                .rg-sub { font-size: 0.88rem; color: rgba(255,255,255,0.4); margin: 0; }

                /* ─── Stepper ─── */
                .rg-stepper {
                    display: flex;
                    align-items: flex-start;
                    justify-content: space-between;
                    position: relative;
                }
                .rg-stepper-line {
                    position: absolute;
                    top: 22px; left: 10%; right: 10%;
                    height: 2px;
                    background: rgba(255,255,255,0.07);
                    z-index: 0;
                }
                .rg-step {
                    display: flex; flex-direction: column; align-items: center;
                    gap: 8px; flex: 1; position: relative; z-index: 1;
                }
                .rg-step-bubble {
                    width: 44px; height: 44px;
                    border-radius: 50%;
                    background: rgba(255,255,255,0.05);
                    border: 2px solid rgba(255,255,255,0.1);
                    color: rgba(255,255,255,0.35);
                    display: flex; align-items: center; justify-content: center;
                    font-weight: 800; font-size: 1rem;
                    transition: all 0.35s ease;
                }
                .rg-step-active {
                    background: linear-gradient(135deg, #1d4ed8, #3b82f6);
                    border-color: #3b82f6;
                    color: #fff;
                    box-shadow: 0 0 20px rgba(59,130,246,0.4);
                }
                .rg-step-done {
                    background: linear-gradient(135deg, #059669, #10b981);
                    border-color: #10b981;
                    color: #fff;
                    box-shadow: 0 0 14px rgba(16,185,129,0.3);
                }
                .rg-step-label {
                    font-size: 0.72rem; font-weight: 700;
                    color: rgba(255,255,255,0.3);
                    text-align: center;
                    transition: color 0.3s ease;
                }
                .rg-step-label-active { color: #60a5fa; }

                /* ─── Banner ─── */
                .rg-banner {
                    display: flex; align-items: flex-start; gap: 12px;
                    background: rgba(59,130,246,0.08);
                    border: 1px solid rgba(59,130,246,0.22);
                    border-radius: 14px;
                    padding: 14px 18px;
                    color: rgba(147,197,253,0.85);
                    font-size: 0.87rem; font-weight: 600;
                }
                .rg-banner-icon { color: #60a5fa; font-size: 1.05rem; flex-shrink: 0; margin-top: 2px; }

                /* ─── Form Fields ─── */
                .rg-step-content { animation: rg-step-in 0.4s ease-out forwards; }
                @keyframes rg-step-in {
                    from { opacity: 0; transform: translateX(12px); }
                    to   { opacity: 1; transform: translateX(0); }
                }

                .rg-field { margin-bottom: 0; }

                .rg-label {
                    display: block;
                    font-size: 0.75rem; font-weight: 800;
                    text-transform: uppercase; letter-spacing: 0.5px;
                    color: rgba(255,255,255,0.45);
                    margin-bottom: 6px;
                }

                .rg-input-group {
                    display: flex; align-items: center;
                    background: rgba(255,255,255,0.05);
                    border: 1.5px solid rgba(255,255,255,0.1);
                    border-radius: 12px;
                    overflow: hidden;
                    transition: all 0.25s ease;
                }
                .rg-input-group:focus-within {
                    border-color: rgba(59,130,246,0.5);
                    background: rgba(59,130,246,0.06);
                    box-shadow: 0 0 0 4px rgba(59,130,246,0.1);
                }
                .rg-input-error { border-color: rgba(239,68,68,0.5) !important; background: rgba(239,68,68,0.05) !important; }

                .rg-input-icon {
                    padding: 0 14px;
                    color: rgba(255,255,255,0.25);
                    font-size: 0.85rem; flex-shrink: 0;
                    display: flex; align-items: center; justify-content: center;
                    transition: color 0.25s;
                }
                .rg-input-group:focus-within .rg-input-icon { color: #3b82f6; }

                .rg-input {
                    flex: 1; border: none; background: transparent;
                    padding: 12px 10px 12px 0;
                    font-size: 0.9rem; color: #f1f5f9;
                    font-family: 'Cairo', 'Outfit', sans-serif;
                    outline: none !important; box-shadow: none !important;
                    width: 100%;
                }
                .rg-input::placeholder { color: rgba(255,255,255,0.2); }
                .rg-select { cursor: pointer; }
                .rg-select option { background: #0f172a; color: #f1f5f9; }

                .rg-eye {
                    border: none; background: transparent;
                    padding: 0 14px; color: rgba(255,255,255,0.25);
                    cursor: pointer; display: flex; align-items: center;
                    transition: color 0.2s;
                }
                .rg-eye:hover { color: rgba(255,255,255,0.6); }

                .rg-error { font-size: 0.75rem; font-weight: 700; color: #fca5a5; margin-top: 5px; padding-right: 4px; }
                .rg-hint { font-size: 0.75rem; color: rgba(255,255,255,0.35); margin-top: 5px; font-weight: 600; }

                /* Terms */
                .rg-terms {
                    display: flex; align-items: center; gap: 12px;
                    background: rgba(255,255,255,0.04);
                    border: 1px solid rgba(255,255,255,0.07);
                    border-radius: 12px;
                    padding: 14px 18px;
                    transition: border-color 0.2s;
                }
                .rg-terms:hover { border-color: rgba(59,130,246,0.3); }
                .rg-checkbox {
                    width: 18px; height: 18px;
                    accent-color: #3b82f6; cursor: pointer;
                    flex-shrink: 0;
                }
                .rg-terms-label {
                    font-size: 0.87rem; font-weight: 600;
                    color: rgba(255,255,255,0.55); cursor: pointer;
                }
                .rg-link { color: #60a5fa; font-weight: 800; text-decoration: none; }
                .rg-link:hover { color: #93c5fd; text-decoration: underline; }

                /* Buttons */
                .rg-btn {
                    display: inline-flex; align-items: center; justify-content: center;
                    padding: 12px 28px;
                    border-radius: 12px;
                    font-size: 0.95rem; font-weight: 800;
                    font-family: 'Cairo', sans-serif;
                    border: none; cursor: pointer;
                    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                    text-decoration: none !important;
                    gap: 6px;
                }
                .rg-btn-primary {
                    background: linear-gradient(135deg, #1d4ed8, #3b82f6);
                    color: #fff;
                    box-shadow: 0 6px 22px rgba(59,130,246,0.4);
                }
                .rg-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 12px 32px rgba(59,130,246,0.55); }

                .rg-btn-success {
                    background: linear-gradient(135deg, #047857, #10b981);
                    color: #fff;
                    box-shadow: 0 6px 22px rgba(16,185,129,0.4);
                }
                .rg-btn-success:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 12px 32px rgba(16,185,129,0.55); }
                .rg-btn-success:disabled { opacity: 0.6; cursor: not-allowed; }

                .rg-btn-ghost {
                    background: rgba(255,255,255,0.05);
                    border: 1px solid rgba(255,255,255,0.1);
                    color: rgba(255,255,255,0.6);
                }
                .rg-btn-ghost:hover { background: rgba(255,255,255,0.09); color: #fff; transform: translateY(-1px); }

                .rg-spinner {
                    width: 16px; height: 16px;
                    border: 2px solid rgba(255,255,255,0.3);
                    border-top-color: #fff;
                    border-radius: 50%;
                    animation: rg-spin 0.7s linear infinite;
                }
                @keyframes rg-spin { to { transform: rotate(360deg); } }

                .rg-signin-text { font-size: 0.87rem; color: rgba(255,255,255,0.35); margin: 0; padding-top: 14px; }

                /* ─── Light Mode Overrides ─── */
                .rg-light.rg-root { background: linear-gradient(145deg, #f8fafc 0%, #e2e8f0 50%, #cbd5e1 100%); }
                .rg-light .rg-blob-1 { background: rgba(59,130,246,0.3); }
                .rg-light .rg-blob-2 { background: rgba(139,92,246,0.25); }
                .rg-light .rg-blob-3 { background: rgba(16,185,129,0.2); }
                
                .rg-light .rg-card {
                    background: rgba(255,255,255,0.85);
                    border: 1px solid rgba(0,0,0,0.05);
                    box-shadow: 0 30px 80px rgba(0,0,0,0.08), 0 0 0 1px rgba(255,255,255,0.5);
                }
                
                .rg-light .rg-logo-ring { box-shadow: 0 0 0 0 rgba(59,130,246,0.2); }
                .rg-light .rg-logo { background: #fff; border: 1px solid rgba(0,0,0,0.05); }
                .rg-light .rg-title { background: linear-gradient(135deg, #1e3a8a, #3b82f6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
                .rg-light .rg-sub { color: #475569; }
                
                .rg-light .rg-stepper-line { background: rgba(0,0,0,0.1); }
                .rg-light .rg-step-bubble {
                    background: rgba(255,255,255,0.8); border: 2px solid rgba(0,0,0,0.1); color: #94a3b8;
                }
                .rg-light .rg-step-active {
                    background: linear-gradient(135deg, #1d4ed8, #3b82f6); border-color: #3b82f6; color: #fff; box-shadow: 0 0 15px rgba(59,130,246,0.3);
                }
                .rg-light .rg-step-done {
                    background: linear-gradient(135deg, #059669, #10b981); border-color: #10b981; color: #fff; box-shadow: 0 0 10px rgba(16,185,129,0.2);
                }
                .rg-light .rg-step-label { color: #64748b; }
                .rg-light .rg-step-label-active { color: #2563eb; font-weight: 800; }
                
                .rg-light .rg-banner { background: rgba(59,130,246,0.1); border-color: rgba(59,130,246,0.2); color: #1d4ed8; }
                
                .rg-light .rg-label { color: #475569; }
                .rg-light .rg-input-group { background: #fff; border: 1.5px solid rgba(0,0,0,0.1); }
                .rg-light .rg-input-group:focus-within { border-color: #3b82f6; background: #f8fafc; box-shadow: 0 0 0 4px rgba(59,130,246,0.1); }
                .rg-light .rg-input-icon { color: #94a3b8; }
                .rg-light .rg-input-group:focus-within .rg-input-icon { color: #2563eb; }
                .rg-light .rg-input { color: #0f172a; }
                .rg-light .rg-input::placeholder { color: #cbd5e1; }
                .rg-light .rg-select option { background: #fff; color: #0f172a; }
                .rg-light .rg-eye { color: #94a3b8; }
                .rg-light .rg-eye:hover { color: #475569; }
                .rg-light .rg-hint { color: #64748b; }
                
                .rg-light .rg-terms { background: rgba(0,0,0,0.02); border: 1px solid rgba(0,0,0,0.06); }
                .rg-light .rg-terms:hover { border-color: rgba(59,130,246,0.3); }
                .rg-light .rg-terms-label { color: #475569; }
                .rg-light .rg-link { color: #2563eb; }
                .rg-light .rg-link:hover { color: #1d4ed8; }
                
                .rg-light .rg-btn-ghost { background: rgba(0,0,0,0.04); border: 1px solid rgba(0,0,0,0.1); color: #334155; }
                .rg-light .rg-btn-ghost:hover { background: rgba(0,0,0,0.08); color: #0f172a; }
                .rg-light .rg-signin-text { color: #475569; }
                
                .rg-light .w-ctrl-btn { background: rgba(255,255,255,0.9); color: #0f172a; border-color: rgba(0,0,0,0.1); }
                .rg-light .w-ctrl-btn:hover { background: #3b82f6; color: #fff; }

                @media (max-width: 767px) {
                    .rg-card { padding: 28px 18px; border-radius: 22px; }
                    .rg-step-label { font-size: 0.62rem; }
                    .rg-btn { width: 100%; }
                    .rg-title { font-size: 1.35rem; }
                }
            `}</style>
        </div>
    );
}
