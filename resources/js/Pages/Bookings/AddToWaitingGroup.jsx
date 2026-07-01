import React from 'react';
import { useForm, Link, Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Swal from 'sweetalert2';

export default function AddToWaitingGroup({ courses, bookings }) {
    const { data, setData, post, processing, errors } = useForm({
        booking_id: '',
        course_id: '',
        group_name: '',
        subcourse_id: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('bookings.add-waiting-group'), {
            onSuccess: () => {
                Swal.fire({
                    icon: 'success',
                    title: 'تمت الإضافة لمجموعات الانتظار بنجاح',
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
            <Head title="توزيع الطلاب على مجموعات الانتظار" />

            <div className="container-fluid py-4 min-vh-100 bg-light text-rtl">
                <div className="row justify-content-center">
                    <div className="col-lg-6">
                        {/* Header & Back Action */}
                        <div className="d-flex align-items-center mb-4 gap-3">
                            <Link href={route('waiting-groups.index')} className="btn btn-white border shadow-sm rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: '45px', height: '45px' }}>
                                <i className="fas fa-arrow-right text-primary fa-lg"></i>
                            </Link>
                            <div>
                                <h2 className="fw-bold text-dark mb-1">توزيع الطلاب على المجموعات</h2>
                                <p className="text-muted small mb-0">نقل الطلاب من طلبات الحجز إلى قوائم انتظار الكورسات</p>
                            </div>
                        </div>

                        {/* Form Card */}
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
                            <div className="card-header bg-white border-bottom p-4">
                                <h5 className="fw-bold mb-0 text-dark">
                                    <i className="fas fa-user-plus text-primary me-2"></i> بيانات التوزيع
                                </h5>
                            </div>
                            <div className="card-body p-4 p-md-5">
                                <form onSubmit={handleSubmit}>
                                    <div className="row g-4">
                                        {/* Student Selection */}
                                        <div className="col-12">
                                            <label className="form-label fw-bold text-dark small mb-2">
                                                <i className="fas fa-search me-2 text-muted"></i> اختار الطالب من طلبات الحجز
                                            </label>
                                            <select
                                                className={`form-select bg-light border-0 py-3 px-4 rounded-3 shadow-none ${errors.booking_id ? 'is-invalid border border-danger' : ''}`}
                                                value={data.booking_id}
                                                onChange={e => setData('booking_id', e.target.value)}
                                                required
                                            >
                                                <option value="">اختار طالب...</option>
                                                {bookings.map(booking => (
                                                    <option key={booking.id} value={booking.id}>
                                                        {booking.name} — {booking.phone}
                                                    </option>
                                                ))}
                                            </select>
                                            {errors.booking_id && <div className="invalid-feedback fw-bold mt-2 d-block">{errors.booking_id}</div>}
                                            <div className="form-text small mt-2">يمكنك البحث بالاسم أو رقم الهاتف من القائمة</div>
                                        </div>

                                        {/* Course Selection */}
                                        <div className="col-12">
                                            <label className="form-label fw-bold text-dark small mb-2">
                                                <i className="fas fa-book me-2 text-muted"></i> الكورس المستهدف
                                            </label>
                                            <select
                                                className={`form-select bg-light border-0 py-3 px-4 rounded-3 shadow-none ${errors.course_id ? 'is-invalid border border-danger' : ''}`}
                                                value={data.course_id}
                                                onChange={e => setData('course_id', e.target.value)}
                                                required
                                            >
                                                <option value="">اختار الكورس...</option>
                                                {courses.map(course => (
                                                    <option key={course.id} value={course.id}>{course.course_name}</option>
                                                ))}
                                            </select>
                                            {errors.course_id && <div className="invalid-feedback fw-bold mt-2 d-block">{errors.course_id}</div>}
                                        </div>

                                        {/* Group Name input with datalist/suggestions if available */}
                                        <div className="col-12">
                                            <label className="form-label fw-bold text-dark small mb-2">
                                                <i className="fas fa-tags me-2 text-muted"></i> اسم مجموعة الانتظار
                                            </label>
                                            <input
                                                type="text"
                                                className={`form-control bg-light border-0 py-3 px-4 rounded-3 shadow-none ${errors.group_name ? 'is-invalid border border-danger' : ''}`}
                                                placeholder="أدخل اسم المجموعة (مثال: انتظار يناير 2024)"
                                                value={data.group_name}
                                                onChange={e => setData('group_name', e.target.value)}
                                                required
                                            />
                                            {errors.group_name && <div className="invalid-feedback fw-bold mt-2 d-block">{errors.group_name}</div>}
                                        </div>

                                        {/* Action Button */}
                                        <div className="col-12 mt-5">
                                            <button
                                                type="submit"
                                                className="btn btn-primary w-100 py-3 rounded-pill shadow-lg hover-lift fw-bold fs-5 d-flex align-items-center justify-content-center gap-2"
                                                disabled={processing}
                                            >
                                                {processing ? (
                                                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                                                ) : (
                                                    <i className="fas fa-user-check"></i>
                                                )}
                                                إضافة الطالب للمجموعة
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>

                        {/* Helper Card */}
                        <div className="mt-4 p-4 bg-primary bg-opacity-10 rounded-4 border border-primary border-opacity-10 text-center shadow-sm">
                            <p className="mb-0 text-muted small">
                                <i className="fas fa-info-circle text-primary me-2"></i>
                                سيتم تسجيل الطالب في الكورس المختار ووضعه في قائمة الانتظار المحددة لتسهيل عملية التواصل لاحقاً.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .text-rtl { direction: rtl; }
                .hover-lift { transition: all 0.25s ease; }
                .hover-lift:hover { transform: translateY(-3px); box-shadow: 0 1rem 3rem rgba(var(--bs-primary-rgb), 0.175) !important; }

                .form-control:focus, .form-select:focus {
                    background-color: #fff !important;
                    border: 2px solid var(--bs-primary) !important;
                }
            ` }} />
        </AuthenticatedLayout>
    );
}
