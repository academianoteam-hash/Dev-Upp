import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, usePage } from '@inertiajs/react';

export default function Privacy() {
    const { auth } = usePage().props;
    const user = auth?.user;
    const Layout = user ? AuthenticatedLayout : GuestLayout;

    return (
        <Layout>
            <Head title="Privacy Policy - Dev up academy" />

            <div className="container py-5" style={{ maxWidth: '800px' }}>
                <div className="card shadow-sm border-0 p-4 p-md-5">
                    <h1 className="mb-4 text-primary fw-bold">
                        <i className="fa-solid fa-shield-halved me-2"></i> Privacy Policy
                    </h1>

                    <p className="lead text-muted">At <strong>Dev up academy</strong>, we value your privacy. This policy explains how we collect, use, and protect your information.</p>

                    <div className="mt-5">
                        <section className="mb-4">
                            <h5 className="fw-bold text-dark">1. Information We Collect</h5>
                            <p className="text-secondary">We collect personal details such as name, email address, and usage data when you use our services.</p>
                        </section>

                        <section className="mb-4">
                            <h5 className="fw-bold text-dark">2. How We Use Your Information</h5>
                            <p className="text-secondary">Your information helps us improve our services, communicate updates, and provide personalized experiences.</p>
                        </section>

                        <section className="mb-4">
                            <h5 className="fw-bold text-dark">3. Data Security</h5>
                            <p className="text-secondary">We implement strict security measures to protect your data from unauthorized access or disclosure.</p>
                        </section>

                        <section className="mb-4">
                            <h5 className="fw-bold text-dark">4. Cookies</h5>
                            <p className="text-secondary">Our website uses cookies to enhance user experience and analyze website traffic.</p>
                        </section>

                        <section className="mb-4">
                            <h5 className="fw-bold text-dark">5. Updates to This Policy</h5>
                            <p className="text-secondary">We may update this policy periodically. The latest version will always be available on this page.</p>
                        </section>

                        <section className="mb-4">
                            <h5 className="fw-bold text-dark">6. Contact Us</h5>
                            <p className="text-secondary">
                                If you have questions, please contact us at {' '}
                                <a href="mailto:info@ict-academmy.com" className="text-primary text-decoration-none">
                                    info@ict-academmy.com
                                </a>.
                            </p>
                        </section>
                    </div>

                    <footer className="mt-5 pt-4 border-top text-center text-muted small">
                        &copy; {new Date().getFullYear()} Dev up academy. All rights reserved. <br />
                        System fully developed by <strong>Omar Mohammad Fathy Tolebah</strong>.
                    </footer>
                </div>
            </div>
        </Layout>
    );
}
