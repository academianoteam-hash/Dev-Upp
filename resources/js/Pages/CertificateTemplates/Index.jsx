import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Pagination from '@/Components/Pagination';

export default function CertificateTemplatesIndex({ templates }) {
    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this template?')) {
            router.delete(route('certificate_templates.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Certificate Templates" />
            <div className="container py-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h4 className="fw-bold mb-0">Certificate Templates</h4>
                    <Link href={route('certificate_templates.create')} className="btn btn-primary rounded-pill px-4 shadow-sm">
                        <i className="fas fa-plus me-2"></i> Create Template
                    </Link>
                </div>

                <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                    <div className="table-responsive">
                        <table className="table hover align-middle mb-0">
                            <thead className="bg-light">
                                <tr>
                                    <th className="px-4 py-3">Name</th>
                                    <th className="px-4 py-3">Status</th>
                                    <th className="px-4 py-3">Created At</th>
                                    <th className="px-4 py-3 text-end">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {templates.data.map((template) => (
                                    <tr key={template.template_id}>
                                        <td className="px-4 py-3 fw-medium">{template.name}</td>
                                        <td className="px-4 py-3">
                                            {template.is_active ? (
                                                <span className="badge bg-success rounded-pill px-3">Active</span>
                                            ) : (
                                                <span className="badge bg-secondary rounded-pill px-3">Inactive</span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 text-muted small">
                                            {new Date(template.created_at).toLocaleDateString()}
                                        </td>
                                        <td className="px-4 py-3 text-end">
                                            <div className="d-flex gap-2 justify-content-end">
                                                <a href={route('certificate_templates.preview', template.template_id)}
                                                    target="_blank"
                                                    className="btn btn-sm btn-outline-info rounded-pill px-3"
                                                    rel="noreferrer">
                                                    <i className="fas fa-eye me-1"></i> Preview
                                                </a>
                                                <Link href={route('certificate_templates.edit', template.template_id)}
                                                    className="btn btn-sm btn-outline-primary rounded-pill px-3">
                                                    <i className="fas fa-edit me-1"></i> Edit
                                                </Link>
                                                <button onClick={() => handleDelete(template.template_id)}
                                                    className="btn btn-sm btn-outline-danger rounded-pill px-3">
                                                    <i className="fas fa-trash me-1"></i> Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {templates.data.length === 0 && (
                                    <tr>
                                        <td colSpan="4" className="text-center py-5 text-muted">No templates found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="mt-4">
                    <Pagination links={templates.links} />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
