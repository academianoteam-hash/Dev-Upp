import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Help() {
    const { auth } = usePage().props;
    const user = auth?.user;
    const Layout = user ? AuthenticatedLayout : GuestLayout;

    return (
        <Layout>
            <Head title="Help & Support - ICT Academy" />

            <div className="container py-4">
                <div className="text-center mb-4">
                    <div className="mb-3">
                        <i className="fas fa-question-circle fa-4x text-primary"></i>
                    </div>
                    <h1 className="h3 fw-bold text-dark">Account Recovery Help</h1>
                    <p className="text-muted">Choose a contact method to help you recover your account</p>
                </div>

                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <div className="card shadow border-0">
                            <div className="card-body p-4 p-md-5">
                                <div className="alert alert-info mb-4">
                                    <i className="fas fa-info-circle me-2"></i>
                                    If you've forgotten your username, password or having any problems, you can contact us through one of the following methods:
                                </div>

                                <div className="row g-4">
                                    {/* Phone Option */}
                                    <div className="col-md-6">
                                        <div className="contact-method p-4 text-center h-100 border rounded transition-transform">
                                            <div className="mb-3">
                                                <i className="fas fa-phone fa-3x text-primary"></i>
                                            </div>
                                            <h3 className="h5 mb-3">Phone Support</h3>
                                            <p className="text-muted mb-3 small">Call us directly for immediate assistance</p>
                                            <a href="tel:+201012822817" className="btn btn-primary w-100">
                                                <i className="fas fa-phone me-2"></i> +20 1012822817
                                            </a>
                                        </div>
                                    </div>

                                    {/* WhatsApp Option */}
                                    <div className="col-md-6">
                                        <div className="contact-method p-4 text-center h-100 border rounded transition-transform">
                                            <div className="mb-3">
                                                <i className="fab fa-whatsapp fa-3x text-success"></i>
                                            </div>
                                            <h3 className="h5 mb-3">WhatsApp</h3>
                                            <p className="text-muted mb-3 small">Message us on WhatsApp for quick help</p>
                                            <a href="https://wa.me/201012822817" target="_blank" rel="noopener noreferrer" className="btn btn-success w-100">
                                                <i className="fab fa-whatsapp me-2"></i> Chat on WhatsApp
                                            </a>
                                        </div>
                                    </div>

                                    {/* Email Option */}
                                    <div className="col-12">
                                        <div className="contact-method p-4 text-center border rounded transition-transform">
                                            <div className="mb-3">
                                                <i className="fas fa-envelope fa-3x text-danger"></i>
                                            </div>
                                            <h3 className="h5 mb-3">Email Support</h3>
                                            <p className="text-muted mb-3 small">Having trouble? Contact us by email, and our team will respond within 24 hours</p>
                                            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=info@ict-academmy.com" target="_blank" rel="noopener noreferrer" className="btn btn-danger w-100">
                                                <i className="fas fa-envelope me-2"></i> info@ict-academmy.com
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                {!auth.user && (
                                    <div className="mt-4 text-center">
                                        <Link href={route('login')} className="text-decoration-none text-primary">
                                            <i className="fas fa-arrow-left me-2"></i> Back to Login
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .contact-method {
                    transition: all 0.3s ease;
                    border: 1px solid #dee2e6 !important;
                }
                .contact-method:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
                }
            `}</style>
        </Layout>
    );
}
