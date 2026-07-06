import React from 'react';
import { useForm, Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Edit({ certificate, templates }) {
    const { data, setData, post, processing, errors } = useForm({
        template_id: certificate.template_id || '',
        remarks: certificate.remarks || '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('certificates.finalize', certificate.id));
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Finalize Certificate #${certificate.certificate_number}`} />

            <div className="container-fluid py-4 text-rtl">
                <div className="row justify-content-center">
                    <div className="col-lg-10">
                        {/* Header */}
                        <div className="d-flex align-items-center mb-4">
                            <Link href={route('certificates.index')} className="btn btn-light rounded-circle shadow-sm ms-3 p-2">
                                <i className="fas fa-arrow-right fa-lg"></i>
                            </Link>
                            <div>
                                <h2 className="fw-bold text-dark mb-1">معاينة واعتماد الشهادة</h2>
                                <p className="text-muted small mb-0">مراجعة بيانات الشهادة واختيار القالب المناسب قبل الإصدار النهائي</p>
                            </div>
                        </div>

                        <div className="row g-4">
                            {/* Verification / Preview Info */}
                            <div className="col-lg-5">
                                <div className="card border-0 shadow-sm rounded-4 mb-4 bg-white">
                                    <div className="card-header bg-primary text-white py-3 px-4">
                                        <h6 className="fw-bold mb-0">بيانات الشهادة الحالية</h6>
                                    </div>
                                    <div className="card-body p-4">
                                        <div className="mb-3">
                                            <div className="text-muted small">رقم الشهادة:</div>
                                            <div className="fw-bold font-ltr text-primary h5">{certificate.certificate_number}</div>
                                        </div>
                                        <div className="mb-3">
                                            <div className="text-muted small">الطالب:</div>
                                            <div className="fw-bold">{certificate.user?.name}</div>
                                        </div>
                                        <div className="mb-3">
                                            <div className="text-muted small">الدورة / المجموعة:</div>
                                            <div className="fw-bold">{certificate.course?.course_name}</div>
                                            <div className="text-muted smaller">{certificate.group?.group_name || 'Individual Achievement'}</div>
                                        </div>
                                        <div className="mb-3">
                                            <div className="text-muted small">المحاضر:</div>
                                            <div className="fw-bold">{certificate.instructor_name || 'Dev up academy'}</div>
                                        </div>
                                        <hr className="opacity-10" />
                                        <div className="row text-center mt-3">
                                            <div className="col-4">
                                                <div className="text-muted smaller">نسبة الحضور</div>
                                                <div className="fw-bold text-success">{Math.round(certificate.attendance_percentage || 100)}%</div>
                                            </div>
                                            <div className="col-4">
                                                <div className="text-muted smaller">متوسط الكويزات</div>
                                                <div className="fw-bold text-info">{Math.round(certificate.quiz_average || 100)}%</div>
                                            </div>
                                            <div className="col-4">
                                                <div className="text-muted smaller">التقييم النهائي</div>
                                                <div className="fw-bold text-warning">{parseFloat(certificate.final_rating || 5).toFixed(1)}/5</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="d-grid gap-2">
                                    <a
                                        href={route('certificates.previewDesign', { certificate: certificate.id, design: certificate.certificate_type || 'individual' })}
                                        target="_blank"
                                        className="btn btn-outline-primary py-3 rounded-3 shadow-none fw-bold"
                                    >
                                        <i className="fas fa-eye me-2"></i> معاينة القالب الحالي
                                    </a>
                                </div>
                            </div>

                            {/* Finalization Form */}
                            <div className="col-lg-7">
                                <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
                                    <div className="card-body p-4 p-md-5">
                                        <form onSubmit={handleSubmit}>
                                            <h5 className="fw-bold mb-4">إعدادات الطباعة والإصدار</h5>

                                            <div className="mb-4">
                                                <label className="form-label fw-bold text-dark small text-uppercase">اختر قالب التصميم</label>
                                                <div className="row g-3">
                                                    {templates.map(template => (
                                                        <div key={template.id} className="col-md-6">
                                                            <div
                                                                className={`card border-2 cursor-pointer transition-all rounded-3 ${data.template_id == template.id ? 'border-primary bg-primary-subtle bg-opacity-10' : 'border-light bg-light hover-bg-white'}`}
                                                                onClick={() => setData('template_id', template.id)}
                                                                style={{ cursor: 'pointer' }}
                                                            >
                                                                <div className="card-body p-3 text-center">
                                                                    <i className={`fas fa-th-large fa-2x mb-2 ${data.template_id == template.id ? 'text-primary' : 'text-muted opacity-50'}`}></i>
                                                                    <div className={`fw-bold small ${data.template_id == template.id ? 'text-primary' : 'text-dark'}`}>{template.name}</div>
                                                                    <div className="text-muted smaller mt-1">{template.description || 'Standard Layout'}</div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                    {templates.length === 0 && (
                                                        <div className="col-12 text-center py-3 bg-light rounded-3 text-muted small">
                                                            لا توجد قوالب مخصصة، سيتم استخدام القالب الافتراضي.
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="mb-4">
                                                <label className="form-label fw-bold text-dark small text-uppercase">ملاحظات ختامية</label>
                                                <textarea
                                                    className={`form-control bg-light border-0 py-3 px-4 rounded-3 shadow-none ${errors.remarks ? 'is-invalid' : ''}`}
                                                    rows="4"
                                                    placeholder="أضف أي ملاحظات تود ظهورها في سجل الشهادة أو للتوجيه..."
                                                    value={data.remarks}
                                                    onChange={e => setData('remarks', e.target.value)}
                                                ></textarea>
                                            </div>

                                            <button
                                                type="submit"
                                                className="btn btn-success w-100 py-3 rounded-3 shadow hover-lift fw-bold text-uppercase mt-2"
                                                disabled={processing}
                                            >
                                                {processing ? 'جاري الحفظ...' : 'اعتماد وإصدار الشهادة نهائياً'}
                                            </button>

                                            <div className="alert alert-warning border-0 mt-4 small d-flex align-items-center rounded-3 bg-warning-subtle text-warning">
                                                <i className="fas fa-exclamation-triangle fa-lg me-3"></i>
                                                <div>بمجرد الاعتماد، سيتم توليد ملف PDF النهائي وإتاحته للتحميل من قبل الطالب.</div>
                                            </div>
                                        </form>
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
                .font-ltr { direction: ltr; }
                .cursor-pointer { cursor: pointer; }
                .hover-bg-white:hover { background-color: #fff !important; border-color: #eee !important; }
                .transition-all { transition: all 0.2s; }
                .hover-lift:hover { transform: translateY(-3px); }
            ` }} />
        </AuthenticatedLayout>
    );
}
