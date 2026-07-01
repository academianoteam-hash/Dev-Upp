import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function EditRole({ role, permissions, rolePermissions }) {
    const { data, setData, put, processing, errors } = useForm({
        name: role.name,
        permissions: rolePermissions,
    });

    const togglePermission = (permName) => {
        const current = [...data.permissions];
        if (current.includes(permName)) {
            setData('permissions', current.filter(p => p !== permName));
        } else {
            setData('permissions', [...current, permName]);
        }
    };

    const selectGroupAll = (group, groupPerms) => {
        const groupNames = groupPerms.map(p => p.name);
        const allSelected = groupNames.every(n => data.permissions.includes(n));
        if (allSelected) {
            setData('permissions', data.permissions.filter(p => !groupNames.includes(p)));
        } else {
            const merged = [...new Set([...data.permissions, ...groupNames])];
            setData('permissions', merged);
        }
    };

    const submit = (e) => {
        e.preventDefault();
        put(route('roles.update', role.id));
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Edit Role: ${role.name}`} />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                <div className="row mb-4 align-items-center">
                    <div className="col">
                        <h2 className="fw-bold text-dark mb-0">
                            <i className="fas fa-shield-alt text-warning me-2"></i> Edit Role: <span className="text-warning">{role.name}</span>
                        </h2>
                        <p className="text-muted mb-0 small">Modify role name and assigned permissions</p>
                    </div>
                    <div className="col-auto">
                        <Link href={route('roles.index')} className="btn btn-light border rounded-pill shadow-sm px-4">
                            <i className="fas fa-arrow-left me-2"></i> Back to Roles
                        </Link>
                    </div>
                </div>

                <form onSubmit={submit}>
                    <div className="row g-4">
                        {/* Role Info */}
                        <div className="col-md-4">
                            <div className="card border-0 shadow-sm rounded-4 sticky-top" style={{ top: '80px' }}>
                                <div className="card-header bg-white border-0 p-4 pb-0">
                                    <h5 className="fw-bold mb-0">Role Details</h5>
                                </div>
                                <div className="card-body p-4">
                                    <div className="mb-3">
                                        <label className="form-label fw-bold small text-uppercase text-muted">Role Name *</label>
                                        <input
                                            type="text"
                                            className={`form-control rounded-3 ${errors.name ? 'is-invalid' : ''}`}
                                            value={data.name}
                                            onChange={e => setData('name', e.target.value)}
                                            required
                                        />
                                        {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                                    </div>

                                    <div className="alert alert-info border-0 rounded-3 small">
                                        <i className="fas fa-info-circle me-1"></i>
                                        <strong>{data.permissions.length}</strong> permission(s) selected
                                    </div>

                                    <button type="submit" className="btn btn-warning w-100 rounded-pill shadow fw-bold py-3" disabled={processing}>
                                        <i className="fas fa-save me-2"></i>
                                        {processing ? 'Saving...' : 'Save Changes'}
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Permissions */}
                        <div className="col-md-8">
                            <div className="card border-0 shadow-sm rounded-4">
                                <div className="card-header bg-white border-0 p-4 pb-0">
                                    <h5 className="fw-bold mb-0">Manage Permissions</h5>
                                </div>
                                <div className="card-body p-4">
                                    <div className="accordion" id="permissionsAccordion">
                                        {Object.entries(permissions).map(([group, groupPerms], idx) => {
                                            const groupNames = groupPerms.map(p => p.name);
                                            const selectedCount = groupNames.filter(n => data.permissions.includes(n)).length;
                                            const allSelected = selectedCount === groupNames.length;

                                            return (
                                                <div key={group} className="accordion-item border rounded-4 mb-2 overflow-hidden">
                                                    <h2 className="accordion-header">
                                                        <button className="accordion-button collapsed fw-bold py-3" type="button" data-bs-toggle="collapse" data-bs-target={`#group-${idx}`}>
                                                            <div className="d-flex align-items-center gap-2">
                                                                <span className="text-capitalize">{group}</span>
                                                                <span className={`badge rounded-pill ${selectedCount > 0 ? 'bg-warning text-dark' : 'bg-light text-dark border'}`}>
                                                                    {selectedCount}/{groupNames.length}
                                                                </span>
                                                            </div>
                                                        </button>
                                                    </h2>
                                                    <div id={`group-${idx}`} className={`accordion-collapse collapse ${selectedCount > 0 ? 'show' : ''}`}>
                                                        <div className="accordion-body p-3 bg-light">
                                                            <div className="d-flex justify-content-end mb-2">
                                                                <button type="button" className="btn btn-sm btn-outline-warning rounded-pill px-3" onClick={() => selectGroupAll(group, groupPerms)}>
                                                                    {allSelected ? 'Deselect All' : 'Select All'}
                                                                </button>
                                                            </div>
                                                            <div className="row g-2">
                                                                {groupPerms.map(perm => (
                                                                    <div key={perm.id} className="col-sm-6">
                                                                        <label className={`d-flex align-items-center gap-2 p-3 rounded-3 border transition ${data.permissions.includes(perm.name) ? 'bg-warning bg-opacity-10 border-warning' : 'bg-white border-light'}`} style={{ cursor: 'pointer' }}>
                                                                            <input
                                                                                type="checkbox"
                                                                                className="form-check-input"
                                                                                checked={data.permissions.includes(perm.name)}
                                                                                onChange={() => togglePermission(perm.name)}
                                                                            />
                                                                            <span className="small fw-medium">{perm.name}</span>
                                                                        </label>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `.transition { transition: all 0.2s ease; }`
            }} />
        </AuthenticatedLayout>
    );
}
