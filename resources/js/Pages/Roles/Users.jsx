import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function RoleUsers({ role, users }) {
    return (
        <AuthenticatedLayout>
            <Head title={`Users with role: ${role.name}`} />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                <div className="row mb-4 align-items-center">
                    <div className="col">
                        <h2 className="fw-bold text-dark mb-0">
                            <i className="fas fa-users text-primary me-2"></i>
                            Users with role: <span className="badge bg-primary ms-1 rounded-pill">{role.name}</span>
                        </h2>
                        <p className="text-muted mb-0 small">{users.total} user(s) assigned to this role</p>
                    </div>
                    <div className="col-auto d-flex gap-2">
                        <Link href={route('roles.edit', role.id)} className="btn btn-warning rounded-pill shadow-sm px-4">
                            <i className="fas fa-edit me-2"></i> Edit Role
                        </Link>
                        <Link href={route('roles.index')} className="btn btn-light border rounded-pill shadow-sm px-4">
                            <i className="fas fa-arrow-left me-2"></i> Back
                        </Link>
                    </div>
                </div>

                <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                    <div className="card-body p-0">
                        {users.data.length === 0 ? (
                            <div className="py-5 text-center text-muted">
                                <i className="fas fa-user-slash fa-3x mb-3 opacity-25"></i>
                                <p className="mb-0 fw-bold">No users assigned to this role</p>
                            </div>
                        ) : (
                            <div className="table-responsive">
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="bg-light text-muted small text-uppercase fw-semibold">
                                        <tr>
                                            <th className="px-4 py-3">User</th>
                                            <th className="px-4 py-3">Email</th>
                                            <th className="px-4 py-3">Status</th>
                                            <th className="px-4 py-3 text-end">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {users.data.map(user => (
                                            <tr key={user.id} className="border-bottom border-light">
                                                <td className="px-4 py-3">
                                                    <div className="d-flex align-items-center">
                                                        <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center fw-bold me-3"
                                                            style={{ width: '40px', height: '40px', flexShrink: 0 }}>
                                                            {user.username?.charAt(0)?.toUpperCase() || '?'}
                                                        </div>
                                                        <div>
                                                            <div className="fw-bold text-dark">{user.username}</div>
                                                            <small className="text-muted">ID: {user.id}</small>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3 text-muted">{user.email}</td>
                                                <td className="px-4 py-3">
                                                    <span className={`badge rounded-pill px-3 py-2 ${user.email_verified_at ? 'bg-success bg-opacity-10 text-success border border-success' : 'bg-secondary bg-opacity-10 text-secondary border border-secondary'}`}>
                                                        {user.email_verified_at ? 'Verified' : 'Unverified'}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 text-end">
                                                    <Link href={route('users.show', user.uuid)} className="btn btn-sm btn-light border rounded-pill px-3">
                                                        <i className="fas fa-eye text-primary me-1"></i> View
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                    {/* Pagination */}
                    {users.last_page > 1 && (
                        <div className="card-footer bg-white p-4 border-0 d-flex justify-content-center gap-2">
                            {users.links.map((link, i) => (
                                <Link
                                    key={i}
                                    href={link.url || '#'}
                                    className={`btn btn-sm rounded-pill px-3 ${link.active ? 'btn-primary' : 'btn-light border'}`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
