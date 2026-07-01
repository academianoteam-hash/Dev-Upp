import React from 'react';
import { useForm, Link, Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Swal from 'sweetalert2';

export default function AddToWaitingGroupForm({ booking, courses, existingGroups }) {
    const { data, setData, post, processing, errors } = useForm({
        booking_id: booking.id,
        course_id: '',
        group_name: '',
        subcourse_id: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('bookings.add-to-waiting-group', booking.uuid), {
            onSuccess: () => {
                Swal.fire({
                    icon: 'success',
                    title: 'تم الإدراج بنجاح',
                    text: 'تمت إضافة الطالب لمجموعة الانتظار بنجاح.',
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
            <Head title={`إضافة ${booking.name} لمجموعة انتظار`} />

            <div className="container-fluid py-4 min-vh-100 bg-light text-rtl">
                <div className="row justify-content-center">
                    <div className="col-lg-7">
                        {/* Header & Back Action */}
                        <div className="d-flex align-items-center mb-4 gap-3">
                            <Link href={route('bookings.index')} className="btn btn-white border shadow-sm rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: '45px', height: '45px' }}>
                                <i className="fas fa-arrow-right text-primary fa-lg"></i>
                            </Link>
                            <div>
                                <h2 className="fw-bold text-dark mb-1">إضافة الطالب لمجموعة انتظار</h2>
                                <p className="text-muted small mb-0">إدراج الطالب: <span className="text-primary fw-bold">{booking.name}</span> في مجموعة جديدة أو قائمة</p>
                            </div>
                        </div>

                        {/* Student Info Card */}
                        <div className="card border-0 shadow-sm rounded-4 mb-4 bg-primary bg-opacity-10 border border-primary border-opacity-10">
                            <div className="card-body p-4 d-flex align-items-center gap-4">
                                <div className="avatar-circle bg-primary text-white d-flex align-items-center justify-content-center rounded-circle shadow" style={{ width: '60px', height: '60px', fontSize: '1.5rem' }}>
                                    {booking.name.charAt(0)}
                                </div>
                                <div>
                                    <h5 className="fw-bold mb-1 text-dark">{booking.name}</h5>
                                    <div className="d-flex gap-3 flex-wrap">
                                        <span className="badge bg-white text-muted border rounded-pill px-3 py-2 small fw-normal">
                                            <i className="fas fa-phone me-2 text-primary"></i> {booking.phone}
                                        </span>
                                        {booking.email && (
                                            <span className="badge bg-white text-muted border rounded-pill px-3 py-2 small fw-normal">
                                                <i className="fas fa-envelope me-2 text-primary"></i> {booking.email}
                                            </span>
                                        )}
                                        {booking.age && (
                                            <span className="badge bg-white text-muted border rounded-pill px-3 py-2 small fw-normal">
                                                <i className="fas fa-birthday-cake me-2 text-primary"></i> السن: {booking.age}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Form Card */}
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
                            <div className="card-header bg-white border-bottom p-4">
                                <h5 className="fw-bold mb-0 text-dark">
                                    <i className="fas fa-list-ul text-primary me-2"></i> بيانات المجموعة والتسكين
                                </h5>
                            </div>
                            <div className="card-body p-4 p-md-5">
                                <form onSubmit={handleSubmit}>
                                    <div className="row g-4">
                                        {/* Course Selection */}
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small mb-2">
                                                <i className="fas fa-book me-2 text-muted"></i> الكورس المطلوب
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

                                        {/* Group Name input with datalist */}
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small mb-2 text-rtl">
                                                <i className="fas fa-users-cog me-2 text-muted"></i> اسم مجموعة الانتظار
                                            </label>
                                            <input
                                                list="existing-groups-list"
                                                className={`form-control bg-light border-0 py-3 px-4 rounded-3 shadow-none ${errors.group_name ? 'is-invalid border border-danger' : ''}`}
                                                placeholder="أدخل اسم المجموعة أو اختر واحدة"
                                                value={data.group_name}
                                                onChange={e => setData('group_name', e.target.value)}
                                                required
                                            />
                                            <datalist id="existing-groups-list">
                                                {existingGroups.map((group, idx) => (
                                                    <option key={idx} value={group.group_name}>
                                                        {courses.find(c => c.id === group.course_id)?.course_name}
                                                    </option>
                                                ))}
                                            </datalist>
                                            {errors.group_name && <div className="invalid-feedback fw-bold mt-2 d-block">{errors.group_name}</div>}
                                            <div className="form-text small mt-2"><i className="fas fa-info-circle me-1"></i>يمكنك إنشاء اسم جديد أو اختيار مجموعة سابقة.</div>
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
                                                    <i className="fas fa-plus-circle"></i>
                                                )}
                                                إضافة لمجموعة الانتظار
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>

                        {/* Helper Informational Section */}
                        <div className="mt-4 p-4 text-center">
                            <p className="text-muted small">
                                طالب مسجل بالفعل؟ <Link href={route('waiting-groups.index')} className="text-primary text-decoration-none fw-bold">تصفح مجموعات الانتظار</Link>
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
