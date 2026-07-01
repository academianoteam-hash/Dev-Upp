import React from 'react';
import { useForm, Link, Head, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Swal from 'sweetalert2';

export default function Edit({ booking }) {
    const { data, setData, put, processing, errors } = useForm({
        name: booking.name || '',
        phone: booking.phone || '',
        email: booking.email || '',
        age: booking.age || '',
        placement_exam_grade: booking.placement_exam_grade || '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('bookings.update', booking.uuid), {
            onSuccess: () => {
                Swal.fire({
                    icon: 'success',
                    title: 'تم تحديث البيانات بنجاح',
                    toast: true,
                    position: 'top-end',
                    showConfirmButton: false,
                    timer: 3000
                });
            }
        });
    };

    const handleDelete = () => {
        Swal.fire({
            title: 'هل أنت متأكد؟',
            text: "هذا سيؤدي لحذف طلب الحجز والارتباطات الخاصة به!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'نعم، حذف',
            cancelButtonText: 'إلغاء'
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(route('bookings.destroy', booking.uuid));
            }
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title={`تعديل حجز: ${booking.name}`} />

            <div className="container-fluid py-4 min-vh-100 bg-light text-rtl">
                <div className="row justify-content-center">
                    <div className="col-lg-10">
                        {/* Header & Back Action */}
                        <div className="d-flex align-items-center mb-4 gap-3">
                            <Link href={route('bookings.index')} className="btn btn-white border shadow-sm rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: '45px', height: '45px' }}>
                                <i className="fas fa-arrow-right text-primary fa-lg"></i>
                            </Link>
                            <div>
                                <h2 className="fw-bold text-dark mb-1">تعديل بيانات الحجز</h2>
                                <p className="text-muted small mb-0">تحديث معلومات الطالب: <span className="text-primary fw-bold">{booking.name}</span></p>
                            </div>
                        </div>

                        <div className="row g-4">
                            {/* Main Form Area */}
                            <div className="col-lg-8">
                                <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
                                    <div className="card-header bg-white border-bottom p-4">
                                        <h5 className="fw-bold mb-0 text-dark">
                                            <i className="fas fa-user-edit text-primary me-2"></i> بيانات الطالب الأساسية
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
                                                        value={data.name}
                                                        onChange={e => setData('name', e.target.value)}
                                                        required
                                                    />
                                                    {errors.name && <div className="invalid-feedback fw-bold mt-2">{errors.name}</div>}
                                                </div>

                                                {/* Row 2: Phone & Email */}
                                                <div className="col-md-6">
                                                    <label className="form-label fw-bold text-dark small mb-2">
                                                        <i className="fas fa-phone-alt me-2 text-muted"></i> رقم الهاتف
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className={`form-control bg-light border-0 py-3 px-4 rounded-3 shadow-none text-ltr ${errors.phone ? 'is-invalid border border-danger' : ''}`}
                                                        value={data.phone}
                                                        onChange={e => setData('phone', e.target.value)}
                                                        required
                                                    />
                                                    {errors.phone && <div className="invalid-feedback fw-bold mt-2 d-block">{errors.phone}</div>}
                                                </div>

                                                <div className="col-md-6">
                                                    <label className="form-label fw-bold text-dark small mb-2">
                                                        <i className="far fa-envelope me-2 text-muted"></i> البريد الإلكتروني
                                                    </label>
                                                    <input
                                                        type="email"
                                                        className={`form-control bg-light border-0 py-3 px-4 rounded-3 shadow-none text-ltr ${errors.email ? 'is-invalid border border-danger' : ''}`}
                                                        value={data.email}
                                                        onChange={e => setData('email', e.target.value)}
                                                        required
                                                    />
                                                    {errors.email && <div className="invalid-feedback fw-bold mt-2 d-block">{errors.email}</div>}
                                                </div>

                                                {/* Row 3: Age & Grade */}
                                                <div className="col-md-6">
                                                    <label className="form-label fw-bold text-dark small mb-2">
                                                        <i className="fas fa-birthday-cake me-2 text-muted"></i> السن
                                                    </label>
                                                    <div className="input-group">
                                                        <input
                                                            type="number"
                                                            className={`form-control bg-light border-0 py-3 px-4 rounded-3 shadow-none ${errors.age ? 'is-invalid border border-danger' : ''}`}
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
                                                        <i className="fas fa-graduation-cap me-2 text-muted"></i> درجة امتحان التقييم
                                                    </label>
                                                    <div className="input-group">
                                                        <input
                                                            type="number"
                                                            className={`form-control bg-light border-0 py-3 px-4 rounded-3 shadow-none ${errors.placement_exam_grade ? 'is-invalid border border-danger' : ''}`}
                                                            value={data.placement_exam_grade}
                                                            onChange={e => setData('placement_exam_grade', e.target.value)}
                                                        />
                                                        <span className="input-group-text bg-light border-0 text-muted">%</span>
                                                    </div>
                                                    {errors.placement_exam_grade && <div className="invalid-feedback fw-bold mt-2 d-block">{errors.placement_exam_grade}</div>}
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
                                                            <i className="fas fa-save"></i>
                                                        )}
                                                        حفظ التغييرات
                                                    </button>
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>

                            {/* Sidebar Actions/Info */}
                            <div className="col-lg-4">
                                <div className="card border-0 shadow-sm rounded-4 mb-4 overflow-hidden">
                                    <div className="card-header bg-white border-bottom py-3 px-4">
                                        <h6 className="fw-bold mb-0 text-dark">
                                            <i className="fas fa-users-cog text-primary me-2"></i> مجموعات الانتظار المسجل بها
                                        </h6>
                                    </div>
                                    <div className="card-body p-4 pt-3">
                                        {booking.waiting_groups && booking.waiting_groups.length > 0 ? (
                                            <div className="d-grid gap-3">
                                                {booking.waiting_groups.map((group, idx) => (
                                                    <div key={idx} className="p-3 bg-light rounded-3 border-start border-4 border-info d-flex justify-content-between align-items-center shadow-sm">
                                                        <div>
                                                            <div className="fw-bold text-dark small">{group.group_name}</div>
                                                            <div className="text-muted extra-small">{group.course?.course_name}</div>
                                                        </div>
                                                        <Link href={route('waiting-groups.show', group.uuid)} className="btn btn-sm btn-white border rounded-circle shadow-sm">
                                                            <i className="fas fa-eye text-info"></i>
                                                        </Link>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="text-center py-4 text-muted bg-light rounded-3 border border-dashed">
                                                <i className="fas fa-user-slash mb-2 fs-3 opacity-25"></i>
                                                <p className="small mb-0 fw-medium">لم يتم إدراج الطالب في أي مجموعة بعد</p>
                                            </div>
                                        )}
                                        <Link href={route('bookings.waiting-group', booking.uuid)} className="btn btn-outline-success w-100 mt-4 rounded-pill shadow-sm fw-bold">
                                            <i className="fas fa-user-plus me-2"></i> إضافة لمجموعة انتظار
                                        </Link>
                                    </div>
                                </div>

                                <div className="card border-0 shadow-sm rounded-4 bg-danger bg-opacity-10 border border-danger border-opacity-10">
                                    <div className="card-body p-4">
                                        <h6 className="fw-bold text-danger mb-3">
                                            <i className="fas fa-exclamation-triangle me-2"></i> منطقة الخطر
                                        </h6>
                                        <p className="text-muted small mb-4">حذف هذا السجل سيؤدي لإزالة كافة المعلومات المرتبطة بالطالب بشكل نهائي من النظام.</p>
                                        <button onClick={handleDelete} className="btn btn-danger w-100 rounded-pill shadow-sm fw-bold">
                                            <i className="fas fa-trash-alt me-2"></i> حذف الحجز نهائياً
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .text-rtl { direction: rtl; }
                .text-ltr { direction: ltr; }
                .extra-small { font-size: 0.75rem; }
                .hover-lift { transition: all 0.25s ease; }
                .hover-lift:hover { transform: translateY(-3px); box-shadow: 0 1rem 3rem rgba(var(--bs-primary-rgb), 0.175) !important; }

                .form-control:focus {
                    background-color: #fff !important;
                    border: 2px solid var(--bs-primary) !important;
                }

                .input-group-text {
                    border-radius: 0 0.5rem 0.5rem 0 !important;
                }
                .text-rtl .input-group-text {
                    border-radius: 0.5rem 0 0 0.5rem !important;
                }
            ` }} />
        </AuthenticatedLayout>
    );
}
