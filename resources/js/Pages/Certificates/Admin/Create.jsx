import React from 'react';
import { useForm, Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Create({ students, groups }) {
    const { data, setData, post, processing, errors } = useForm({
        user_id: '',
        course_id: '',
        group_id: '',
        issue_date: new Date().toISOString().split('T')[0],
        remarks: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('certificates.storeForAdmin'));
    };

    return (
        <AuthenticatedLayout>
            <Head title="Issue New Certificate" />

            <div className="container-fluid py-4 text-rtl">
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        {/* Header */}
                        <div className="d-flex align-items-center mb-4">
                            <Link href={route('certificates.index')} className="btn btn-light rounded-circle shadow-sm ms-3 p-2">
                                <i className="fas fa-arrow-right fa-lg"></i>
                            </Link>
                            <div>
                                <h2 className="fw-bold text-dark mb-1">إصدار شهادة جديدة</h2>
                                <p className="text-muted small mb-0">إصدار شهادة إتمام دورة أو إنجاز فردي لطالب محدد</p>
                            </div>
                        </div>

                        {/* Form Card */}
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
                            <div className="card-body p-4 p-md-5">
                                <form onSubmit={handleSubmit}>
                                    <div className="row g-4">
                                        {/* Student Selection */}
                                        <div className="col-md-12">
                                            <label className="form-label fw-bold text-dark small text-uppercase">اختر الطالب</label>
                                            <select
                                                className={`form-control bg-light border-0 py-3 px-4 rounded-3 shadow-none ${errors.user_id ? 'is-invalid' : ''}`}
                                                value={data.user_id}
                                                onChange={e => setData('user_id', e.target.value)}
                                                required
                                            >
                                                <option value="">-- اختر الطالب --</option>
                                                {students.map(student => (
                                                    <option key={student.id} value={student.id}>{student.name} ({student.email})</option>
                                                ))}
                                            </select>
                                            {errors.user_id && <div className="invalid-feedback">{errors.user_id}</div>}
                                        </div>

                                        {/* Group Selection (Optional) */}
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small text-uppercase">المجموعة (اختياري)</label>
                                            <select
                                                className={`form-control bg-light border-0 py-3 px-4 rounded-3 shadow-none ${errors.group_id ? 'is-invalid' : ''}`}
                                                value={data.group_id}
                                                onChange={e => {
                                                    const group = groups.find(g => g.group_id == e.target.value);
                                                    setData({
                                                        ...data,
                                                        group_id: e.target.value,
                                                        course_id: group ? group.course_id : data.course_id
                                                    });
                                                }}
                                            >
                                                <option value="">-- اختر المجموعة (لشهادات الإتمام) --</option>
                                                {groups.map(group => (
                                                    <option key={group.group_id} value={group.group_id}>{group.group_name} ({group.course?.course_name})</option>
                                                ))}
                                            </select>
                                            <small className="text-muted mt-1 d-block">عند اختيار مجموعة، سيتم ملء بيانات الدورة تلقائياً.</small>
                                            {errors.group_id && <div className="invalid-feedback">{errors.group_id}</div>}
                                        </div>

                                        {/* Course Selection (If not in group) */}
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small text-uppercase">الدورة التدريبية</label>
                                            <select
                                                className={`form-control bg-light border-0 py-3 px-4 rounded-3 shadow-none ${errors.course_id ? 'is-invalid' : ''}`}
                                                value={data.course_id}
                                                onChange={e => setData('course_id', e.target.value)}
                                                disabled={!!data.group_id}
                                            >
                                                <option value="">-- اختر الدورة --</option>
                                                {/* We might need a full courses list if group is not selected, 
                                                    but for now we'll use courses derived from groups or the plan should mention full course list */}
                                                {Array.from(new Set(groups.map(g => g.course))).filter(Boolean).map(course => (
                                                    <option key={course.course_id} value={course.course_id}>{course.course_name}</option>
                                                ))}
                                            </select>
                                            {errors.course_id && <div className="invalid-feedback">{errors.course_id}</div>}
                                        </div>

                                        {/* Issue Date */}
                                        <div className="col-md-12">
                                            <label className="form-label fw-bold text-dark small text-uppercase">تاريخ الإصدار</label>
                                            <input
                                                type="date"
                                                className={`form-control bg-light border-0 py-3 px-4 rounded-3 shadow-none ${errors.issue_date ? 'is-invalid' : ''}`}
                                                value={data.issue_date}
                                                onChange={e => setData('issue_date', e.target.value)}
                                                required
                                            />
                                            {errors.issue_date && <div className="invalid-feedback">{errors.issue_date}</div>}
                                        </div>

                                        {/* Remarks */}
                                        <div className="col-12">
                                            <label className="form-label fw-bold text-dark small text-uppercase">ملاحظات / أسباب المنح</label>
                                            <textarea
                                                className={`form-control bg-light border-0 py-3 px-4 rounded-3 shadow-none ${errors.remarks ? 'is-invalid' : ''}`}
                                                rows="3"
                                                placeholder="مثلاً: تفوق في الاختبار النهائي، اجتياز الدورة بتقدير امتياز..."
                                                value={data.remarks}
                                                onChange={e => setData('remarks', e.target.value)}
                                            ></textarea>
                                            {errors.remarks && <div className="invalid-feedback">{errors.remarks}</div>}
                                        </div>

                                        {/* Submit */}
                                        <div className="col-12 mt-4">
                                            <button
                                                type="submit"
                                                className="btn btn-primary w-100 py-3 rounded-3 shadow hover-lift fw-bold text-uppercase"
                                                disabled={processing}
                                            >
                                                {processing ? 'جاري الإصدار...' : 'إصدار الشهادة الآن'}
                                            </button>
                                            <p className="text-center text-muted small mt-3">
                                                <i className="fas fa-info-circle me-1"></i> سيتم إنشاء رقم شهادة فريد وإرسال إشعار للطالب تلقائياً.
                                            </p>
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
                .hover-lift { transition: transform 0.2s; }
                .hover-lift:hover { transform: translateY(-3px); }
            ` }} />
        </AuthenticatedLayout>
    );
}
