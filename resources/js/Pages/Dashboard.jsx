import React, { useEffect, useState, useMemo } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';
import Chart from 'react-apexcharts';

export default function Dashboard(props) {
    const { auth } = usePage().props;
    const [theme, setTheme] = useState(localStorage.getItem('app-theme') || 'light');

    useEffect(() => {
        const handleThemeChange = () => {
            setTheme(localStorage.getItem('app-theme') || 'light');
        };
        window.addEventListener('theme-changed', handleThemeChange);
        return () => window.removeEventListener('theme-changed', handleThemeChange);
    }, []);

    const {
        teachers_count = 0,
        groups_count = 0,
        courses_count = 0,
        net_profit = 0,
        total_revenue = 0,
        total_expenses = 0,
        vault_balance = 0,
        total_debt = 0,
        vault_withdrawals = 0,
        monthly_revenue = 0,
        new_teachers_month = 0,
        students_count = 0,
        profit_today = 0,
        profit_month = 0,
        profit_year = 0,
        available_balance = 0,

        // Charts Data
        yearly_revenue_stats = { labels: [], series: [] },
        student_status_stats = { labels: [], series: [] },
        top_teachers = [],
        task_completion_rates = 0,
        course_distribution = { labels: [], series: [] },
        weekly_signups = { labels: [], series: [] },
        weekly_revenue = { labels: [], series: [] },
        weekly_teachers = { labels: [], series: [] },
        weekly_groups = { labels: [], series: [] },
        recent_payments = [],
        recent_activities = [],
        notifications = [],
        unread_notifications_count = 0,
    } = props || {};

    useEffect(() => {
        if (window.AOS) window.AOS.init({ duration: 800, once: true });
    }, []);

    // Sparkline Generator
    const getSparklineOptions = (color) => ({
        chart: { type: 'line', sparkline: { enabled: true }, animations: { enabled: true } },
        stroke: { curve: 'smooth', width: 3 },
        colors: [color],
        tooltip: { fixed: { enabled: false }, x: { show: false }, y: { title: { formatter: () => '' } }, marker: { show: false } }
    });

    const revenueOptions = useMemo(() => ({
        chart: { type: 'area', toolbar: { show: false }, background: 'transparent', fontFamily: 'Outfit, sans-serif' },
        stroke: { curve: 'smooth', width: 3 },
        colors: ['#4f46e5'],
        fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.4, opacityTo: 0.0, stops: [0, 90, 100] } },
        dataLabels: { enabled: false },
        xaxis: {
            categories: yearly_revenue_stats?.labels || [],
            axisBorder: { show: false },
            axisTicks: { show: false },
            labels: { style: { colors: 'var(--text-muted)', fontWeight: 600 } }
        },
        yaxis: { labels: { style: { colors: 'var(--text-muted)', fontWeight: 600 }, formatter: (value) => `$${(value || 0).toLocaleString()}` } },
        grid: { borderColor: 'var(--card-border)', strokeDashArray: 4 },
        tooltip: { theme: theme === 'dark' ? 'dark' : 'light', borderRadius: 12, y: { formatter: (val) => `$${(val || 0).toLocaleString()}` } }
    }), [theme, yearly_revenue_stats]);

    const weeklySignupsOptions = useMemo(() => ({
        chart: { type: 'line', toolbar: { show: false }, fontFamily: 'Outfit, sans-serif' },
        stroke: { curve: 'smooth', width: 4 },
        colors: ['#0ea5e9'],
        markers: { size: 5, colors: ['#fff'], strokeColors: '#0ea5e9', strokeWidth: 2, hover: { size: 7 } },
        dataLabels: { enabled: false },
        xaxis: {
            categories: weekly_signups?.labels || [],
            axisBorder: { show: false },
            axisTicks: { show: false },
            labels: { style: { colors: 'var(--text-muted)', fontWeight: 500 } }
        },
        yaxis: { show: false },
        grid: { show: false },
        tooltip: { theme: theme === 'dark' ? 'dark' : 'light', y: { formatter: (val) => `${val || 0} Students` } }
    }), [theme, weekly_signups]);

    const coursePopularityOptions = useMemo(() => ({
        chart: { type: 'bar', toolbar: { show: false }, fontFamily: 'Outfit, sans-serif' },
        plotOptions: { bar: { horizontal: true, borderRadius: 6, barHeight: '50%' } },
        colors: ['#10b981'],
        dataLabels: { enabled: true, textAnchor: 'start', style: { colors: ['#fff'] }, offsetX: 0, dropShadow: { enabled: true, top: 1, left: 1, blur: 1, color: '#000', opacity: 0.2 } },
        xaxis: { categories: course_distribution?.labels || [], labels: { show: false }, axisBorder: { show: false }, axisTicks: { show: false } },
        yaxis: { labels: { style: { colors: 'var(--text-main)', fontWeight: 600 } } },
        grid: { show: false },
        tooltip: { theme: theme === 'dark' ? 'dark' : 'light' }
    }), [theme, course_distribution]);

    const studentStatusOptions = useMemo(() => ({
        chart: { type: 'donut', fontFamily: 'Outfit, sans-serif' },
        labels: student_status_stats?.labels || [],
        colors: ['#3b82f6', '#f43f5e', '#f59e0b'],
        stroke: { width: 0 },
        dataLabels: { enabled: false },
        plotOptions: { pie: { donut: { size: '75%', labels: { show: true, name: { color: 'var(--text-muted)', fontWeight: 600 }, value: { color: 'var(--text-main)', fontSize: '24px', fontWeight: 800 } } } } },
        legend: { position: 'bottom', labels: { colors: 'var(--text-main)', fontWeight: 500 } },
        tooltip: { theme: theme === 'dark' ? 'dark' : 'light' }
    }), [theme, student_status_stats]);

    const taskCompletionOptions = useMemo(() => ({
        chart: { type: 'radialBar', fontFamily: 'Outfit, sans-serif' },
        plotOptions: { radialBar: { hollow: { size: '60%' }, track: { background: 'var(--input-bg)' }, dataLabels: { name: { show: true, color: 'var(--text-muted)', fontSize: '13px', fontWeight: 600 }, value: { color: 'var(--text-main)', fontSize: '28px', fontWeight: 800, show: true } } } },
        colors: ['#8b5cf6'],
        labels: ['Completion Rate'],
    }), [theme]);

    return (
        <AuthenticatedLayout>
            <Head title="Premium Analytics Dashboard" />

            {/* Header Section */}
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-5" data-aos="fade-down">
                <div>
                    <h1 className="fw-900 display-5 mb-1 outfit text-main tracking-tight">System <span className="text-primary glow-text">Insights</span></h1>
                    <p className="text-muted fw-500 mb-0 opacity-75">Track all academy activities and financial performance in real-time.</p>
                </div>
                <div className="d-flex gap-2">
                    <div className="glass-pill px-3 py-2 shadow-sm d-flex align-items-center gap-2">
                        <span className="pulse-dot bg-success"></span>
                        <span className="tiny-plus fw-bold opacity-75">LIVE SYSTEM STATUS</span>
                    </div>
                </div>
            </div>

            {/* Metrics Grid */}
            <div className="row g-4 mb-5">
                {[
                    { title: 'Gross Revenue', titleAr: 'إجمالي الإيرادات', value: `$${total_revenue.toLocaleString()}`, trend: `+$${monthly_revenue.toLocaleString()} MTD`, icon: 'sack-dollar', color: '#6366f1', badge: 'bg-primary-subtle text-primary', series: weekly_revenue.series },
                    { title: 'Total Expenses', titleAr: 'إجمالي المصروفات', value: `$${total_expenses.toLocaleString()}`, trend: `Incl. Salaries`, icon: 'receipt', color: '#f43f5e', badge: 'bg-danger-subtle text-danger', series: [20, 40, 30, 70, 45, 60, 55] },
                    { title: 'Net Profit', titleAr: 'صافي الربح', value: `$${net_profit.toLocaleString()}`, trend: `Final Earnings`, icon: 'chart-line', color: '#10b981', badge: 'bg-success-subtle text-success', series: [30, 50, 40, 80, 60, 75, 70] },
                    { title: 'Vault Balance', titleAr: 'رصيد الخزنة', value: `$${vault_balance.toLocaleString()}`, trend: 'Actual Cash', icon: 'vault', color: '#f59e0b', badge: 'bg-warning-subtle text-warning', series: [80, 75, 85, 90, 88, 92, 95] },
                    { title: 'Total Outstanding', titleAr: 'المبالغ المتبقية', value: `$${total_debt.toLocaleString()}`, trend: 'Student Debt', icon: 'hand-holding-dollar', color: '#8b5cf6', badge: 'bg-secondary-subtle text-secondary', series: [10, 20, 15, 25, 30, 20, 35] },
                ].map((stat, i) => (
                    <div className="col-xl col-md-4 col-sm-6" key={i} data-aos="fade-up" data-aos-delay={i * 100}>
                        <div className="card-soft h-100 card-3d glass-effect shadow-premium">
                            <div className="d-flex justify-content-between align-items-start mb-3 position-relative z-1">
                                <div>
                                    <span className={`badge rounded-pill fw-bold ${stat.badge} mb-2 d-inline-block tiny-plus`}>{stat.trend}</span>
                                    <h3 className={`fw-900 outfit mb-1 display-6 ${stat.title === 'Net Profit' && net_profit < 0 ? 'text-danger' : 'text-main'}`}>
                                        {stat.value}
                                    </h3>
                                    {stat.title === 'Net Profit' && (
                                        <div className="mt-2 space-y-1">
                                            <div className="d-flex justify-content-between tiny fw-bold opacity-75">
                                                <span>TODAY:</span>
                                                <span className={profit_today >= 0 ? 'text-success' : 'text-danger'}>${profit_today.toLocaleString()}</span>
                                            </div>
                                            <div className="d-flex justify-content-between tiny fw-bold opacity-75">
                                                <span>MTD:</span>
                                                <span className={profit_month >= 0 ? 'text-success' : 'text-danger'}>${profit_month.toLocaleString()}</span>
                                            </div>
                                            <div className="d-flex justify-content-between tiny fw-bold opacity-75">
                                                <span>YTD:</span>
                                                <span className={profit_year >= 0 ? 'text-success' : 'text-danger'}>${profit_year.toLocaleString()}</span>
                                            </div>
                                        </div>
                                    )}
                                    <div className="d-flex flex-column">
                                        <span className="text-muted fw-bold text-uppercase tiny letter-spacing-1">{stat.title}</span>
                                        <span className="text-muted fw-bold cairo-font tiny mt-1 opacity-75">{stat.titleAr}</span>
                                    </div>
                                </div>
                                <div className="p-3 rounded-4 shadow-sm icon-box" style={{ background: `linear-gradient(135deg, ${stat.color} 0%, ${stat.color}dd 100%)`, color: '#fff' }}>
                                    <i className={`fas fa-${stat.icon} fs-4`}></i>
                                </div>
                            </div>
                            <div className="mt-4 sparkline-container position-relative z-1">
                                <Chart options={getSparklineOptions(stat.color)} series={[{ data: stat.series || [0,0,0,0,0] }]} type="line" height={45} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Primary Row */}
            <div className="row g-4 mb-4">
                <div className="col-xl-8" data-aos="fade-right">
                    <div className="card-soft h-100 card-3d">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <div>
                                <h5 className="fw-900 mb-0 text-main">Revenue Trajectory</h5>
                                <span className="text-muted smaller fw-bold">12-Month Performance Matrix</span>
                            </div>
                        </div>
                        <Chart options={revenueOptions} series={[{ name: 'Revenue', data: yearly_revenue_stats?.series || [] }]} type="area" height={320} />
                    </div>
                </div>

                <div className="col-xl-4" data-aos="fade-left">
                    <div className="card-soft h-100 bg-gradient-soft-blue text-white overflow-hidden position-relative card-3d">
                        <div className="position-relative z-1 mb-4">
                            <h5 className="fw-900 mb-0 outfit">Weekly Signups</h5>
                            <span className="opacity-75 smaller fw-bold">New Registrations Flow</span>
                        </div>
                        <div className="position-relative z-1">
                            <h2 className="display-4 fw-900 outfit mb-0">{Array.isArray(weekly_signups?.series) ? weekly_signups.series.reduce((a, b) => a + b, 0) : 0}</h2>
                            <span className="badge bg-white text-primary rounded-pill mt-2 fw-bold">Past 7 Days</span>
                        </div>
                        <div className="chart-wrapper-negative-margin mt-auto">
                            <Chart options={{ ...weeklySignupsOptions, tooltip: { theme: 'light' } }} series={[{ name: 'Signups', data: weekly_signups?.series || [] }]} type="line" height={160} />
                        </div>
                    </div>
                </div>
            </div>

            <div className="row g-4 mb-4" data-aos="fade-up">
                <div className="col-xl-4">
                    <div className="card-soft h-100 card-3d">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <div>
                                <h5 className="fw-900 mb-0 text-main">Recent Notifications</h5>
                                <span className="text-muted smaller fw-bold">Admin dashboard alerts</span>
                            </div>
                            <span className="badge bg-danger rounded-pill px-3 py-2">{unread_notifications_count} unread</span>
                        </div>
                        <div className="notification-list">
                            {notifications.length > 0 ? (
                                notifications.map((notif) => (
                                    <div key={notif.notification_id} className="border-bottom py-3">
                                        <div className="d-flex justify-content-between align-items-start gap-3">
                                            <div>
                                                <p className="mb-1 fw-bold">{notif.title}</p>
                                                <p className="mb-0 text-muted small">{notif.message}</p>
                                            </div>
                                            <div className="text-muted tiny text-end">
                                                {new Date(notif.created_at).toLocaleDateString('ar-EG', { year: 'numeric', month: 'short', day: 'numeric' })}
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="p-4 text-center text-muted small">No new notifications.</div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Secondary Row */}
            <div className="row g-4 mb-4">
                <div className="col-xl-4" data-aos="fade-up">
                    <div className="card-soft h-100 card-3d">
                        <h5 className="fw-900 mb-0 text-main">Course Popularity</h5>
                        <p className="text-muted smaller fw-bold mb-3">By Active Groups</p>
                        <Chart options={coursePopularityOptions} series={[{ name: 'Groups', data: course_distribution?.series || [] }]} type="bar" height={300} />
                    </div>
                </div>

                <div className="col-xl-4" data-aos="fade-up" data-aos-delay="100">
                    <div className="card-soft h-100 d-flex flex-column card-3d">
                        <h5 className="fw-900 mb-0 text-main">Enrollment Ratio</h5>
                        <p className="text-muted smaller fw-bold mb-4">Active vs Waitlist vs Inactive</p>
                        <div className="flex-grow-1 d-flex align-items-center justify-content-center">
                            <Chart options={studentStatusOptions} series={student_status_stats?.series || []} type="donut" height={280} />
                        </div>
                    </div>
                </div>

                <div className="col-xl-4" data-aos="fade-up" data-aos-delay="200">
                    <div className="card-soft h-100 d-flex flex-column card-3d">
                        <h5 className="fw-900 mb-0 text-main">Task Engagement</h5>
                        <p className="text-muted smaller fw-bold mb-4">Global Submission Rate</p>
                        <div className="flex-grow-1 d-flex align-items-center justify-content-center">
                            <Chart options={taskCompletionOptions} series={[task_completion_rates || 0]} type="radialBar" height={280} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Video Monitoring & Financial Reports Row */}
            <div className="row g-4 mb-4" data-aos="fade-up">
                <div className="col-xl-6">
                    <div className="card-soft h-100 card-3d glass-effect border-primary border-opacity-10">
                        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
                            <div>
                                <h5 className="fw-900 mb-0 text-main">Video Engagement</h5>
                                <span className="text-muted smaller fw-bold">Monitoring Student Watch Time</span>
                            </div>
                            <Link href={route('videos.engagement')} className="btn btn-primary rounded-pill px-4 btn-sm fw-bold">
                                <i className="fas fa-chart-pie me-2"></i> Open Dashboard
                            </Link>
                        </div>
                        <div className="p-4 bg-primary bg-opacity-10 rounded-4 text-center">
                            <i className="fas fa-video fa-3x text-primary mb-3 opacity-50"></i>
                            <p className="text-muted mb-0 small fw-600">
                                Track which students are watching session recordings, how much they've seen, and identify those falling behind in real-time.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="col-xl-6">
                    <div className="card-soft h-100 card-3d glass-effect border-success border-opacity-10">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <div>
                                <h5 className="fw-900 mb-0 text-main">Financial Reports</h5>
                                <span className="text-muted smaller fw-bold">Export Data to Excel</span>
                            </div>
                        </div>
                        <div className="row g-3">
                            <div className="col-6">
                                <a href={route('invoices.export')} className="btn btn-outline-success w-100 py-3 rounded-4 fw-bold shadow-sm d-flex flex-column align-items-center gap-2">
                                    <i className="fas fa-file-invoice fa-lg"></i>
                                    <span>Export Invoices</span>
                                </a>
                            </div>
                            <div className="col-6">
                                <a href={route('expenses.export')} className="btn btn-outline-danger w-100 py-3 rounded-4 fw-bold shadow-sm d-flex flex-column align-items-center gap-2">
                                    <i className="fas fa-file-invoice-dollar fa-lg"></i>
                                    <span>Export Expenses</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tertiary Row: Cashflow & Leadership */}
            <div className="row g-4 mb-5">
                <div className="col-xl-8" data-aos="fade-up">
                    <div className="card-soft h-100 card-3d">
                        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2 mb-4">
                            <h5 className="fw-900 mb-0 text-main">Cashflow Stream</h5>
                            <Link href="/payments" className="btn btn-sm btn-link text-primary fw-bold text-decoration-none px-0">View All</Link>
                        </div>
                        <div className="table-responsive">
                            <table className="table table-borderless align-middle mb-0">
                                <thead>
                                    <tr className="border-bottom opacity-50">
                                        <th className="fw-bold tiny text-uppercase text-muted pb-3">Student</th>
                                        <th className="fw-bold tiny text-uppercase text-muted pb-3">Invoice Ref</th>
                                        <th className="fw-bold tiny text-uppercase text-muted pb-3">Method</th>
                                        <th className="fw-bold tiny text-uppercase text-muted text-end pb-3">Amount</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recent_payments && recent_payments.length > 0 ? recent_payments.map((payment, idx) => (
                                        <tr key={idx} className="border-bottom-dashed hover-bg-soft">
                                            <td className="py-3 fw-bold text-main">{payment.student_name}</td>
                                            <td className="py-3 text-muted fw-600">#{payment.invoice_number}</td>
                                            <td className="py-3">
                                                <span className="badge bg-light-theme text-muted border border-theme rounded-pill px-3">
                                                    <i className={`fas fa-${payment.payment_method === 'cash' ? 'money-bill' : 'credit-card'} me-2`}></i>
                                                    {payment.payment_method}
                                                </span>
                                            </td>
                                            <td className="py-3 text-end fw-900 text-success outfit">${payment.amount}</td>
                                        </tr>
                                    )) : (
                                        <tr><td colSpan="4" className="text-center text-muted py-4">No recent payments recorded.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="col-xl-4" data-aos="fade-up" data-aos-delay="100">
                    <div className="card-soft h-100 card-3d overflow-hidden">
                        <h5 className="fw-900 mb-0 text-main">Live Activity</h5>
                        <p className="text-muted smaller fw-bold mb-4">Real-time Academy Pulse</p>

                        <div className="timeline-container px-2">
                            {recent_activities && recent_activities.length > 0 ? recent_activities.map((activity, idx) => (
                                <div key={idx} className="timeline-item d-flex gap-3 mb-4 last-no-border">
                                    <div className="timeline-icon-wrapper">
                                        <div className="timeline-icon bg-primary-subtle text-primary rounded-circle shadow-sm">
                                            <i className={`fas fa-${activity.subject_type?.includes('Payment') ? 'receipt' : activity.subject_type?.includes('Student') ? 'user-plus' : 'edit'} tiny`}></i>
                                        </div>
                                        <div className="timeline-line"></div>
                                    </div>
                                    <div className="timeline-content">
                                        <div className="d-flex justify-content-between">
                                            <h6 className="mb-0 fw-bold text-main tiny-plus">{activity.user_name || 'System'}</h6>
                                            <span className="tiny text-muted fw-600">{new Date(activity.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                        </div>
                                        <p className="mb-0 smaller text-muted opacity-75 mt-1 line-clamp-2">
                                            {activity.description || `${activity.model} ${activity.model_id} interaction`}
                                        </p>
                                    </div>
                                </div>
                            )) : (
                                <div className="text-center py-4 text-muted">No recent pulse detected.</div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                /* Soft UI Theme Elements */
                .text-main { color: var(--text-main); }
                .text-muted { color: var(--text-muted); }
                .border-theme { border-color: var(--card-border) !important; }
                .bg-light-theme { background-color: var(--input-bg) !important; }
                
                .fw-900 { font-weight: 900; }
                .fw-800 { font-weight: 800; }
                .fw-600 { font-weight: 600; }
                .tiny { font-size: 0.70rem; }
                .tiny-plus { font-size: 0.80rem; }
                .smaller { font-size: 0.85rem; }
                .letter-spacing-1 { letter-spacing: 1px; }
                .tracking-tight { letter-spacing: -0.02em; }
                .outfit { font-family: 'Outfit', sans-serif; }

                /* Soft Card Layouts */
                .card-soft {
                    background-color: var(--card-bg);
                    border-radius: 28px;
                    padding: 30px;
                    box-shadow: 0 10px 40px -10px rgba(0,0,0,0.06);
                    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                    border: 1px solid rgba(255,255,255,0.05);
                    position: relative;
                    overflow: hidden;
                }

                /* 3D WOW EFFECT */
                .card-3d:hover {
                    transform: translateY(-8px) perspective(1000px) rotateX(2deg);
                    box-shadow: 0 25px 60px -15px rgba(0,0,0,0.12);
                }

                .glass-header {
                    background: rgba(255,255,255,0.02);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255,255,255,0.05);
                }

                .hover-glow:hover {
                    box-shadow: 0 0 20px rgba(79, 70, 229, 0.4);
                }

                /* Activity Timeline */
                .timeline-container { position: relative; }
                .timeline-item { position: relative; }
                .timeline-icon {
                    width: 32px;
                    height: 32px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    position: relative;
                    z-index: 2;
                }
                .timeline-line {
                    position: absolute;
                    top: 32px;
                    left: 16px;
                    bottom: -24px;
                    width: 2px;
                    background: var(--card-border);
                    opacity: 0.3;
                    z-index: 1;
                }
                .last-no-border .timeline-line { display: none; }
                .line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }

                /* Premium Buttons */
                .btn-soft-primary {
                    background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
                    color: white; border: none; transition: all 0.3s;
                }

                .bg-gradient-soft-blue {
                    background: linear-gradient(135deg, #0ea5e9 0%, #3b82f6 100%) !important;
                    box-shadow: 0 15px 35px -10px rgba(14, 165, 233, 0.4) !important;
                }

                .chart-wrapper-negative-margin {
                    margin-left: -30px; margin-right: -30px; margin-bottom: -40px;
                    position: relative; z-index: 0;
                }
                .hover-bg-soft:hover { background-color: var(--input-bg); }
                .border-bottom-dashed { border-bottom: 1px dashed var(--card-border); }

                /* Animated Background Blobs */
                .card-soft::after {
                    content: '';
                    position: absolute;
                    top: -50%;
                    right: -50%;
                    width: 100%;
                    height: 100%;
                    background: radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%);
                    transition: all 0.6s;
                    z-index: 0;
                }
                .card-soft:hover::after {
                    top: -20%;
                    right: -20%;
                }
            `}</style>
        </AuthenticatedLayout>
    );
}
