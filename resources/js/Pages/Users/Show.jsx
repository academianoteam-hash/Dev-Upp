import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function UsersShow({ user }) {
    const profile = user.profile || {};
    const role = user.role || {};

    return (
        <AuthenticatedLayout>
            <Head title={`User — ${user.username}`} />
            <div className="container py-4 min-vh-100">
                <div className="row justify-content-center">
                    <div className="col-lg-7">
                        <div className="d-flex align-items-center mb-4 gap-3">
                            <Link href={route('users.index')} className="btn btn-outline-secondary rounded-pill px-3"><i className="fas fa-arrow-left me-1"></i> Back</Link>
                            <div>
                                <h4 className="fw-bold mb-0"><i className="fas fa-user text-info me-2"></i>User Profile</h4>
                            </div>
                        </div>
                        <div className="card border-0 shadow-sm rounded-4">
                            <div className="card-body p-4">
                                <div className="d-flex align-items-center gap-4 mb-4">
                                    <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center fw-bold"
                                        style={{ width: 72, height: 72, fontSize: 28 }}>
                                        {(user.username || '?')[0].toUpperCase()}
                                    </div>
                                    <div>
                                        <h5 className="fw-bold mb-0">{profile.nickname || user.username}</h5>
                                        <p className="text-muted small mb-1">{user.email}</p>
                                        <span className={`badge rounded-pill ${user.is_active ? 'bg-success' : 'bg-secondary'}`}>
                                            {user.is_active ? 'Active' : 'Inactive'}
                                        </span>
                                    </div>
                                </div>
                                <div className="row g-3">
                                    {[
                                        { label: 'Role', value: role.role_name || `Role ${user.role_id}` },
                                        { label: 'Phone', value: profile.phone_number || '—' },
                                        { label: 'Date of Birth', value: profile.date_of_birth || '—' },
                                        { label: 'Address', value: profile.address || '—' },
                                        { label: 'Member Since', value: user.created_at?.slice(0, 10) || '—' },
                                    ].map((item, i) => (
                                        <div key={i} className="col-md-6">
                                            <div className="bg-body-secondary rounded-3 p-3">
                                                <p className="text-muted small fw-bold mb-1 text-uppercase">{item.label}</p>
                                                <p className="mb-0 fw-medium">{item.value}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="d-flex justify-content-end mt-4">
                                    <Link href={route('users.edit', user.uuid)} className="btn btn-warning rounded-pill px-4">
                                        <i className="fas fa-edit me-2"></i>Edit User
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
