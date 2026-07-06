import React, { useState, useEffect } from 'react';
import { Head, useForm, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Swal from 'sweetalert2';

export default function SettingsIndex({ settings }) {
    const { data, setData, post, processing, errors, progress } = useForm({
        site_name: settings.site_name || 'Dev up academy',
        site_logo: null,
        site_font: settings.site_font || 'Outfit, Cairo, sans-serif',
        theme_template: settings.theme_template || 'default',
        primary_color: settings.primary_color || '#3b82f6',
        button_color: settings.button_color || '#3b82f6',
        button_hover_color: settings.button_hover_color || '#2563eb',
        bg_color_light: settings.bg_color_light || '#fdfdfd',
        bg_color_dark: settings.bg_color_dark || '#0f172a',
        text_color_light: settings.text_color_light || '#0f172a',
        text_color_dark: settings.text_color_dark || '#f8fafc',
        footer_content: settings.footer_content || '{}',
        enable_action_monitoring: settings.enable_action_monitoring ?? true,
        seo_description: settings.seo_description || '',
        seo_keywords: settings.seo_keywords || '',
    });

    const [logoPreview, setLogoPreview] = useState(settings.site_logo || '/img/dev_up_logo.png');

    // Handle Logo Change
    const handleLogoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('site_logo', file);
            setLogoPreview(URL.createObjectURL(file));
        }
    };

    // Predefined Theme Templates
    const themeTemplates = {
        default: {
            name: 'Default Clean',
            colors: {
                primary_color: '#3b82f6',
                button_color: '#3b82f6',
                button_hover_color: '#2563eb',
                bg_color_light: '#fdfdfd',
                bg_color_dark: '#0f172a',
                text_color_light: '#0f172a',
                text_color_dark: '#f8fafc'
            }
        },
        ocean: {
            name: 'Ocean Depth',
            colors: {
                primary_color: '#0ea5e9',
                button_color: '#0284c7',
                button_hover_color: '#0369a1',
                bg_color_light: '#f0f9ff',
                bg_color_dark: '#082f49',
                text_color_light: '#0c4a6e',
                text_color_dark: '#e0f2fe'
            }
        },
        sunset: {
            name: 'Sunset Orange',
            colors: {
                primary_color: '#f97316',
                button_color: '#ea580c',
                button_hover_color: '#c2410c',
                bg_color_light: '#fff7ed',
                bg_color_dark: '#431407',
                text_color_light: '#7c2d12',
                text_color_dark: '#ffedd5'
            }
        },
        monochrome: {
            name: 'Elegant Monochrome',
            colors: {
                primary_color: '#334155',
                button_color: '#1e293b',
                button_hover_color: '#0f172a',
                bg_color_light: '#f8fafc',
                bg_color_dark: '#000000',
                text_color_light: '#0f172a',
                text_color_dark: '#f8fafc'
            }
        }
    };

    const applyTemplate = (templateKey) => {
        const template = themeTemplates[templateKey];
        if (!template) return;

        setData(data => ({
            ...data,
            theme_template: templateKey,
            ...template.colors
        }));

        // Live Preview on current page by overriding CSS variables
        Object.entries(template.colors).forEach(([key, value]) => {
            let cssKey = '';
            if (key === 'primary_color') cssKey = '--app-primary-color';
            if (key === 'button_hover_color') cssKey = '--app-btn-hover-color';
            if (key === 'bg_color_light') cssKey = '--app-bg-body-secondary';
            if (key === 'text_color_light') cssKey = '--app-text-light';
            if (key === 'bg_color_dark') cssKey = '--app-bg-dark';
            if (key === 'text_color_dark') cssKey = '--app-text-body';
            if (cssKey) document.documentElement.style.setProperty(cssKey, value);
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('settings.update'), {
            preserveScroll: true,
            forceFormData: true, // required for file upload
            onSuccess: () => {
                Swal.fire({
                    title: 'Success!',
                    text: 'Global theme & settings updated successfully.',
                    icon: 'success',
                    confirmButtonColor: data.primary_color
                }).then(() => {
                    // Force a full reload to apply theme everywhere including layout components
                    window.location.reload();
                });
            }
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Theme & Settings" />

            <div className="container-fluid py-4 min-vh-100">
                <div className="d-flex align-items-center mb-4">
                    <div className="bg-primary text-white p-3 rounded-4 shadow-sm me-3">
                        <i className="fas fa-paint-roller fs-4"></i>
                    </div>
                    <div>
                        <h4 className="fw-bold mb-1">Global Theme & Settings</h4>
                        <p className="text-muted small mb-0">Customize your academy's brand, colors, and core behavior.</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="row g-4">
                        {/* Left Column: Identity & Typography */}
                        <div className="col-xl-4 col-lg-5">

                            {/* Brand Identity */}
                            <div className="card border-0 shadow-sm rounded-4 mb-4">
                                <div className="card-header bg-transparent border-0 pt-4 pb-2 px-4">
                                    <h5 className="fw-bold mb-0 text-body"><i className="fas fa-id-card text-primary me-2"></i>Brand Identity</h5>
                                </div>
                                <div className="card-body p-4">

                                    <div className="mb-4 text-center">
                                        <div className="position-relative d-inline-block p-1 rounded-circle border shadow-sm mb-3" style={{ width: '120px', height: '120px' }}>
                                            <img src={logoPreview} alt="Logo Preview" className="img-fluid rounded-circle" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                                            <label htmlFor="site_logo" className="position-absolute bottom-0 end-0 bg-primary text-white rounded-circle p-2 shadow cursor-pointer border border-2 border-white" style={{ cursor: 'pointer', transform: 'translate(10%, 10%)' }}>
                                                <i className="fas fa-camera small"></i>
                                                <input type="file" id="site_logo" className="d-none" accept="image/*" onChange={handleLogoChange} />
                                            </label>
                                        </div>
                                        {progress && (
                                            <div className="progress mx-auto" style={{ height: '5px', width: '60%' }}>
                                                <div className="progress-bar bg-primary" style={{ width: `${progress.percentage}%` }}></div>
                                            </div>
                                        )}
                                        {errors.site_logo && <div className="text-danger small mt-2">{errors.site_logo}</div>}
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label fw-bold text-muted small text-uppercase">Academy Name <span className="text-danger">*</span></label>
                                        <input
                                            type="text"
                                            className={`form-control form-control-lg bg-body-secondary border-0 ${errors.site_name ? 'is-invalid' : ''}`}
                                            value={data.site_name}
                                            onChange={e => setData('site_name', e.target.value)}
                                            required
                                        />
                                        {errors.site_name && <div className="invalid-feedback">{errors.site_name}</div>}
                                    </div>

                                    <div className="mb-2">
                                        <label className="form-label fw-bold text-muted small text-uppercase">Primary Font Family</label>
                                        <select
                                            className="form-select form-select-lg bg-body-secondary border-0"
                                            value={data.site_font}
                                            onChange={e => {
                                                setData('site_font', e.target.value);
                                                document.documentElement.style.setProperty('--app-font-family', e.target.value);
                                            }}
                                        >
                                            <option value="'Outfit', 'Cairo', sans-serif">Outfit & Cairo (Modern)</option>
                                            <option value="'Inter', 'Tajawal', sans-serif">Inter & Tajawal (Corporate)</option>
                                            <option value="'Roboto', 'Almarai', sans-serif">Roboto & Almarai (Clean)</option>
                                            <option value="'Poppins', 'Readex Pro', sans-serif">Poppins (Playful/Bold)</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* System Behavior */}
                            <div className="card border-0 shadow-sm rounded-4">
                                <div className="card-header bg-transparent border-0 pt-4 pb-2 px-4">
                                    <h5 className="fw-bold mb-0 text-body"><i className="fas fa-cogs text-secondary me-2"></i>System Behavior</h5>
                                </div>
                                <div className="card-body p-4">
                                    <div className="form-check form-switch d-flex align-items-center px-0 mb-0">
                                        <div className="flex-grow-1">
                                            <label className="form-check-label fw-bold d-block mb-1" htmlFor="enable_action_monitoring" style={{ cursor: 'pointer' }}>
                                                Action Monitoring
                                            </label>
                                            <div className="text-muted small lh-sm">Track creations, updates, and deletions across the application.</div>
                                        </div>
                                        <div>
                                            <input
                                                className="form-check-input ms-2"
                                                type="checkbox"
                                                id="enable_action_monitoring"
                                                checked={data.enable_action_monitoring}
                                                onChange={e => setData('enable_action_monitoring', e.target.checked)}
                                                style={{ width: '40px', height: '22px', cursor: 'pointer' }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* SEO & Social Sharing Settings */}
                            <div className="card border-0 shadow-sm rounded-4 mb-4">
                                <div className="card-header bg-transparent border-0 pt-4 pb-2 px-4">
                                    <h5 className="fw-bold mb-0 text-body"><i className="fas fa-globe text-primary me-2"></i>SEO & Social Sharing</h5>
                                </div>
                                <div className="card-body p-4">
                                    <div className="mb-3">
                                        <label className="form-label fw-bold text-muted small text-uppercase">Website Description (SEO)</label>
                                        <textarea
                                            className={`form-control bg-body-secondary border-0 ${errors.seo_description ? 'is-invalid' : ''}`}
                                            rows="3"
                                            placeholder="A short description that appears when sharing the link on WhatsApp, Facebook, etc."
                                            value={data.seo_description}
                                            onChange={e => setData('seo_description', e.target.value)}
                                        ></textarea>
                                        {errors.seo_description && <div className="invalid-feedback">{errors.seo_description}</div>}
                                    </div>

                                    <div className="mb-2">
                                        <label className="form-label fw-bold text-muted small text-uppercase">Keywords</label>
                                        <input
                                            type="text"
                                            className={`form-control bg-body-secondary border-0 ${errors.seo_keywords ? 'is-invalid' : ''}`}
                                            placeholder="education, academy, learning, etc."
                                            value={data.seo_keywords}
                                            onChange={e => setData('seo_keywords', e.target.value)}
                                        />
                                        {errors.seo_keywords && <div className="invalid-feedback">{errors.seo_keywords}</div>}
                                    </div>
                                    <div className="alert alert-secondary border text-muted small mt-3 mb-0">
                                        <i className="fas fa-info-circle me-1"></i> The site logo above will automatically be used as the preview image for social media links.
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Colors & Templates */}
                        <div className="col-xl-8 col-lg-7">
                            <div className="card border-0 shadow-sm rounded-4 h-100">
                                <div className="card-header bg-transparent border-0 pt-4 pb-0 px-4">
                                    <h5 className="fw-bold mb-0 text-body"><i className="fas fa-palette text-info me-2"></i>Theme Crafting</h5>
                                </div>
                                <div className="card-body p-4">

                                    {/* Predefined Templates */}
                                    <h6 className="fw-bold text-muted small text-uppercase mb-3">Quick Presets</h6>
                                    <div className="row g-3 mb-5">
                                        {Object.entries(themeTemplates).map(([key, template]) => (
                                            <div className="col-sm-6 col-md-3" key={key}>
                                                <div
                                                    className={`p-3 rounded-4 border text-center cursor-pointer transition-all ${data.theme_template === key ? 'border-primary shadow-sm bg-primary bg-opacity-10' : 'hover-bg-body-secondary'}`}
                                                    onClick={() => applyTemplate(key)}
                                                    style={{ cursor: 'pointer' }}
                                                >
                                                    <div className="d-flex justify-content-center gap-1 mb-2">
                                                        <div className="rounded-circle" style={{ width: '20px', height: '20px', background: template.colors.primary_color }}></div>
                                                        <div className="rounded-circle" style={{ width: '20px', height: '20px', background: template.colors.bg_color_light }}></div>
                                                        <div className="rounded-circle" style={{ width: '20px', height: '20px', background: template.colors.bg_color_dark }}></div>
                                                    </div>
                                                    <div className="fw-bold small">{template.name}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <h6 className="fw-bold text-muted small text-uppercase mb-3">Custom Color Palette</h6>
                                    <div className="row g-4">

                                        {/* Core Brand Colors */}
                                        <div className="col-md-4">
                                            <label className="form-label fw-bold small">Primary Highlight</label>
                                            <div className="d-flex align-items-center gap-2 p-2 rounded-3 border bg-body-secondary">
                                                <input type="color" className="form-control form-control-color border-0 p-0 bg-transparent" value={data.primary_color} onChange={e => { setData('primary_color', e.target.value); document.documentElement.style.setProperty('--app-primary-color', e.target.value); }} title="Choose color" />
                                                <input type="text" className="form-control border-0 bg-transparent shadow-none px-1" value={data.primary_color} onChange={e => setData('primary_color', e.target.value)} />
                                            </div>
                                        </div>
                                        <div className="col-md-4">
                                            <label className="form-label fw-bold small">Button Base</label>
                                            <div className="d-flex align-items-center gap-2 p-2 rounded-3 border bg-body-secondary">
                                                <input type="color" className="form-control form-control-color border-0 p-0 bg-transparent" value={data.button_color} onChange={e => setData('button_color', e.target.value)} />
                                                <input type="text" className="form-control border-0 bg-transparent shadow-none px-1" value={data.button_color} onChange={e => setData('button_color', e.target.value)} />
                                            </div>
                                        </div>
                                        <div className="col-md-4">
                                            <label className="form-label fw-bold small">Button Hover</label>
                                            <div className="d-flex align-items-center gap-2 p-2 rounded-3 border bg-body-secondary">
                                                <input type="color" className="form-control form-control-color border-0 p-0 bg-transparent" value={data.button_hover_color} onChange={e => { setData('button_hover_color', e.target.value); document.documentElement.style.setProperty('--app-btn-hover-color', e.target.value); }} />
                                                <input type="text" className="form-control border-0 bg-transparent shadow-none px-1" value={data.button_hover_color} onChange={e => setData('button_hover_color', e.target.value)} />
                                            </div>
                                        </div>

                                        {/* Light Mode */}
                                        <div className="col-12 mt-4"><hr className="my-1 border-light" /></div>

                                        <div className="col-md-6">
                                            <label className="form-label fw-bold small"><i className="fas fa-sun text-warning me-2"></i>Light Mode Background</label>
                                            <div className="d-flex align-items-center gap-2 p-2 rounded-3 border bg-body-secondary">
                                                <input type="color" className="form-control form-control-color border-0 p-0 bg-transparent" value={data.bg_color_light} onChange={e => { setData('bg_color_light', e.target.value); document.documentElement.style.setProperty('--app-bg-body-secondary', e.target.value); }} />
                                                <input type="text" className="form-control border-0 bg-transparent shadow-none px-1" value={data.bg_color_light} onChange={e => setData('bg_color_light', e.target.value)} />
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold small"><i className="fas fa-sun text-warning me-2"></i>Light Mode Text</label>
                                            <div className="d-flex align-items-center gap-2 p-2 rounded-3 border bg-body-secondary">
                                                <input type="color" className="form-control form-control-color border-0 p-0 bg-transparent" value={data.text_color_light} onChange={e => { setData('text_color_light', e.target.value); document.documentElement.style.setProperty('--app-text-light', e.target.value); }} />
                                                <input type="text" className="form-control border-0 bg-transparent shadow-none px-1" value={data.text_color_light} onChange={e => setData('text_color_light', e.target.value)} />
                                            </div>
                                        </div>

                                        {/* Dark Mode */}
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold small"><i className="fas fa-moon text-indigo-900 me-2" style={{ color: '#312e81' }}></i>Dark Mode Background</label>
                                            <div className="d-flex align-items-center gap-2 p-2 rounded-3 border bg-dark text-white">
                                                <input type="color" className="form-control form-control-color border-0 p-0 bg-transparent" value={data.bg_color_dark} onChange={e => { setData('bg_color_dark', e.target.value); document.documentElement.style.setProperty('--app-bg-dark', e.target.value); }} />
                                                <input type="text" className="form-control border-0 bg-transparent shadow-none px-1 text-white" value={data.bg_color_dark} onChange={e => setData('bg_color_dark', e.target.value)} />
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold small"><i className="fas fa-moon text-indigo-900 me-2" style={{ color: '#312e81' }}></i>Dark Mode Text</label>
                                            <div className="d-flex align-items-center gap-2 p-2 rounded-3 border bg-dark text-white">
                                                <input type="color" className="form-control form-control-color border-0 p-0 bg-transparent" value={data.text_color_dark} onChange={e => { setData('text_color_dark', e.target.value); document.documentElement.style.setProperty('--app-text-body', e.target.value); }} />
                                                <input type="text" className="form-control border-0 bg-transparent shadow-none px-1 text-white" value={data.text_color_dark} onChange={e => setData('text_color_dark', e.target.value)} />
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>

                        {/* Footer Configuration Section */}
                        <div className="row mt-4 mb-5 pb-5">
                            <div className="col-12">
                                <div className="card border-0 shadow-sm rounded-4">
                                    <div className="card-header bg-transparent border-0 pt-4 pb-0 px-4">
                                        <h5 className="fw-bold mb-0 text-body"><i className="fas fa-shoe-prints text-success me-2"></i>Footer Configuration</h5>
                                    </div>
                                    <div className="card-body p-4">
                                        <div className="row g-4">

                                            <div className="col-lg-6">
                                                <label className="form-label fw-bold text-muted small text-uppercase">About Section Text</label>
                                                <textarea
                                                    className="form-control bg-body-secondary border-0 rounded-3"
                                                    rows="3"
                                                    value={JSON.parse(data.footer_content || '{}').about_text || 'نحن هنا لنصنع قادة التكنولوجيا للمستقبل من خلال تعليم ممتع واحترافي.'}
                                                    onChange={(e) => {
                                                        const footer = JSON.parse(data.footer_content || '{}');
                                                        footer.about_text = e.target.value;
                                                        setData('footer_content', JSON.stringify(footer));
                                                    }}
                                                ></textarea>
                                            </div>

                                            <div className="col-lg-6">
                                                <label className="form-label fw-bold text-muted small text-uppercase">Contact Info string</label>
                                                <div className="d-flex flex-column gap-2">
                                                    <input type="text" className="form-control bg-body-secondary border-0" placeholder="Address (e.g. العاشر من رمضان، مصر)"
                                                        value={JSON.parse(data.footer_content || '{}').address || 'العاشر من رمضان، مصر'}
                                                        onChange={(e) => {
                                                            const footer = JSON.parse(data.footer_content || '{}');
                                                            footer.address = e.target.value;
                                                            setData('footer_content', JSON.stringify(footer));
                                                        }}
                                                    />
                                                    <input type="text" className="form-control bg-body-secondary border-0" placeholder="Phone (e.g. +20 1012822817)"
                                                        value={JSON.parse(data.footer_content || '{}').phone || '+20 1012822817'}
                                                        onChange={(e) => {
                                                            const footer = JSON.parse(data.footer_content || '{}');
                                                            footer.phone = e.target.value;
                                                            setData('footer_content', JSON.stringify(footer));
                                                        }}
                                                    />
                                                    <input type="text" className="form-control bg-body-secondary border-0" placeholder="Email (e.g. info@ict-academmy.com)"
                                                        value={JSON.parse(data.footer_content || '{}').email || 'info@ict-academmy.com'}
                                                        onChange={(e) => {
                                                            const footer = JSON.parse(data.footer_content || '{}');
                                                            footer.email = e.target.value;
                                                            setData('footer_content', JSON.stringify(footer));
                                                        }}
                                                    />
                                                </div>
                                            </div>

                                            <div className="col-12 mt-4"><hr className="my-1 border-light" /></div>

                                            <div className="col-lg-12">
                                                <label className="form-label fw-bold text-muted small text-uppercase">Social Media Links</label>
                                                <div className="row g-2">
                                                    <div className="col-md-3">
                                                        <div className="input-group">
                                                            <span className="input-group-text bg-body-secondary border-0"><i className="fab fa-facebook-f text-primary"></i></span>
                                                            <input type="url" className="form-control bg-body-secondary border-0" placeholder="Facebook URL"
                                                                value={JSON.parse(data.footer_content || '{}').social_facebook || 'https://www.facebook.com/ict.academmy'}
                                                                onChange={(e) => { const f = JSON.parse(data.footer_content || '{}'); f.social_facebook = e.target.value; setData('footer_content', JSON.stringify(f)); }}
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="col-md-3">
                                                        <div className="input-group">
                                                            <span className="input-group-text bg-body-secondary border-0"><i className="fab fa-instagram text-danger"></i></span>
                                                            <input type="url" className="form-control bg-body-secondary border-0" placeholder="Instagram URL"
                                                                value={JSON.parse(data.footer_content || '{}').social_instagram || 'https://www.instagram.com/ict_academmy/'}
                                                                onChange={(e) => { const f = JSON.parse(data.footer_content || '{}'); f.social_instagram = e.target.value; setData('footer_content', JSON.stringify(f)); }}
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="col-md-3">
                                                        <div className="input-group">
                                                            <span className="input-group-text bg-body-secondary border-0"><i className="fab fa-tiktok text-body"></i></span>
                                                            <input type="url" className="form-control bg-body-secondary border-0" placeholder="TikTok URL"
                                                                value={JSON.parse(data.footer_content || '{}').social_tiktok || 'https://www.tiktok.com/@ict_academmy'}
                                                                onChange={(e) => { const f = JSON.parse(data.footer_content || '{}'); f.social_tiktok = e.target.value; setData('footer_content', JSON.stringify(f)); }}
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="col-md-3">
                                                        <div className="input-group">
                                                            <span className="input-group-text bg-body-secondary border-0"><i className="fab fa-whatsapp text-success"></i></span>
                                                            <input type="url" className="form-control bg-body-secondary border-0" placeholder="WhatsApp URL"
                                                                value={JSON.parse(data.footer_content || '{}').social_whatsapp || 'https://wa.me/+201012822817'}
                                                                onChange={(e) => { const f = JSON.parse(data.footer_content || '{}'); f.social_whatsapp = e.target.value; setData('footer_content', JSON.stringify(f)); }}
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div> {/* End of row g-4 */}

                    {/* Fixed Bottom Save Bar */}
                    <div className="position-fixed bottom-0 end-0 border-top w-100 bg-white shadow-lg p-3 d-flex justify-content-end align-items-center gap-3" style={{ zIndex: 1040, background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)' }}>
                        <span className="text-muted small d-none d-md-inline">Changes will be visible to all users immediately after saving.</span>
                        <button
                            type="submit"
                            className="btn text-white rounded-pill px-5 py-2 fw-bold shadow-sm"
                            disabled={processing}
                            style={{ backgroundColor: data.primary_color, border: 'none' }}
                        >
                            <i className="fas fa-magic me-2"></i>{processing ? 'Applying Magic...' : 'Apply Premium Theme'}
                        </button>
                    </div>
                </form>
            </div>

            <style>{`
                .hover-bg-body-secondary:hover { background-color: #f8fafc; border-color: #cbd5e1 !important; }
                .transition-all { transition: all 0.3s ease; }
            `}</style>
        </AuthenticatedLayout>
    );
}
