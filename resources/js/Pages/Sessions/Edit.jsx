import React from 'react';
import { useForm, Link, Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Edit({ group: initialGroup, session }) {
    // Robustness: if group prop is missing, try to get it from session
    const group = initialGroup || session?.group || {};

    const { data, setData, put, processing, errors } = useForm({
        topic: session?.topic || '',
        session_date: '', // Initialize empty then sync
        start_time: session?.start_time || '',
        end_time: session?.end_time || '',
        notes: session?.notes || '',
        requires_proximity: session?.requires_proximity ?? true,
    });

    // Extract YYYY-MM-DD from session_date (ISO or simple date string)
    React.useEffect(() => {
        if (session?.session_date) {
            const dateStr = session.session_date.includes('T')
                ? session.session_date.split('T')[0]
                : session.session_date;
            setData('session_date', dateStr);
        }
    }, [session]);

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('sessions.update', session?.uuid ?? session?.session_id));
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Edit Session #${session?.session_id || ''}`} />

            <div className="container-fluid py-4 theme-bg-main min-vh-100">
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        {/* Header */}
                        <div className="d-flex align-items-center mb-4 text-rtl">
                            <Link href={route('groups.show', group?.uuid ?? group?.group_id)} className="btn theme-card rounded-circle shadow-sm ms-3 p-2 theme-text-main border theme-border">
                                <i className="fas fa-arrow-right fa-lg"></i>
                            </Link>
                            <div>
                                <h2 className="fw-bold theme-text-main mb-1">تعديل بيانات المحاضرة</h2>
                                <p className="text-muted small mb-0">المجموعة: <span className="theme-text-main">{group?.group_name || '...'}</span> | محاضرة #<span className="theme-text-main">{session?.session_id || '...'}</span></p>
                            </div>
                        </div>

                        {/* Form Card */}
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden text-rtl theme-card">
                            <div className="card-body p-4 p-md-5">
                                <form onSubmit={handleSubmit}>
                                    <div className="row g-4">
                                        <div className="col-md-12">
                                            <label className="form-label fw-bold theme-text-main small text-uppercase">عنوان المحاضرة (Topic)</label>
                                            <input
                                                type="text"
                                                className={`form-control theme-badge-bg border-0 py-3 px-4 rounded-3 shadow-none theme-text-main ${errors.topic ? 'is-invalid' : ''}`}
                                                placeholder="مثال: مقدمة في البرمجة"
                                                value={data.topic}
                                                onChange={e => setData('topic', e.target.value)}
                                                required
                                            />
                                            {errors.topic && <div className="invalid-feedback">{errors.topic}</div>}
                                        </div>

                                        <div className="col-md-12">
                                            <label className="form-label fw-bold theme-text-main small text-uppercase">تاريخ المحاضرة</label>
                                            <input
                                                type="date"
                                                className={`form-control theme-badge-bg border-0 py-3 px-4 rounded-3 shadow-none theme-text-main ${errors.session_date ? 'is-invalid' : ''}`}
                                                value={data.session_date}
                                                onChange={e => setData('session_date', e.target.value)}
                                                required
                                            />
                                            {errors.session_date && <div className="invalid-feedback">{errors.session_date}</div>}
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label fw-bold theme-text-main small text-uppercase">وقت البدء</label>
                                            <input
                                                type="time"
                                                className={`form-control theme-badge-bg border-0 py-3 px-4 rounded-3 shadow-none theme-text-main ${errors.start_time ? 'is-invalid' : ''}`}
                                                value={data.start_time}
                                                onChange={e => setData('start_time', e.target.value)}
                                                required
                                            />
                                            {errors.start_time && <div className="invalid-feedback">{errors.start_time}</div>}
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label fw-bold theme-text-main small text-uppercase">وقت الانتهاء</label>
                                            <input
                                                type="time"
                                                className={`form-control theme-badge-bg border-0 py-3 px-4 rounded-3 shadow-none theme-text-main ${errors.end_time ? 'is-invalid' : ''}`}
                                                value={data.end_time}
                                                onChange={e => setData('end_time', e.target.value)}
                                                required
                                            />
                                            {errors.end_time && <div className="invalid-feedback">{errors.end_time}</div>}
                                        </div>

                                        <div className="col-12">
                                            <label className="form-label fw-bold theme-text-main small text-uppercase">ملاحظات المحاضرة</label>
                                            <textarea
                                                className={`form-control theme-badge-bg border-0 py-3 px-4 rounded-3 shadow-none theme-text-main ${errors.notes ? 'is-invalid' : ''}`}
                                                rows="4"
                                                placeholder="أضف أي ملاحظات أو عناوين تم شرحها في المحاضرة..."
                                                value={data.notes}
                                                onChange={e => setData('notes', e.target.value)}
                                            ></textarea>
                                            {errors.notes && <div className="invalid-feedback">{errors.notes}</div>}
                                        </div>

                                        <div className="col-12 mt-4">
                                            <div className="form-check form-switch p-3 theme-badge-bg rounded-3 border-0">
                                                <input
                                                    className="form-check-input ms-0 me-3 mt-1"
                                                    style={{ float: 'right', marginLeft: '1rem' }}
                                                    type="checkbox"
                                                    role="switch"
                                                    id="requiresProximitySwitchEdit"
                                                    checked={data.requires_proximity}
                                                    onChange={e => setData('requires_proximity', e.target.checked)}
                                                />
                                                <div style={{ marginRight: '3.5rem' }}>
                                                    <label className="form-check-label fw-bold theme-text-main d-block" htmlFor="requiresProximitySwitchEdit">
                                                        تفعيل الحضور الجغرافي (WiFi Proximity)
                                                    </label>
                                                    <small className="text-muted d-block mt-1">
                                                        عند تفعيل هذا الخيار، سيتمكن الطلاب المتواجدين معك على نفس شبكة الواي فاي فقط من تسجيل الحضور تلقائياً.
                                                    </small>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="col-12 mt-5">
                                            <button
                                                type="submit"
                                                className="btn btn-primary w-100 py-3 rounded-3 shadow hover-lift fw-bold text-uppercase"
                                                disabled={processing}
                                            >
                                                {processing ? 'جاري الحفظ...' : 'حفظ التغييرات'}
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
                <style dangerouslySetInnerHTML={{
                    __html: `
                    :root {
                        --bg-main: #f8fafc;
                        --text-main: #1e293b;
                        --card-bg: #ffffff;
                        --border-color: #e2e8f0;
                        --badge-bg: #f1f5f9;
                    }

                    [data-bs-theme='dark'] {
                        --bg-main: #0f172a;
                        --text-main: #f1f5f9;
                        --card-bg: #1e293b;
                        --border-color: #334155;
                        --badge-bg: #2d3748;
                    }

                    .theme-card { background-color: var(--card-bg) !important; color: var(--text-main) !important; }
                    .theme-text-main { color: var(--text-main) !important; }
                    .theme-border { border-color: var(--border-color) !important; }
                    .theme-badge-bg { background-color: var(--bg-main) !important; }
                    .theme-bg-main { background-color: var(--bg-main) !important; }
                    .text-rtl { direction: rtl; }
                    .hover-lift { transition: transform 0.2s; }
                    .hover-lift:hover { transform: translateY(-2px); }
                ` }} />
            </div>
        </AuthenticatedLayout>
    );
}
