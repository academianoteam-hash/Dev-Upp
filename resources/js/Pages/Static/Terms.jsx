import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, usePage } from '@inertiajs/react';

export default function Terms() {
    const { auth } = usePage().props;
    const user = auth?.user;
    const Layout = user ? AuthenticatedLayout : GuestLayout;

    return (
        <Layout>
            <Head title="Terms of Service - Dev up academy" />

            <div className="container py-5" style={{ maxWidth: '800px' }}>
                <div className="card shadow-sm border-0 p-4 p-md-5">
                    <h1 className="mb-4 text-primary fw-bold">
                        <i className="fa-solid fa-file-contract me-2"></i> Terms of Service
                    </h1>

                    <p className="lead text-muted">Welcome to <strong>Dev up academy</strong>. By accessing or using our website, you agree to the following terms and conditions.</p>

                    <div className="mt-5">
                        <section className="mb-4">
                            <h5 className="fw-bold text-dark">1. Use of Service</h5>
                            <p className="text-secondary">Our platform is designed for educational purposes. You agree not to misuse the website or interfere with its functionality.</p>
                        </section>

                        <section className="mb-4">
                            <h5 className="fw-bold text-dark">2. User Responsibilities</h5>
                            <p className="text-secondary">Users must provide accurate information and maintain the confidentiality of their account credentials.</p>
                        </section>

                        <section className="mb-4">
                            <h5 className="fw-bold text-dark">3. Intellectual Property</h5>
                            <p className="text-secondary">All content, including text, images, and code, is owned by Dev up academy and protected by copyright laws.</p>
                        </section>

                        <section className="mb-4">
                            <h5 className="fw-bold text-dark">4. Limitation of Liability</h5>
                            <p className="text-secondary">Dev up academy is not liable for any damages resulting from the use of our website or inability to access it.</p>
                        </section>

                        <section className="mb-4">
                            <h5 className="fw-bold text-dark">5. Modifications</h5>
                            <p className="text-secondary">We may modify these terms at any time. Continued use of our site implies acceptance of the updated terms.</p>
                        </section>

                        <section className="mb-4">
                            <h5 className="fw-bold text-dark">6. Contact Us</h5>
                            <p className="text-secondary">
                                For any questions, please contact us at {' '}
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
