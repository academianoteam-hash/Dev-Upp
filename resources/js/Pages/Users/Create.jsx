import React, { useState } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function UsersCreate({ roles = [], departments = [], adminTypes = [], bookingData = null, spatieRoles = [] }) {
    const { data, setData, post, processing, errors } = useForm({
        username: bookingData?.name || '',
        email: bookingData?.email || '',
        password: '',
        nickname: bookingData?.name || '',
        phone_number: bookingData?.phone || '',
        date_of_birth: bookingData?.date_of_birth || '',
        address: '',
        is_active: true,
        spatie_roles: [],
        booking_id: bookingData?.booking_id || '',
    });

    const toggleRole = (name) => {
        setData('spatie_roles', data.spatie_roles.includes(name)
            ? data.spatie_roles.filter(r => r !== name)
            : [...data.spatie_roles, name]
        );
    };

    return (
        <AuthenticatedLayout>
            <Head title="Create User" />
            <div className="container py-4 min-vh-100">
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <div className="d-flex align-items-center mb-4 gap-3">
                            <Link href={route('users.index')} className="btn btn-outline-secondary rounded-pill px-3"><i className="fas fa-arrow-left me-1"></i> Back</Link>
                            <div>
                                <h4 className="fw-bold mb-0"><i className="fas fa-user-plus text-primary me-2"></i>Create User</h4>
                                <p className="text-muted small mb-0">Add a new user to the system</p>
                            </div>
                        </div>
                        <div className="card border-0 shadow-sm rounded-4">
                            <div className="card-body p-4">
                                {bookingData && (
                                    <div className="alert alert-info border-0 rounded-3 mb-4">
                                        <i className="fas fa-bookmark me-2"></i>
                                        Pre-filled from booking #{bookingData.booking_id}
                                    </div>
                                )}
                                <form onSubmit={e => { e.preventDefault(); post(route('users.store')); }}>
                                    <div className="row g-3">
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold">Username <span className="text-danger">*</span></label>
                                            <input type="text" className={`form-control rounded-3 ${errors.username ? 'is-invalid' : ''}`}
                                                value={data.username} onChange={e => setData('username', e.target.value)} required />
                                            {errors.username && <div className="invalid-feedback">{errors.username}</div>}
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold">Display Name (Nickname) <span className="text-danger">*</span></label>
                                            <input type="text" className={`form-control rounded-3 ${errors.nickname ? 'is-invalid' : ''}`}
                                                value={data.nickname} onChange={e => setData('nickname', e.target.value)} required />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold">Email <span className="text-danger">*</span></label>
                                            <input type="email" className={`form-control rounded-3 ${errors.email ? 'is-invalid' : ''}`}
                                                value={data.email} onChange={e => setData('email', e.target.value)} required />
                                            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold">Password <span className="text-danger">*</span></label>
                                            <input type="password" className={`form-control rounded-3 ${errors.password ? 'is-invalid' : ''}`}
                                                value={data.password} onChange={e => setData('password', e.target.value)} required minLength={8} />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold">Phone</label>
                                            <input type="text" className="form-control rounded-3" value={data.phone_number}
                                                onChange={e => setData('phone_number', e.target.value)} />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold">Date of Birth</label>
                                            <input type="date" className="form-control rounded-3" value={data.date_of_birth}
                                                onChange={e => setData('date_of_birth', e.target.value)} />
                                        </div>
                                        <div className="col-12">
                                            <label className="form-label fw-bold">Roles <span className="text-danger">*</span></label>
                                            {errors.spatie_roles && <div className="text-danger small mb-2">{errors.spatie_roles}</div>}
                                            <div className="d-flex flex-wrap gap-2">
                                                {spatieRoles.map(r => (
                                                    <label key={r.id} className={`badge px-3 py-2 rounded-pill border fw-normal ${data.spatie_roles.includes(r.name) ? 'bg-primary text-white border-primary' : 'bg-body-secondary text-body border-secondary'}`}
                                                        style={{ cursor: 'pointer' }}>
                                                        <input type="checkbox" className="d-none"
                                                            checked={data.spatie_roles.includes(r.name)}
                                                            onChange={() => toggleRole(r.name)} />
                                                        {r.name}
                                                    </label>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="col-12">
                                            <div className="form-check form-switch">
                                                <input className="form-check-input" type="checkbox" id="is_active"
                                                    checked={data.is_active} onChange={e => setData('is_active', e.target.checked)} />
                                                <label className="form-check-label fw-bold" htmlFor="is_active">Active Account</label>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="d-flex justify-content-end mt-4">
                                        <button type="submit" className="btn btn-primary rounded-pill px-5 fw-bold" disabled={processing}>
                                            <i className="fas fa-save me-2"></i>{processing ? 'Creating...' : 'Create User'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
