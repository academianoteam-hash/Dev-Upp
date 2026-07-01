import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function PermissionsEdit({ user, permissions }) {
    const userPermIds = (user.permissions || []).map(p => p.id);

    const { data, setData, put, processing, recentlySuccessful } = useForm({
        permissions: userPermIds,
    });

    const toggle = (id) => {
        setData('permissions',
            data.permissions.includes(id)
                ? data.permissions.filter(p => p !== id)
                : [...data.permissions, id]
        );
    };

    const submit = (e) => {
        e.preventDefault();
        put(route('admin.permissions.update', user.uuid));
    };

    // Group by category (use first word of name or 'General')
    const grouped = (permissions || []).reduce((acc, p) => {
        const cat = p.name?.split('_')[0] || 'General';
        (acc[cat] = acc[cat] || []).push(p);
        return acc;
    }, {});

    return (
        <AuthenticatedLayout>
            <Head title={`Permissions — ${user.username || user.name}`} />
            <div className="container py-4 min-vh-100 bg-light">
                <div className="row">
                    <div className="col-lg-8 mx-auto">
                        <div className="d-flex align-items-center justify-content-between mb-4">
                            <div>
                                <h4 className="fw-bold mb-0">
                                    <i className="fas fa-key text-warning me-2"></i>
                                    Permissions for {user.username || user.name}
                                </h4>
                                <p className="text-muted small mb-0">{user.email}</p>
                            </div>
                            <Link href={route('admin.permissions.index')} className="btn btn-light border rounded-pill px-3">
                                <i className="fas fa-arrow-left me-1"></i> Back
                            </Link>
                        </div>

                        {recentlySuccessful && (
                            <div className="alert alert-success border-0 rounded-3 mb-4">
                                <i className="fas fa-check-circle me-2"></i> Permissions updated successfully!
                            </div>
                        )}

                        <form onSubmit={submit}>
                            {Object.entries(grouped).map(([cat, perms]) => (
                                <div key={cat} className="card border-0 shadow-sm rounded-4 mb-3">
                                    <div className="card-header bg-white border-0 pt-3 pb-0 px-4">
                                        <h6 className="fw-bold text-uppercase text-muted small mb-0">
                                            {cat}
                                        </h6>
                                    </div>
                                    <div className="card-body px-4 pb-3 pt-2">
                                        <div className="row g-2">
                                            {perms.map(p => (
                                                <div key={p.id} className="col-sm-6">
                                                    <label className={`p-3 rounded-3 border d-flex align-items-center gap-2 ${data.permissions.includes(p.id) ? 'bg-primary bg-opacity-10 border-primary' : 'bg-white'}`}
                                                        style={{ cursor: 'pointer' }}>
                                                        <input type="checkbox"
                                                            className="form-check-input flex-shrink-0"
                                                            checked={data.permissions.includes(p.id)}
                                                            onChange={() => toggle(p.id)} />
                                                        <div>
                                                            <span className="fw-medium small d-block">{p.display_name || p.name}</span>
                                                            {p.description && <span className="text-muted" style={{ fontSize: '0.72rem' }}>{p.description}</span>}
                                                        </div>
                                                    </label>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}

                            <div className="d-flex justify-content-between mt-4">
                                <button type="button" className="btn btn-light border rounded-pill px-4"
                                    onClick={() => setData('permissions', [])}>
                                    Clear All
                                </button>
                                <button type="submit" className="btn btn-primary rounded-pill px-5 fw-bold shadow" disabled={processing}>
                                    <i className="fas fa-save me-2"></i>
                                    {processing ? 'Saving...' : 'Save Permissions'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
