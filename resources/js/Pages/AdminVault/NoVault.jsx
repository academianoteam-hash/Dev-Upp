import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function AdminVaultNoVault() {
    return (
        <AuthenticatedLayout>
            <Head title="No Vault" />
            <div className="container py-5 d-flex align-items-center justify-content-center min-vh-100">
                <div className="text-center" style={{ maxWidth: 440 }}>
                    <div className="bg-secondary bg-opacity-10 text-secondary rounded-circle d-inline-flex align-items-center justify-content-center mb-4"
                        style={{ width: 80, height: 80 }}>
                        <i className="fas fa-vault fa-2x"></i>
                    </div>
                    <h3 className="fw-bold mb-2">No Vault Found</h3>
                    <p className="text-muted mb-4">You don't have a vault assigned to your account yet. Please contact the super admin to create one for you.</p>
                    <Link href={route('dashboard')} className="btn btn-primary rounded-pill px-5">
                        <i className="fas fa-home me-2"></i>Go to Dashboard
                    </Link>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
