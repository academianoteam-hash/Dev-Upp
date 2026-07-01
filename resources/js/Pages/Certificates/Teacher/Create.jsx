import React from 'react';
import { useForm, Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Create({ groups }) {
    const { data, setData, post, processing, errors } = useForm({
        group_id: '',
        user_id: '',
        issue_date: new Date().toISOString().split('T')[0],
        remarks: '',
    });

    const selectedGroup = groups.find(g => g.group_id == data.group_id);

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('teacher.certificates.store'));
    };

    return (
        <AuthenticatedLayout>
            <Head title="Award New Badge" />

            <div className="container-fluid py-4 text-rtl">
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        {/* Header */}
                        <div className="d-flex align-items-center mb-4">
                            <Link href={route('teacher.certificates.index')} className="btn btn-light rounded-circle shadow-sm ms-3 p-2">
                                <i className="fas fa-arrow-right fa-lg"></i>
                            </Link>
                            <div>
                                <h2 className="fw-bold text-dark mb-1">منح بادج جديد لطالب</h2>
                                <p className="text-muted small mb-0">يمكنك منح بادج أو شهادة تكريم لطلابك المتفوقين في مجموعاتك</p>
                            </div>
                        </div>

                        {/* Form Card */}
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
                            <div className="card-body p-4 p-md-5">
                                <form onSubmit={handleSubmit}>
                                    <div className="row g-4">
                                        {/* Group Selection */}
                                        <div className="col-md-12">
                                            <label className="form-label fw-bold text-dark small text-uppercase">اختر المجموعة</label>
                                            <select
                                                className={`form-control bg-light border-0 py-3 px-4 rounded-3 shadow-none ${errors.group_id ? 'is-invalid' : ''}`}
                                                value={data.group_id}
                                                onChange={e => {
                                                    setData({
                                                        ...data,
                                                        group_id: e.target.value,
                                                        user_id: '' // Reset student when group changes
                                                    });
                                                }}
                                                required
                                            >
                                                <option value="">-- اختر المجموعة --</option>
                                                {groups.map(group => (
                                                    <option key={group.group_id} value={group.group_id}>{group.group_name} ({group.course?.course_name})</option>
                                                ))}
                                            </select>
                                            {errors.group_id && <div className="invalid-feedback">{errors.group_id}</div>}
                                        </div>

                                        {/* Student Selection (Dependent on Group) */}
                                        <div className="col-md-12">
                                            <label className="form-label fw-bold text-dark small text-uppercase">اختر الطالب</label>
                                            <select
                                                className={`form-control bg-light border-0 py-3 px-4 rounded-3 shadow-none ${errors.user_id ? 'is-invalid' : ''}`}
                                                value={data.user_id}
                                                onChange={e => setData('user_id', e.target.value)}
                                                required
                                                disabled={!data.group_id}
                                            >
                                                <option value="">-- اختر الطالب --</option>
                                                {selectedGroup?.students?.map(student => (
                                                    <option key={student.user_id} value={student.user_id}>{student.user?.profile?.full_name || student.user?.name}</option>
                                                ))}
                                            </select>
                                            {!data.group_id && <small className="text-muted mt-1 d-block">يجب اختيار المجموعة أولاً لعرض قائمة الطلاب.</small>}
                                            {errors.user_id && <div className="invalid-feedback">{errors.user_id}</div>}
                                        </div>

                                        {/* Issue Date */}
                                        <div className="col-md-12">
                                            <label className="form-label fw-bold text-dark small text-uppercase">تاريخ المنح</label>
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
                                            <label className="form-label fw-bold text-dark small text-uppercase">سبب التكريم (سيظهر في الإشعار)</label>
                                            <textarea
                                                className={`form-control bg-light border-0 py-3 px-4 rounded-3 shadow-none ${errors.remarks ? 'is-invalid' : ''}`}
                                                rows="3"
                                                placeholder="مثلاً: الالتزام بالحضور، التميز في حل المهام، التفاعل الإيجابي..."
                                                value={data.remarks}
                                                onChange={e => setData('remarks', e.target.value)}
                                            ></textarea>
                                            {errors.remarks && <div className="invalid-feedback">{errors.remarks}</div>}
                                        </div>

                                        {/* Submit */}
                                        <div className="col-12 mt-4">
                                            <button
                                                type="submit"
                                                className="btn btn-primary w-100 py-3 rounded-4 shadow hover-lift fw-bold text-uppercase"
                                                disabled={processing}
                                            >
                                                {processing ? 'جاري الحفظ...' : 'منح البادج الآن'}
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
                .hover-lift { transition: transform 0.2s; }
                .hover-lift:hover { transform: translateY(-3px); }
            ` }} />
        </AuthenticatedLayout>
    );
}
