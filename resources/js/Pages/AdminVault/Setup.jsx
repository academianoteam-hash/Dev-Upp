import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function AdminVaultSetup({ error }) {
    return (
        <AuthenticatedLayout>
            <Head title="Vault Setup" />
            <div className="container py-5 d-flex align-items-center justify-content-center min-vh-100 theme-card">
                <div className="text-center" style={{ maxWidth: 480 }}>
                    <div className="mb-4">
                        <div className="bg-warning bg-opacity-10 text-warning rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                            style={{ width: 80, height: 80 }}>
                            <i className="fas fa-tools fa-2x"></i>
                        </div>
                        <h3 className="fw-bold theme-text-main">Vault Setup Required</h3>
                        <p className="text-muted">The vault system encountered an issue during load. This may mean the vault tables need to be set up.</p>
                        {error && (
                            <div className="alert alert-danger border-0 rounded-3 text-start small mt-3">
                                <strong className="theme-text-main">Error:</strong> <span className="theme-text-main">{error}</span>
                            </div>
                        )}
                    </div>
                    <div className="d-flex gap-3 justify-content-center">
                        <Link href={route('dashboard')} className="btn btn-primary rounded-pill px-4">
                            <i className="fas fa-home me-2"></i>Back to Dashboard
                        </Link>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                :root {
                    --bg-main: #f8fafc;
                    --text-main: #1e293b;
                    --card-bg: #ffffff;
                    --border-color: #e2e8f0;
                    --badge-bg: #f1f5f9;
                }

                [data-bs-theme='dark'] {
                    --bg-main: #0f172a;
                    --text-main: #f1f5f9;
                    --card-bg: #1e293b;
                    --border-color: #334155;
                    --badge-bg: #2d3748;
                }

                .theme-card { background-color: var(--card-bg) !important; color: var(--text-main) !important; }
                .theme-text-main { color: var(--text-main) !important; }
                .theme-border { border-color: var(--border-color) !important; }
            ` }} />
        </AuthenticatedLayout>
    );
}
