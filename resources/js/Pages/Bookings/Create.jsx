import React from 'react';
import { useForm, Link, Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Swal from 'sweetalert2';

export default function Create({ roleId, waitingGroups, courses }) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        phone: '',
        email: '',
        age: '',
        placement_exam_grade: '',
        course_id: '',
        waiting_group_name: '',
        role_id: roleId || 3, // Default to student role
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('bookings.store'), {
            onSuccess: () => {
                Swal.fire({
                    icon: 'success',
                    title: 'تم تسجيل الحجز بنجاح',
                    toast: true,
                    position: 'top-end',
                    showConfirmButton: false,
                    timer: 3000
                });
            }
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="تسجيل حجز جديد" />

            <div className="container-fluid py-4 min-vh-100 bg-light text-rtl">
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        {/* Header & Back Action */}
                        <div className="d-flex align-items-center mb-4 gap-3">
                            <Link href={route('bookings.index')} className="btn btn-white border shadow-sm rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: '45px', height: '45px' }}>
                                <i className="fas fa-arrow-right text-primary fa-lg"></i>
                            </Link>
                            <div>
                                <h2 className="fw-bold text-dark mb-1">تسجيل حجز جديد</h2>
                                <p className="text-muted small mb-0">إضافة بيانات طالب جديد مهتم بالالتحاق بالكورسات</p>
                            </div>
                        </div>

                        {/* Form Card */}
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
                            <div className="card-header bg-white border-bottom p-4">
                                <h5 className="fw-bold mb-0 text-dark">
                                    <i className="fas fa-edit text-primary me-2"></i> بيانات الطالب الأساسية
                                </h5>
                            </div>
                            <div className="card-body p-4 p-md-5">
                                <form onSubmit={handleSubmit}>
                                    <div className="row g-4">
                                        {/* Row 1: Name */}
                                        <div className="col-12">
                                            <label className="form-label fw-bold text-dark small mb-2">
                                                <i className="fas fa-user-tag me-2 text-muted"></i> اسم الطالب بالكامل
                                            </label>
                                            <input
                                                type="text"
                                                className={`form-control bg-light border-0 py-3 px-4 rounded-3 shadow-none ${errors.name ? 'is-invalid border border-danger' : ''}`}
                                                placeholder="أدخل الاسم رباعي بوضوح..."
                                                value={data.name}
                                                onChange={e => setData('name', e.target.value)}
                                                required
                                            />
                                            {errors.name && <div className="invalid-feedback fw-bold mt-2">{errors.name}</div>}
                                        </div>

                                        {/* Row 2: Phone & Email */}
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small mb-2">
                                                <i className="fas fa-phone-alt me-2 text-muted"></i> رقم الهاتف المحمول
                                            </label>
                                            <div className="input-group">
                                                <input
                                                    type="text"
                                                    className={`form-control bg-light border-0 py-3 px-4 rounded-3 shadow-none text-ltr ${errors.phone ? 'is-invalid border border-danger' : ''}`}
                                                    placeholder="01xxxxxxxxx"
                                                    value={data.phone}
                                                    onChange={e => setData('phone', e.target.value)}
                                                    required
                                                />
                                            </div>
                                            {errors.phone && <div className="invalid-feedback fw-bold mt-2 d-block">{errors.phone}</div>}
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small mb-2">
                                                <i className="far fa-envelope me-2 text-muted"></i> البريد الإلكتروني
                                            </label>
                                            <input
                                                type="email"
                                                className={`form-control bg-light border-0 py-3 px-4 rounded-3 shadow-none text-ltr ${errors.email ? 'is-invalid border border-danger' : ''}`}
                                                placeholder="student@example.com"
                                                value={data.email}
                                                onChange={e => setData('email', e.target.value)}
                                                required
                                            />
                                            {errors.email && <div className="invalid-feedback fw-bold mt-2 d-block">{errors.email}</div>}
                                        </div>

                                        {/* Row 3: Age & Grade */}
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small mb-2">
                                                <i className="fas fa-birthday-cake me-2 text-muted"></i> سن الطالب
                                            </label>
                                            <div className="input-group">
                                                <input
                                                    type="number"
                                                    className={`form-control bg-light border-0 py-3 px-4 rounded-3 shadow-none ${errors.age ? 'is-invalid border border-danger' : ''}`}
                                                    placeholder="يرجى إدخال العمر بالأرقام"
                                                    value={data.age}
                                                    onChange={e => setData('age', e.target.value)}
                                                    required
                                                />
                                                <span className="input-group-text bg-light border-0 text-muted">سنة</span>
                                            </div>
                                            {errors.age && <div className="invalid-feedback fw-bold mt-2 d-block">{errors.age}</div>}
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small mb-2">
                                                <i className="fas fa-graduation-cap me-2 text-muted"></i> درجة امتحان التقييم (إن وجد)
                                            </label>
                                            <div className="input-group">
                                                <input
                                                    type="number"
                                                    className={`form-control bg-light border-0 py-3 px-4 rounded-3 shadow-none ${errors.placement_exam_grade ? 'is-invalid border border-danger' : ''}`}
                                                    placeholder="0 - 100"
                                                    value={data.placement_exam_grade}
                                                    onChange={e => setData('placement_exam_grade', e.target.value)}
                                                />
                                                <span className="input-group-text bg-light border-0 text-muted">%</span>
                                            </div>
                                            {errors.placement_exam_grade && <div className="invalid-feedback fw-bold mt-2 d-block">{errors.placement_exam_grade}</div>}
                                        </div>

                                        <div className="col-12"><hr className="my-4 opacity-10" /></div>

                                        {/* Distribution Section */}
                                        <div className="col-12 mb-2">
                                            <h6 className="fw-bold text-dark mb-0">
                                                <i className="fas fa-user-tag text-info me-2"></i> توزيع الطالب (اختياري)
                                            </h6>
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small mb-2">الكورس المستهدف</label>
                                            <select
                                                className={`form-select bg-light border-0 py-3 px-4 rounded-3 shadow-none ${errors.course_id ? 'is-invalid border border-danger' : ''}`}
                                                value={data.course_id}
                                                onChange={e => setData('course_id', e.target.value)}
                                            >
                                                <option value="">اختار الكورس...</option>
                                                {courses.map(course => (
                                                    <option key={course.id} value={course.id}>{course.course_name}</option>
                                                ))}
                                            </select>
                                            {errors.course_id && <div className="invalid-feedback fw-bold mt-2 d-block">{errors.course_id}</div>}
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small mb-2">مجموعة الانتظار المقترحة</label>
                                            <div className="position-relative">
                                                <input
                                                    list="waiting-groups-list"
                                                    className={`form-control bg-light border-0 py-3 px-4 rounded-3 shadow-none ${errors.waiting_group_name ? 'is-invalid border border-danger' : ''}`}
                                                    placeholder="اكتب اسم المجموعة..."
                                                    value={data.waiting_group_name}
                                                    onChange={e => setData('waiting_group_name', e.target.value)}
                                                />
                                                <datalist id="waiting-groups-list">
                                                    {waitingGroups.map((group, idx) => (
                                                        <option key={idx} value={group.group_name} />
                                                    ))}
                                                </datalist>
                                            </div>
                                            {errors.waiting_group_name && <div className="invalid-feedback fw-bold mt-2 d-block">{errors.waiting_group_name}</div>}
                                        </div>

                                        <div className="col-12 mt-5">
                                            <button
                                                type="submit"
                                                className="btn btn-primary w-100 py-3 rounded-pill shadow-lg hover-lift fw-bold fs-5 d-flex align-items-center justify-content-center gap-2"
                                                disabled={processing}
                                            >
                                                {processing ? (
                                                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                                                ) : (
                                                    <i className="fas fa-check-circle"></i>
                                                )}
                                                تأكيد تسجيل طلب الحجز
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .text-rtl { direction: rtl; }
                .text-ltr { direction: ltr; }
                .hover-lift { transition: all 0.25s ease; }
                .hover-lift:hover { transform: translateY(-3px); box-shadow: 0 1rem 3rem rgba(var(--bs-primary-rgb), 0.175) !important; }

                .form-control:focus, .form-select:focus {
                    background-color: #fff !important;
                    border: 2px solid var(--bs-primary) !important;
                }

                .input-group-text {
                    border-radius: 0 0.5rem 0.5rem 0 !important;
                }
                .text-rtl .input-group-text {
                    border-radius: 0.5rem 0 0 0.5rem !important;
                }

                @media (max-width: 768px) {
                    .card-body { padding: 1.5rem !important; }
                }
            ` }} />
        </AuthenticatedLayout>
    );
}
