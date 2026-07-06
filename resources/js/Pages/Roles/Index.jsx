import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function RolesIndex({ roles, permissions }) {
    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this role?')) {
            router.delete(route('roles.destroy', id), {
                onSuccess: () => {
                    // Flash messages handled globally
                }
            });
        }
    };

    const permissionGroups = permissions.reduce((groups, permission) => {
        const [group] = permission.name.split('_', 1);
        groups[group] = groups[group] || [];
        groups[group].push(permission);
        return groups;
    }, {});

    return (
        <AuthenticatedLayout>
            <Head title="Roles & Permissions" />

            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="mb-1">Roles & Permissions</h2>
                    <p className="text-muted small">Manage user roles and their associated permissions.</p>
                </div>
                <a href={route('roles.create')} className="btn btn-primary">
                    <i className="fas fa-plus me-2"></i>Create Role
                </a>
            </div>

            <div className="mb-4">
                <div className="card shadow-sm border-0">
                    <div className="card-body">
                        <div className="d-flex justify-content-between align-items-start mb-3">
                            <div>
                                <h4 className="mb-1">Permissions Overview</h4>
                                <p className="text-muted small mb-0">
                                    Review all system permissions and which roles hold them.
                                </p>
                            </div>
                            <span className="badge bg-primary text-white align-self-start">
                                {permissions.length} Permissions total
                            </span>
                        </div>

                        <div className="row gy-3">
                            {Object.entries(permissionGroups).map(([group, groupPermissions]) => (
                                <div key={group} className="col-12 col-md-6 col-lg-4">
                                    <div className="bg-light rounded p-3 h-100">
                                        <div className="fw-bold text-capitalize mb-2">{group}</div>
                                        <div className="d-flex flex-wrap gap-1">
                                            {groupPermissions.map((permission) => (
                                                <span key={permission.id} className="badge bg-secondary bg-opacity-10 text-secondary small">
                                                    {permission.name}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="row">
                {roles.map(role => (
                    <div key={role.id} className="col-md-4 mb-4">
                        <div className="card shadow-sm h-100 border-0">
                            <div className="card-body d-flex flex-column">
                                <div className="d-flex justify-content-between align-items-start mb-3">
                                    <div className="bg-light p-2 rounded">
                                        <i className="fas fa-user-shield text-primary fa-lg"></i>
                                    </div>
                                    <span className="badge bg-soft-primary text-primary border border-primary-subtle">
                                        {role.users_count} Users
                                    </span>
                                </div>
                                <h5 className="card-title fw-bold text-capitalize">{role.name.replace('-', ' ')}</h5>
                                <p className="text-muted small mb-3">
                                    <i className="fas fa-key me-1"></i> {role.permissions_count} Permissions assigned
                                </p>
                                {role.permissions.length > 0 ? (
                                    <div className="d-flex flex-wrap gap-1 mb-3">
                                        {role.permissions.map(permission => (
                                            <span key={permission.id} className="badge bg-secondary bg-opacity-10 text-secondary small">
                                                {permission.name}
                                            </span>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-muted small mb-3">No permissions assigned.</div>
                                )}

                                <div className="mt-auto pt-3 border-top d-flex gap-2 flex-wrap">
                                    <a href={route('roles.edit', role.id)} className="btn btn-sm btn-outline-primary flex-grow-1">
                                        <i className="fas fa-edit me-1"></i> Edit Role
                                    </a>
                                    <Link href={route('roles.users', role.id)} className="btn btn-sm btn-outline-secondary flex-grow-1">
                                        <i className="fas fa-users me-1"></i> View Users
                                    </Link>
                                    {!['super-admin', 'admin', 'teacher', 'student'].includes(role.name) && (
                                        <button
                                            onClick={() => handleDelete(role.id)}
                                            className="btn btn-sm btn-outline-danger"
                                            title="Delete Role"
                                        >
                                            <i className="fas fa-trash"></i>
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .bg-soft-primary { background-color: rgba(13, 110, 253, 0.1); }
            `}} />
        </AuthenticatedLayout>
    );
}
