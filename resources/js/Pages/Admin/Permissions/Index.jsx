import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function PermissionsIndex({ users }) {
    const userList = users?.data || [];
    const links = users?.links || [];

    return (
        <AuthenticatedLayout>
            <Head title="Admin Permissions" />
            <div className="container-fluid py-4 min-vh-100 bg-light">
                <div className="d-flex align-items-center justify-content-between mb-4">
                    <div>
                        <h2 className="fw-bold mb-0"><i className="fas fa-shield-alt text-primary me-2"></i>Admin Permissions</h2>
                        <p className="text-muted small mb-0">Manage granular admin permissions per user</p>
                    </div>
                </div>

                <div className="card border-0 shadow-sm rounded-4">
                    <div className="card-body p-0 table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="bg-light text-muted small text-uppercase fw-semibold">
                                <tr>
                                    <th className="px-4 py-3">User</th>
                                    <th className="px-4 py-3">Email</th>
                                    <th className="px-4 py-3">Role</th>
                                    <th className="px-4 py-3 text-end">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {userList.map(user => (
                                    <tr key={user.id} className="border-bottom border-light">
                                        <td className="px-4 py-3">
                                            <div className="d-flex align-items-center gap-2">
                                                <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center fw-bold"
                                                    style={{ width: 38, height: 38, fontSize: 14 }}>
                                                    {(user.username || user.name || '?')[0].toUpperCase()}
                                                </div>
                                                <span className="fw-medium">{user.username || user.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-muted">{user.email}</td>
                                        <td className="px-4 py-3">
                                            <span className="badge bg-light text-dark border rounded-pill px-3">
                                                {user.role?.display_name || user.role?.name || `Role ${user.role_id}`}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-end">
                                            <Link href={route('admin.permissions.edit', user.uuid)}
                                                className="btn btn-sm btn-outline-primary rounded-pill px-3">
                                                <i className="fas fa-key me-1"></i>Manage
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {links.length > 3 && (
                        <div className="card-footer bg-white border-0 p-3 d-flex justify-content-center gap-1">
                            {links.map((link, i) => (
                                <button key={i}
                                    className={`btn btn-sm rounded-pill px-3 ${link.active ? 'btn-primary' : 'btn-light border'}`}
                                    disabled={!link.url}
                                    onClick={() => link.url && router.visit(link.url)}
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
