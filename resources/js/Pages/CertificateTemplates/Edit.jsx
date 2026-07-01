import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function CertificateTemplatesEdit({ template }) {
    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        name: template.name || '',
        html: template.html || '',
        font_style: template.font_style || 'Arial, sans-serif',
        text_color: template.text_color || '#000000',
        is_active: template.is_active,
        blade_view: template.blade_view || 'certificates.templates.individual',
        background_image: null,
        signature_image: null,
        seal_image: null,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('certificate_templates.update', template.template_id), {
            forceFormData: true,
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Edit Template - ${template.name}`} />
            <div className="container py-4">
                <div className="d-flex align-items-center mb-4 gap-3">
                    <Link href={route('certificate_templates.index')} className="btn btn-light border rounded-pill px-3">
                        <i className="fas fa-arrow-left me-1"></i> Back
                    </Link>
                    <h4 className="fw-bold mb-0">Edit Certificate Template</h4>
                </div>

                <div className="card border-0 shadow-sm rounded-4 p-4">
                    <form onSubmit={handleSubmit}>
                        <div className="row g-4">
                            <div className="col-md-6">
                                <label className="form-label small fw-bold text-uppercase">Template Name</label>
                                <input
                                    type="text"
                                    className={`form-control rounded-3 ${errors.name ? 'is-invalid' : ''}`}
                                    value={data.name}
                                    onChange={e => setData('name', e.target.value)}
                                    placeholder="e.g. Standard Achievement Certificate"
                                />
                                {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                            </div>

                            <div className="col-md-6">
                                <label className="form-label small fw-bold text-uppercase">Blade View (Optional)</label>
                                <input
                                    type="text"
                                    className={`form-control rounded-3 ${errors.blade_view ? 'is-invalid' : ''}`}
                                    value={data.blade_view}
                                    onChange={e => setData('blade_view', e.target.value)}
                                />
                                {errors.blade_view && <div className="invalid-feedback">{errors.blade_view}</div>}
                            </div>

                            <div className="col-md-4">
                                <label className="form-label small fw-bold text-uppercase">Background Image</label>
                                {template.background_image && (
                                    <div className="mb-2"><small className="text-muted">Current: {template.background_image.split('/').pop()}</small></div>
                                )}
                                <input
                                    type="file"
                                    className={`form-control rounded-3 ${errors.background_image ? 'is-invalid' : ''}`}
                                    onChange={e => setData('background_image', e.target.files[0])}
                                />
                                {errors.background_image && <div className="invalid-feedback">{errors.background_image}</div>}
                            </div>

                            <div className="col-md-4">
                                <label className="form-label small fw-bold text-uppercase">Signature Image</label>
                                {template.signature_image && (
                                    <div className="mb-2"><small className="text-muted">Current: {template.signature_image.split('/').pop()}</small></div>
                                )}
                                <input
                                    type="file"
                                    className={`form-control rounded-3 ${errors.signature_image ? 'is-invalid' : ''}`}
                                    onChange={e => setData('signature_image', e.target.files[0])}
                                />
                                {errors.signature_image && <div className="invalid-feedback">{errors.signature_image}</div>}
                            </div>

                            <div className="col-md-4">
                                <label className="form-label small fw-bold text-uppercase">Seal Image</label>
                                {template.seal_image && (
                                    <div className="mb-2"><small className="text-muted">Current: {template.seal_image.split('/').pop()}</small></div>
                                )}
                                <input
                                    type="file"
                                    className={`form-control rounded-3 ${errors.seal_image ? 'is-invalid' : ''}`}
                                    onChange={e => setData('seal_image', e.target.files[0])}
                                />
                                {errors.seal_image && <div className="invalid-feedback">{errors.seal_image}</div>}
                            </div>

                            <div className="col-md-6">
                                <label className="form-label small fw-bold text-uppercase">Font Style</label>
                                <select
                                    className="form-select rounded-3"
                                    value={data.font_style}
                                    onChange={e => setData('font_style', e.target.value)}
                                >
                                    <option value="Arial, sans-serif">Arial</option>
                                    <option value="'Times New Roman', serif">Times New Roman</option>
                                    <option value="'Courier New', monospace">Courier New</option>
                                    <option value="Georgia, serif">Georgia</option>
                                </select>
                            </div>

                            <div className="col-md-6">
                                <label className="form-label small fw-bold text-uppercase">Text Color</label>
                                <input
                                    type="color"
                                    className="form-control form-control-color rounded-3 w-100"
                                    value={data.text_color}
                                    onChange={e => setData('text_color', e.target.value)}
                                />
                            </div>

                            <div className="col-12">
                                <label className="form-label small fw-bold text-uppercase">HTML Content (Placeholders: [STUDENT_NAME], [COURSE_NAME], etc.)</label>
                                <textarea
                                    className={`form-control rounded-3 ${errors.html ? 'is-invalid' : ''}`}
                                    rows="10"
                                    value={data.html}
                                    onChange={e => setData('html', e.target.value)}
                                ></textarea>
                                {errors.html && <div className="invalid-feedback">{errors.html}</div>}
                            </div>

                            <div className="col-12">
                                <div className="form-check form-switch">
                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        id="is_active"
                                        checked={data.is_active}
                                        onChange={e => setData('is_active', e.target.checked)}
                                    />
                                    <label className="form-check-label" htmlFor="is_active">Active Template</label>
                                </div>
                            </div>

                            <div className="col-12 pt-1 pb-1">
                                <div className="alert alert-info border-0 rounded-4 smaller">
                                    <i className="fas fa-info-circle me-2"></i> File inputs only need to be populated if you wish to <strong>replace</strong> the existing images.
                                </div>
                            </div>

                            <div className="col-12 pt-3">
                                <button
                                    type="submit"
                                    className="btn btn-primary rounded-pill px-5 shadow-sm"
                                    disabled={processing}
                                >
                                    {processing ? 'Updating...' : 'Update Template'}
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
