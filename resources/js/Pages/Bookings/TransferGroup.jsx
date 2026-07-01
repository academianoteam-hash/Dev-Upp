import React from 'react';
import { useForm, Link, Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Swal from 'sweetalert2';

export default function TransferGroup({ booking, currentGroup, courses }) {
    const { data, setData, post, processing, errors } = useForm({
        booking_id: booking.id,
        current_group_id: currentGroup.id,
        new_course_id: '',
        new_group_name: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('bookings.transfer-waiting-group', booking.uuid), {
            onSuccess: () => {
                Swal.fire({
                    icon: 'success',
                    title: 'تم نقل الطالب بنجاح',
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
            <Head title={`نقل الطالب ${booking.name}`} />

            <div className="container-fluid py-4 min-vh-100 bg-light text-rtl">
                <div className="row justify-content-center">
                    <div className="col-lg-7">
                        {/* Header & Back Action */}
                        <div className="d-flex align-items-center mb-4 gap-3">
                            <Link href={route('waiting-groups.show', currentGroup.id)} className="btn btn-white border shadow-sm rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: '45px', height: '45px' }}>
                                <i className="fas fa-arrow-right text-primary fa-lg"></i>
                            </Link>
                            <div>
                                <h2 className="fw-bold text-dark mb-1">نقل الطالب لمجموعة أخرى</h2>
                                <p className="text-muted small mb-0">تغيير تنسيب الطالب إلى مجموعة انتظار جديدة</p>
                            </div>
                        </div>

                        {/* Student Presence Card */}
                        <div className="card border-0 shadow-sm rounded-4 mb-4 bg-primary bg-opacity-10 border border-primary border-opacity-10">
                            <div className="card-body p-4 d-flex align-items-center gap-4">
                                <div className="avatar-circle bg-primary text-white d-flex align-items-center justify-content-center rounded-circle shadow" style={{ width: '60px', height: '60px', fontSize: '1.5rem' }}>
                                    {booking.name.charAt(0)}
                                </div>
                                <div>
                                    <h5 className="fw-bold mb-1 text-dark">{booking.name}</h5>
                                    <div className="d-flex gap-3 flex-wrap">
                                        <span className="badge bg-white text-primary border border-primary border-opacity-25 rounded-pill px-3 py-2 small fw-normal">
                                            <i className="fas fa-users me-2"></i> المجموعة الحالية: <strong>{currentGroup.group_name}</strong>
                                        </span>
                                        <span className="badge bg-white text-muted border rounded-pill px-3 py-2 small fw-normal">
                                            <i className="fas fa-phone me-2"></i> {booking.phone}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Transfer Form Card */}
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
                            <div className="card-header bg-white border-bottom p-4">
                                <h5 className="fw-bold mb-0 text-dark">
                                    <i className="fas fa-exchange-alt text-success me-2"></i> تفاصيل النقل الجديد
                                </h5>
                            </div>
                            <div className="card-body p-4 p-md-5">
                                <form onSubmit={handleSubmit}>
                                    <div className="row g-4">
                                        {/* New Course Selection */}
                                        <div className="col-12">
                                            <label className="form-label fw-bold text-dark small mb-2">
                                                <i className="fas fa-graduation-cap me-2 text-muted"></i> اختار الكورس الجديد
                                            </label>
                                            <select
                                                className={`form-select bg-light border-0 py-3 px-4 rounded-3 shadow-none ${errors.new_course_id ? 'is-invalid border border-danger' : ''}`}
                                                value={data.new_course_id}
                                                onChange={e => setData('new_course_id', e.target.value)}
                                                required
                                            >
                                                <option value="">اختار الكورس...</option>
                                                {courses.map(course => (
                                                    <option key={course.id} value={course.id}>{course.course_name}</option>
                                                ))}
                                            </select>
                                            {errors.new_course_id && <div className="invalid-feedback fw-bold mt-2 d-block">{errors.new_course_id}</div>}
                                        </div>

                                        {/* New Group Name */}
                                        <div className="col-12">
                                            <label className="form-label fw-bold text-dark small mb-2">
                                                <i className="fas fa-folder-plus me-2 text-muted"></i> اسم المجموعة الجديدة
                                            </label>
                                            <input
                                                type="text"
                                                className={`form-control bg-light border-0 py-3 px-4 rounded-3 shadow-none ${errors.new_group_name ? 'is-invalid border border-danger' : ''}`}
                                                placeholder="أدخل اسم مجموعة الانتظار الجديدة..."
                                                value={data.new_group_name}
                                                onChange={e => setData('new_group_name', e.target.value)}
                                                required
                                            />
                                            {errors.new_group_name && <div className="invalid-feedback fw-bold mt-2 d-block">{errors.new_group_name}</div>}
                                        </div>

                                        {/* Submit Button */}
                                        <div className="col-12 mt-5">
                                            <button
                                                type="submit"
                                                className="btn btn-success w-100 py-3 rounded-pill shadow-lg hover-lift fw-bold fs-5 d-flex align-items-center justify-content-center gap-2"
                                                disabled={processing}
                                            >
                                                {processing ? (
                                                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                                                ) : (
                                                    <i className="fas fa-check-double"></i>
                                                )}
                                                إتمام عملية النقل
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>

                        {/* Alert Information */}
                        <div className="mt-4 p-4 bg-white rounded-4 border-start border-4 border-warning shadow-sm">
                            <div className="d-flex align-items-start gap-3">
                                <div className="bg-warning bg-opacity-10 p-2 rounded-circle">
                                    <i className="fas fa-exclamation-circle text-warning fs-4"></i>
                                </div>
                                <div>
                                    <h6 className="fw-bold mb-1 text-dark">ملاحظة هامة</h6>
                                    <p className="text-muted small mb-0">نقل الطالب سيؤدي لإزالته من المجموعة الحالية فورياً وتنسيبه للمجموعة الجديدة. سيتم الاحتفاظ بكافة بيانات الطالب السابقة في سجلات طلبات الحجز.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .text-rtl { direction: rtl; }
                .hover-lift { transition: all 0.25s ease; }
                .hover-lift:hover { transform: translateY(-3px); box-shadow: 0 1rem 3rem rgba(var(--bs-success-rgb), 0.15) !important; }

                .form-control:focus, .form-select:focus {
                    background-color: #fff !important;
                    border: 2px solid var(--bs-success) !important;
                }
            ` }} />
        </AuthenticatedLayout>
    );
}
