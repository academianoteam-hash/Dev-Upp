import React, { useState, useEffect } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import axios from 'axios';
import PremiumFooter from '@/Components/PremiumFooter';
import FlashMessages from '@/Components/FlashMessages';

export default function AuthenticatedLayout({ children }) {
    const { auth, global_settings } = usePage().props;

    const hasPermission = (permission) => {
        const userRole = auth?.user?.role?.toLowerCase();
        if (auth?.user?.isAdminFull || userRole === 'super-admin' || userRole === 'admin') return true;
        if (userRole === 'guest') return Array.isArray(auth?.user?.permissions) && auth.user.permissions.includes(permission);
        return Array.isArray(auth?.user?.permissions) && auth.user.permissions.includes(permission);
    };

    const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('sidebar-open');
            if (saved !== null) return saved === 'true';
            return window.innerWidth > 991;
        }
        return true;
    });

    useEffect(() => {
        if (typeof window !== 'undefined') localStorage.setItem('sidebar-open', isSidebarOpen);
    }, [isSidebarOpen]);

    useEffect(() => {
        if (typeof window !== 'undefined' && window.innerWidth <= 991) setIsSidebarOpen(false);
    }, [usePage().url]);

    const [openMenus, setOpenMenus] = useState(() => {
        const saved = localStorage.getItem('sidebar-menus');
        if (saved) { try { return JSON.parse(saved); } catch (e) { return {}; } }
        return { academyCore: true, academicOps: false, financial: false, systemAdmin: false, insights: false, instructor: true, student: true };
    });

    useEffect(() => { localStorage.setItem('sidebar-menus', JSON.stringify(openMenus)); }, [openMenus]);

    const siteName = global_settings?.site_name || 'Dev up academy';
    const siteLogo = global_settings?.site_logo || '/img/dev_up_logo.png';
    const primaryColor = global_settings?.primary_color || '#3b82f6';

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
    const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
    const [isNotificationDropdownOpen, setIsNotificationDropdownOpen] = useState(false);
    const [notifications, setNotifications] = useState(auth?.user?.notifications || []);
    const [unreadCount, setUnreadCount] = useState(auth?.user?.unread_notifications_count || 0);

    const [theme, setTheme] = useState(localStorage.getItem('app-theme') || 'light');
    useEffect(() => {
        document.documentElement.setAttribute('data-bs-theme', theme);
        localStorage.setItem('app-theme', theme);
    }, [theme]);
    const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (!e.target.closest('.al-profile-container')) setIsProfileDropdownOpen(false);
            if (!e.target.closest('.al-notification-container')) setIsNotificationDropdownOpen(false);
        };
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    useEffect(() => {
        setNotifications(auth?.user?.notifications || []);
        setUnreadCount(auth?.user?.unread_notifications_count || 0);
    }, [auth?.user?.notifications, auth?.user?.unread_notifications_count]);

    // Best-effort: attempt to log the user out when they close the browser/tab.
    // Uses navigator.sendBeacon to POST to the logout route with the CSRF token.
    useEffect(() => {
        if (typeof window === 'undefined') return;

        const csrfMeta = document.querySelector('meta[name="csrf-token"]');
        const csrf = csrfMeta ? csrfMeta.getAttribute('content') : null;
        const logoutUrl = typeof route === 'function' ? route('logout') : '/logout';

        const sendLogoutBeacon = () => {
            try {
                if (navigator && typeof navigator.sendBeacon === 'function') {
                    const body = new URLSearchParams();
                    if (csrf) body.append('_token', csrf);
                    // sendBeacon uses POST and guarantees delivery best-effort during unload
                    navigator.sendBeacon(logoutUrl, body);
                } else {
                    // Fallback: synchronous XHR (may be blocked by browsers but better than nothing)
                    const xhr = new XMLHttpRequest();
                    xhr.open('POST', logoutUrl, false);
                    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
                    if (csrf) xhr.send('_token=' + encodeURIComponent(csrf));
                }
            } catch (e) {
                // ignore errors during unload
            }
        };

        window.addEventListener('beforeunload', sendLogoutBeacon);
        window.addEventListener('pagehide', sendLogoutBeacon);

        return () => {
            window.removeEventListener('beforeunload', sendLogoutBeacon);
            window.removeEventListener('pagehide', sendLogoutBeacon);
        };
    }, []);

    useEffect(() => {
        const activeSections = {
            academyCore: route().current('courses.*') || route().current('subcourses.*') || route().current('students.*') || route().current('teachers.*') || route().current('groups.*'),
            academicOps: route().current('schedules.*') || route().current('assignments.*') || route().current('quiz.attempts.*') || route().current('ratings.*') || route().current('waiting-groups.*') || route().current('bookings.*'),
            financial: route().current('invoices.*') || route().current('salaries.*') || route().current('expenses.*') || route().current('admin.vault.*'),
            systemAdmin: route().current('settings.*') || route().current('users.*') || route().current('pending.students') || route().current('roles.*') || route().current('rooms.*') || route().current('activities.*'),
            insights: route().current('reports.*'),
            instructor: route().current('teacher.*') || route().current('teacher.certificates.*'),
            student: route().current('student.*'),
        };
        setOpenMenus(prev => {
            const next = { ...prev };
            Object.keys(activeSections).forEach(key => { if (activeSections[key]) next[key] = true; });
            return next;
        });
    }, [usePage().url]);

    const toggleMenu = (menu) => setOpenMenus(prev => ({ ...prev, [menu]: !prev[menu] }));

    const NavLink = ({ href, icon, label, routePattern, exact = false }) => {
        const isActive = exact ? route().current(routePattern) : route().current(routePattern);
        return (
            <Link href={href} className={`al-nav-link ${isActive ? 'al-nav-active' : ''}`}>
                <span className="al-nav-icon"><i className={`fas ${icon}`}></i></span>
                <span className="al-nav-label">{label}</span>
                {isActive && <span className="al-nav-indicator"></span>}
            </Link>
        );
    };

    const showNotificationBell = Boolean(auth?.user && hasPermission('view_dashboard'));

    const markAllNotificationsRead = async () => {
        try {
            await axios.post(route('notifications.markRead'));
            setUnreadCount(0);
            setNotifications((prev) => prev.map((notif) => ({ ...notif, is_read: true })));
        } catch (error) {
            console.error('Failed to mark notifications read', error);
        }
    };

    const MenuSection = ({ label, menuKey, children }) => (
        <>
            <div className="al-nav-section-divider"></div>
            <div className="al-section-header" onClick={() => toggleMenu(menuKey)}>
                <span>{label}</span>
                <i className={`fas fa-chevron-down al-chevron ${openMenus[menuKey] ? 'al-chevron-open' : ''}`}></i>
            </div>
            <div className={`al-collapsible ${openMenus[menuKey] ? 'al-collapsible-open' : ''}`}>
                {children}
            </div>
        </>
    );

    const userInitial = auth.user?.username?.charAt(0)?.toUpperCase() || 'U';
    const userName = auth.user?.username || 'User';
    const userRole = auth.user?.spatie_role?.toUpperCase() || 'STAFF';
    const userEmail = auth.user?.email || '';

    return (
        <div className={`al-root ${theme === 'dark' ? 'al-dark' : 'al-light'} ${isSidebarOpen ? 'al-sidebar-open' : 'al-sidebar-closed'} ${auth?.is_impersonating ? 'al-has-banner' : ''}`}>
            <FlashMessages />

            {/* Impersonation Banner */}
            {auth?.is_impersonating && (
                <div className="al-impersonation-bar">
                    <div className="d-flex align-items-center gap-3">
                        <div className="al-pulse-dot"></div>
                        <span className="fw-bold text-white small">
                            <i className="fas fa-user-secret me-2"></i>
                            إنت الآن تتصفح كـ <span style={{ color: '#fbbf24' }}>{auth?.user?.name || userName}</span>
                        </span>
                    </div>
                    <Link href={route('impersonate.stop')} method="post" as="button"
                        className="btn btn-sm btn-warning rounded-pill px-3 fw-bold">
                        <i className="fas fa-power-off me-1"></i> Stop
                    </Link>
                </div>
            )}

            {/* Mobile Overlay */}
            {isSidebarOpen && (
                <div className="al-overlay d-lg-none" onClick={() => setIsSidebarOpen(false)}></div>
            )}

            {/* ─── SIDEBAR ─── */}
            <aside className="al-sidebar">
                {/* Sidebar ambient glow */}
                <div className="al-sidebar-glow"></div>

                <div className="al-sidebar-inner">
                    {/* Brand */}
                    <div className="al-brand">
                        <Link href="/" className="al-brand-link">
                            <div className="al-brand-ring">
                                <img src={siteLogo} alt={siteName} className="al-brand-logo" />
                            </div>
                        </Link>
                        <div className="al-brand-info">
                            <div className="al-brand-name">{siteName}</div>
                            <div className="al-brand-tag">LMS Platform</div>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="al-nav custom-scrollbar">

                        {hasPermission('view_dashboard') && (
                            <>
                                <div className="al-section-label">General</div>
                                <NavLink href={route('dashboard')} icon="fa-th-large" label="Overview" routePattern="dashboard" />
                            </>
                        )}

                        {(hasPermission('view_courses') || hasPermission('view_students') || hasPermission('view_teachers')) && (
                            <MenuSection label="Academy Core" menuKey="academyCore">
                                {hasPermission('view_courses') && <NavLink href={route('courses.index')} icon="fa-book" label="Courses" routePattern="courses.*" />}
                                {hasPermission('view_courses') && <NavLink href={route('subcourses.index')} icon="fa-list-ol" label="Sub-Courses" routePattern="subcourses.*" />}
                                {hasPermission('view_students') && <NavLink href={route('students.index')} icon="fa-user-graduate" label="Student Hub" routePattern="students.*" />}
                                {hasPermission('view_teachers') && <NavLink href={route('teachers.index')} icon="fa-chalkboard-teacher" label="Instructors" routePattern="teachers.*" />}
                                {hasPermission('manage_groups') && <NavLink href={route('groups.index')} icon="fa-users" label="Study Groups" routePattern="groups.*" />}
                            </MenuSection>
                        )}

                        {(hasPermission('manage_schedules') || hasPermission('view_assignments')) && (
                            <MenuSection label="Academic Ops" menuKey="academicOps">
                                {hasPermission('manage_schedules') && <NavLink href={route('schedules.index')} icon="fa-calendar-alt" label="Timetable" routePattern="schedules.*" />}
                                {hasPermission('view_assignments') && <NavLink href={route('assignments.index')} icon="fa-file-signature" label="Assignments" routePattern="assignments.*" />}
                            </MenuSection>
                        )}

                        {(hasPermission('view_financials') || hasPermission('view_vault')) && (
                            <MenuSection label="Financials" menuKey="financial">
                                {hasPermission('view_invoices') && <NavLink href={route('invoices.index')} icon="fa-file-invoice-dollar" label="Billing" routePattern="invoices.*" />}
                                {hasPermission('view_salaries') && <NavLink href={route('salaries.index')} icon="fa-coins" label="Salaries" routePattern="salaries.*" />}
                                {hasPermission('view_expenses') && <NavLink href={route('expenses.index')} icon="fa-money-bill-wave" label="Expenses" routePattern="expenses.*" />}
                                {hasPermission('view_vault') && <NavLink href={route('admin.vault.index')} icon="fa-vault" label="Vault" routePattern="admin.vault.*" />}
                            </MenuSection>
                        )}

                        {(hasPermission('view_users') || hasPermission('manage_roles') || hasPermission('manage_rooms') || hasPermission('view_logs') || hasPermission('manage_settings')) && (
                            <MenuSection label="System Admin" menuKey="systemAdmin">
                                {hasPermission('view_users') && <NavLink href={route('users.index')} icon="fa-users-cog" label="Users" routePattern="users.*" />}
                                {hasPermission('manage_roles') && <NavLink href={route('roles.index')} icon="fa-user-shield" label="Roles" routePattern="roles.*" />}
                                {hasPermission('manage_rooms') && <NavLink href={route('rooms.index')} icon="fa-door-open" label="Rooms" routePattern="rooms.*" />}
                                {hasPermission('view_logs') && <NavLink href={route('activities.index')} icon="fa-clipboard-list" label="Activity Logs" routePattern="activities.*" />}
                                {hasPermission('manage_settings') && <NavLink href={route('settings.index')} icon="fa-cog" label="Settings" routePattern="settings.*" />}
                            </MenuSection>
                        )}

                        {hasPermission('view_reports') && (
                            <MenuSection label="Insights" menuKey="insights">
                                <NavLink href={route('reports.index')} icon="fa-chart-pie" label="Reports" routePattern="reports.*" />
                            </MenuSection>
                        )}

                        {auth?.user?.role_id === 2 && (
                            <>
                                <div className="al-nav-section-divider"></div>
                                <div className="al-section-label">Instructor</div>
                                <NavLink href={route('teacher.dashboard')} icon="fa-chalkboard-teacher" label="My Classes" routePattern="teacher.dashboard" />
                                <NavLink href={route('assignments.view_submissions')} icon="fa-clipboard-check" label="Marking Hub" routePattern="assignments.*" />
                            </>
                        )}

                        {auth?.user?.role_id === 3 && (
                            <>
                                <div className="al-nav-section-divider"></div>
                                <div className="al-section-label">My Learning</div>
                                <NavLink href={route('student.dashboard.index')} icon="fa-home" label="Academy Home" routePattern="student.dashboard.*" />
                                <NavLink href={route('student.quizzes')} icon="fa-brain" label="My Quizzes" routePattern="student.quizzes" />
                                <NavLink href={route('student.materials.index')} icon="fa-folder-open" label="Resources" routePattern="student.materials.*" />
                            </>
                        )}

                        <div className="al-nav-section-divider"></div>
                        <div className="al-section-label">Account</div>
                        <NavLink href={route('profile.index')} icon="fa-user-cog" label="Account Settings" routePattern="profile.index" />
                    </nav>

                    {/* Sidebar Footer User Mini */}
                    <div className="al-sidebar-user">
                        <div className="al-user-avatar-sm">{userInitial}</div>
                        <div className="al-user-info">
                            <div className="al-user-name-sm">{userName}</div>
                            <div className="al-user-role-sm">{userRole}</div>
                        </div>
                    </div>
                </div>
            </aside>

            {/* ─── MAIN CONTENT ─── */}
            <div className="al-main-wrap">

                {/* Top Navbar */}
                <header className="al-topbar">
                    <div className="al-topbar-inner">
                        {/* Left: Toggle */}
                        <div className="d-flex align-items-center gap-3">
                            <button className="al-toggle-btn" onClick={toggleSidebar}>
                                <i className={`fas ${isSidebarOpen ? 'fa-indent' : 'fa-outdent'}`}></i>
                            </button>
                        </div>

                        {/* Center: Search */}
                        <div className="al-search d-none d-md-flex">
                            <i className="fas fa-search al-search-icon"></i>
                            <input type="text" className="al-search-input" placeholder="ابحث عن طلاب، كورسات، فواتير..." />
                            <kbd className="al-search-kbd">⌘K</kbd>
                        </div>

                        {/* Right: Actions */}
                        <div className="d-flex align-items-center gap-2">
                            {/* Theme Toggle */}
                            <button className="al-theme-btn" onClick={toggleTheme} title="Toggle Theme">
                                <i className={`fas fa-${theme === 'dark' ? 'sun' : 'moon'}`}></i>
                            </button>

                            {/* Notifications */}
                            {showNotificationBell && (
                                <div className="al-notification-container position-relative">
                                    <button className="al-notification-btn" onClick={() => setIsNotificationDropdownOpen(prev => !prev)} title="Notifications">
                                        <i className="fas fa-bell"></i>
                                        {unreadCount > 0 ? (
                                            <span className="al-notification-badge">{unreadCount}</span>
                                        ) : (
                                            <span className="al-notification-dot" />
                                        )}
                                    </button>
                                    <div className={`al-notification-dropdown ${isNotificationDropdownOpen ? 'al-dropdown-show' : ''}`}>
                                        <div className="al-notification-head">
                                            <div className="fw-bold">Notifications</div>
                                            <div className="text-muted small">Latest updates</div>
                                        </div>
                                        <div className="al-notification-actions d-flex justify-content-between align-items-center px-3 py-2 border-bottom">
                                            <div>
                                                <div className="fw-bold">Notifications</div>
                                                <div className="small text-muted">Latest updates</div>
                                            </div>
                                            {notifications.length > 0 && unreadCount > 0 && (
                                                <button type="button" className="al-notification-mark-read btn btn-sm btn-outline-primary" onClick={markAllNotificationsRead}>
                                                    Mark all as read
                                                </button>
                                            )}
                                        </div>
                                        <div className="al-notification-list">
                                            {notifications.length > 0 ? (
                                                notifications.map((notif) => (
                                                    <div key={notif.notification_id} className={`al-notification-item ${notif.is_read ? '' : 'unread'}`}>
                                                        <div className="fw-bold">{notif.title}</div>
                                                        <div className="small text-muted">{notif.message}</div>
                                                        <div className="small text-end text-muted">{new Date(notif.created_at).toLocaleDateString('ar-EG')}</div>
                                                    </div>
                                                ))
                                            ) : (
                                                <div className="al-notification-empty">
                                                    <div className="al-notification-empty-icon">🔔</div>
                                                    No notifications yet.
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Profile */}
                            <div className="al-profile-container">
                                <button className="al-profile-btn" onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}>
                                    <div className="al-profile-text d-none d-md-block">
                                        <div className="al-profile-name">{userName}</div>
                                        <div className="al-profile-role">{userRole}</div>
                                    </div>
                                    <div className="al-avatar">{userInitial}</div>
                                </button>

                                {/* Dropdown */}
                                <div className={`al-dropdown ${isProfileDropdownOpen ? 'al-dropdown-show' : ''}`}>
                                    <div className="al-dropdown-head">
                                        <div className="al-avatar al-avatar-lg">{userInitial}</div>
                                        <div>
                                            <div className="al-dropdown-name">{userName}</div>
                                            <div className="al-dropdown-email">{userEmail}</div>
                                        </div>
                                    </div>
                                    <div className="al-dropdown-body">
                                        <Link href={route('profile.index')} className="al-dropdown-item">
                                            <i className="fas fa-user-circle"></i> My Profile
                                        </Link>
                                        <Link href={route('settings.index')} className="al-dropdown-item">
                                            <i className="fas fa-cog"></i> Settings
                                        </Link>
                                    </div>
                                    <div className="al-dropdown-footer">
                                        <Link href={route('logout')} method="post" as="button"
                                            className="al-dropdown-item al-dropdown-logout w-100 text-start border-0">
                                            <i className="fas fa-sign-out-alt"></i> Secure Logout
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="al-content">
                    <div className="container-fluid px-3 px-md-4 pb-5">
                        {children}
                    </div>
                </main>

                <PremiumFooter />
            </div>

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Cairo:wght@400;600;700;800&display=swap');

                /* ═══════════ ROOT & THEMES ═══════════ */
                :root {
                    --sb-width: 270px;
                    --topbar-h: 68px;
                    --accent: #3b82f6;
                    --accent-dark: #1d4ed8;
                    --accent-glow: rgba(59,130,246,0.35);
                    --transition: all 0.35s cubic-bezier(0.4,0,0.2,1);
                }

                .al-light {
                    --bg: #f1f5fb;
                    --surface: #ffffff;
                    --surface2: #f8fafc;
                    --text: #0f172a;
                    --text-muted: #64748b;
                    --border: rgba(0,0,0,0.06);
                    --sidebar-bg: #0b1628;
                    --topbar-bg: rgba(255,255,255,0.82);
                    --topbar-border: rgba(0,0,0,0.05);
                    --input-bg: rgba(0,0,0,0.04);
                    --dropdown-bg: #ffffff;
                    --dropdown-border: rgba(0,0,0,0.08);
                }
                .al-dark {
                    --bg: #080f1d;
                    --surface: #0f172a;
                    --surface2: #1e293b;
                    --text: #f1f5f9;
                    --text-muted: #94a3b8;
                    --border: rgba(255,255,255,0.05);
                    --sidebar-bg: #060e1e;
                    --topbar-bg: rgba(8,15,29,0.88);
                    --topbar-border: rgba(255,255,255,0.05);
                    --input-bg: rgba(255,255,255,0.04);
                    --dropdown-bg: #1e293b;
                    --dropdown-border: rgba(255,255,255,0.07);
                }

                .al-root {
                    display: flex;
                    min-height: 100vh;
                    background: var(--bg);
                    color: var(--text);
                    font-family: 'Outfit', 'Cairo', sans-serif;
                    overflow-x: hidden;
                }

                /* ═══════════ IMPERSONATION ═══════════ */
                .al-impersonation-bar {
                    position: fixed;
                    top: 0; left: 0; right: 0;
                    height: 44px;
                    background: linear-gradient(90deg, #b91c1c, #dc2626);
                    border-bottom: 1px solid rgba(255,220,0,0.2);
                    z-index: 2100;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 0 24px;
                }
                .al-has-banner { padding-top: 44px; }
                .al-has-banner .al-sidebar, .al-has-banner .al-topbar { top: 44px !important; }
                .al-has-banner .al-sidebar { height: calc(100vh - 44px); }

                .al-pulse-dot {
                    width: 9px; height: 9px;
                    background: #fbbf24;
                    border-radius: 50%;
                    animation: pulse-dot 2s infinite;
                }
                @keyframes pulse-dot {
                    0% { box-shadow: 0 0 0 0 rgba(251,191,36,0.5); }
                    70% { box-shadow: 0 0 0 8px rgba(251,191,36,0); }
                    100% { box-shadow: 0 0 0 0 rgba(251,191,36,0); }
                }

                /* ═══════════ OVERLAY ═══════════ */
                .al-overlay {
                    position: fixed;
                    inset: 0;
                    background: rgba(0,0,0,0.55);
                    backdrop-filter: blur(4px);
                    z-index: 1035;
                }

                /* ═══════════ SIDEBAR ═══════════ */
                .al-sidebar {
                    position: fixed;
                    top: 0; left: 0;
                    width: var(--sb-width);
                    height: 100vh;
                    background: var(--sidebar-bg);
                    z-index: 1040;
                    display: flex;
                    flex-direction: column;
                    transition: var(--transition);
                    overflow: hidden;
                    border-right: 1px solid rgba(59,130,246,0.1);
                }

                .al-sidebar-glow {
                    position: absolute;
                    top: -80px; right: -80px;
                    width: 320px; height: 320px;
                    background: radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%);
                    pointer-events: none;
                }

                .al-sidebar-inner {
                    position: relative;
                    z-index: 1;
                    display: flex;
                    flex-direction: column;
                    height: 100%;
                    overflow: hidden;
                }

                /* Brand */
                .al-brand {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 20px 20px 16px;
                    border-bottom: 1px solid rgba(255,255,255,0.05);
                }

                .al-brand-link { text-decoration: none !important; flex-shrink: 0; }

                .al-brand-ring {
                    width: 44px; height: 44px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, #1d4ed8, #3b82f6);
                    padding: 2px;
                    display: flex; align-items: center; justify-content: center;
                    box-shadow: 0 0 14px rgba(59,130,246,0.5);
                    transition: all 0.3s ease;
                    overflow: hidden;
                }
                .al-brand-ring:hover { box-shadow: 0 0 28px rgba(59,130,246,0.8); transform: scale(1.06); }

                .al-brand-logo {
                    width: 100%; height: 100%;
                    object-fit: contain;
                    border-radius: 50%;
                    background: #060e1e;
                    padding: 2px;
                }

                .al-brand-info {}
                .al-brand-name {
                    font-size: 0.9rem;
                    font-weight: 800;
                    background: linear-gradient(135deg, #93c5fd, #60a5fa);
                    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
                    line-height: 1.2;
                }
                .al-brand-tag { font-size: 0.65rem; color: rgba(255,255,255,0.3); font-weight: 600; text-transform: uppercase; letter-spacing: 1.5px; margin-top: 2px; }

                /* Nav */
                .al-nav {
                    flex: 1;
                    overflow-y: auto;
                    padding: 12px 12px 16px;
                    scrollbar-width: thin;
                    scrollbar-color: rgba(59,130,246,0.25) transparent;
                }

                .al-section-label {
                    font-size: 0.6rem;
                    text-transform: uppercase;
                    letter-spacing: 2px;
                    color: rgba(255,255,255,0.25);
                    font-weight: 900;
                    padding: 16px 12px 6px;
                }

                .al-nav-section-divider {
                    height: 1px;
                    background: rgba(255,255,255,0.04);
                    margin: 6px 4px;
                }

                .al-nav-link {
                    display: flex;
                    align-items: center;
                    gap: 11px;
                    padding: 9px 12px;
                    margin: 2px 0;
                    border-radius: 12px;
                    color: rgba(255,255,255,0.5) !important;
                    text-decoration: none !important;
                    font-size: 0.875rem;
                    font-weight: 600;
                    transition: var(--transition);
                    position: relative;
                    overflow: hidden;
                }

                .al-nav-link:hover {
                    color: rgba(255,255,255,0.9) !important;
                    background: rgba(255,255,255,0.05);
                    transform: translateX(3px);
                }

                .al-nav-active {
                    background: linear-gradient(135deg, rgba(29,78,216,0.7), rgba(59,130,246,0.5)) !important;
                    color: #fff !important;
                    box-shadow: 0 4px 18px rgba(59,130,246,0.25);
                }

                .al-nav-icon {
                    width: 30px;
                    display: flex; align-items: center; justify-content: center;
                    font-size: 0.95rem;
                    flex-shrink: 0;
                }

                .al-nav-indicator {
                    position: absolute;
                    right: 0; top: 50%;
                    transform: translateY(-50%);
                    width: 3px; height: 60%;
                    background: linear-gradient(180deg, #60a5fa, #3b82f6);
                    border-radius: 999px 0 0 999px;
                }

                .al-section-header {
                    display: flex; align-items: center; justify-content: space-between;
                    padding: 8px 12px;
                    font-size: 0.63rem;
                    text-transform: uppercase;
                    letter-spacing: 2px;
                    color: rgba(255,255,255,0.25);
                    font-weight: 900;
                    cursor: pointer;
                    border-radius: 8px;
                    transition: color 0.2s ease;
                    margin-top: 4px;
                    user-select: none;
                }
                .al-section-header:hover { color: rgba(255,255,255,0.5); }

                .al-chevron { font-size: 0.55rem; transition: transform 0.3s ease; }
                .al-chevron-open { transform: rotate(180deg); }

                .al-collapsible { max-height: 0; overflow: hidden; transition: max-height 0.4s cubic-bezier(0.4,0,0.2,1); padding-left: 8px; }
                .al-collapsible-open { max-height: 600px; }

                /* Sidebar User Footer */
                .al-sidebar-user {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 14px 16px;
                    border-top: 1px solid rgba(255,255,255,0.05);
                    background: rgba(0,0,0,0.2);
                }

                .al-user-avatar-sm {
                    width: 34px; height: 34px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, #1d4ed8, #3b82f6);
                    color: #fff;
                    display: flex; align-items: center; justify-content: center;
                    font-weight: 800;
                    font-size: 0.85rem;
                    flex-shrink: 0;
                    border: 2px solid rgba(59,130,246,0.4);
                }

                .al-user-name-sm { font-size: 0.8rem; font-weight: 700; color: rgba(255,255,255,0.8); }
                .al-user-role-sm { font-size: 0.65rem; color: rgba(255,255,255,0.3); font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; }

                /* ═══════════ COLLAPSED STATE ═══════════ */
                .al-sidebar-closed .al-sidebar { transform: translateX(-100%); }
                .al-sidebar-closed .al-main-wrap { margin-left: 0 !important; }
                .al-sidebar-closed .al-topbar { left: 0 !important; }

                /* ═══════════ MAIN WRAP ═══════════ */
                .al-main-wrap {
                    flex: 1;
                    min-width: 0;
                    margin-left: var(--sb-width);
                    display: flex;
                    flex-direction: column;
                    transition: var(--transition);
                }

                /* ═══════════ TOP NAVBAR ═══════════ */
                .al-topbar {
                    position: sticky;
                    top: 0;
                    z-index: 1030;
                    height: var(--topbar-h);
                    background: var(--topbar-bg);
                    backdrop-filter: blur(20px);
                    -webkit-backdrop-filter: blur(20px);
                    border-bottom: 1px solid var(--topbar-border);
                    box-shadow: 0 2px 20px rgba(0,0,0,0.06);
                }

                .al-topbar-inner {
                    height: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 0 20px;
                    gap: 16px;
                }

                .al-toggle-btn {
                    width: 38px; height: 38px;
                    border: 1px solid var(--border);
                    background: var(--input-bg);
                    color: var(--text-muted);
                    border-radius: 10px;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    display: flex; align-items: center; justify-content: center;
                    font-size: 0.95rem;
                }
                .al-toggle-btn:hover {
                    background: rgba(59,130,246,0.1);
                    border-color: rgba(59,130,246,0.3);
                    color: #3b82f6;
                }

                /* Search */
                .al-search {
                    flex: 1;
                    max-width: 380px;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    background: var(--input-bg);
                    border: 1px solid var(--border);
                    border-radius: 12px;
                    padding: 0 14px;
                    height: 40px;
                    transition: all 0.25s ease;
                }
                .al-search:focus-within {
                    border-color: rgba(59,130,246,0.4);
                    box-shadow: 0 0 0 3px rgba(59,130,246,0.1);
                }

                .al-search-icon { color: var(--text-muted); font-size: 0.8rem; flex-shrink: 0; }

                .al-search-input {
                    flex: 1;
                    border: none;
                    background: transparent;
                    outline: none;
                    font-size: 0.85rem;
                    color: var(--text);
                    font-family: 'Cairo', 'Outfit', sans-serif;
                    direction: rtl;
                }
                .al-search-input::placeholder { color: var(--text-muted); }

                .al-search-kbd {
                    font-size: 0.65rem;
                    background: var(--border);
                    color: var(--text-muted);
                    border: 1px solid var(--border);
                    border-radius: 5px;
                    padding: 2px 6px;
                    font-family: monospace;
                    flex-shrink: 0;
                }

                /* Theme Button */
                .al-theme-btn {
                    width: 38px; height: 38px;
                    border-radius: 10px;
                    border: 1px solid var(--border);
                    background: var(--input-bg);
                    color: var(--text-muted);
                    cursor: pointer;
                    transition: all 0.2s ease;
                    display: flex; align-items: center; justify-content: center;
                    font-size: 0.95rem;
                }
                .al-theme-btn:hover {
                    background: rgba(245,158,11,0.1);
                    border-color: rgba(245,158,11,0.3);
                    color: #f59e0b;
                }
                .al-dark .al-theme-btn:hover { color: #fbbf24; }

                .al-notification-container {
                    position: relative;
                }
                .al-notification-btn {
                    width: 38px; height: 38px;
                    border-radius: 12px;
                    border: 1px solid var(--border);
                    background: var(--input-bg);
                    color: var(--text-muted);
                    cursor: pointer;
                    transition: all 0.2s ease;
                    display: flex; align-items: center; justify-content: center;
                    position: relative;
                    font-size: 0.9rem;
                }
                .al-notification-btn:hover {
                    background: rgba(59,130,246,0.12);
                    color: #2563eb;
                }
                .al-notification-badge {
                    position: absolute;
                    top: 4px;
                    right: 4px;
                    width: 18px;
                    height: 18px;
                    border-radius: 50%;
                    background: #ef4444;
                    color: #fff;
                    font-size: 0.65rem;
                    font-weight: 700;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border: 1px solid var(--dropdown-bg);
                }
                .al-notification-dot {
                    position: absolute;
                    top: 9px;
                    right: 9px;
                    width: 8px;
                    height: 8px;
                    border-radius: 50%;
                    background: #3b82f6;
                    border: 1px solid var(--dropdown-bg);
                }
                .al-notification-dropdown {
                    position: absolute;
                    top: calc(100% + 10px);
                    right: 0;
                    width: 320px;
                    background: var(--dropdown-bg);
                    border: 1px solid var(--dropdown-border);
                    border-radius: 18px;
                    box-shadow: 0 20px 60px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.04);
                    overflow: hidden;
                    transform: translateY(8px) scale(0.97);
                    opacity: 0;
                    visibility: hidden;
                    transition: all 0.25s cubic-bezier(0.16,1,0.3,1);
                    z-index: 1080;
                    min-height: 170px;
                    max-height: 320px;
                    display: flex;
                    flex-direction: column;
                }
                .al-notification-dropdown.al-dropdown-show {
                    transform: translateY(0) scale(1);
                    opacity: 1;
                    visibility: visible;
                }
                .al-notification-head {
                    padding: 16px 16px 8px;
                    border-bottom: 1px solid var(--dropdown-border);
                }
                .al-notification-list {
                    overflow-y: auto;
                    flex: 1;
                }
                .al-notification-actions {
                    background: var(--dropdown-bg);
                }
                .al-notification-mark-read {
                    font-size: 0.75rem;
                    padding: 0.35rem 0.75rem;
                    border-radius: 999px;
                    border: 1px solid rgba(59,130,246,0.35);
                    color: #2563eb;
                    background: transparent;
                    cursor: pointer;
                }
                .al-notification-mark-read:hover {
                    background: rgba(59,130,246,0.08);
                }
                .al-notification-item {
                    padding: 12px 16px;
                    border-bottom: 1px solid var(--dropdown-border);
                    transition: background 0.2s ease;
                }
                .al-notification-item:hover {
                    background: var(--input-bg);
                }
                .al-notification-item.unread {
                    background: rgba(59,130,246,0.08);
                }
                .al-notification-item .fw-bold {
                    font-size: 0.86rem;
                    margin-bottom: 4px;
                }
                .al-notification-item .small {
                    font-size: 0.75rem;
                }
                .al-notification-empty {
                    padding: 24px;
                    text-align: center;
                    color: var(--text-muted);
                    font-size: 0.9rem;
                }

                /* Profile */
                .al-profile-btn {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    background: none;
                    border: none;
                    cursor: pointer;
                    padding: 4px;
                    border-radius: 50px;
                    transition: background 0.2s ease;
                }
                .al-profile-btn:hover { background: var(--input-bg); }

                .al-profile-text { text-align: right; }
                .al-profile-name { font-size: 0.82rem; font-weight: 700; color: var(--text); line-height: 1.2; }
                .al-profile-role { font-size: 0.65rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600; }

                .al-avatar {
                    width: 36px; height: 36px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, #1d4ed8, #3b82f6);
                    color: #fff;
                    display: flex; align-items: center; justify-content: center;
                    font-weight: 800;
                    font-size: 0.9rem;
                    border: 2px solid rgba(59,130,246,0.4);
                    flex-shrink: 0;
                }

                .al-avatar-lg { width: 44px; height: 44px; font-size: 1.1rem; flex-shrink: 0; }

                /* Dropdown */
                .al-dropdown {
                    position: absolute;
                    top: calc(100% + 12px);
                    right: 0;
                    width: 260px;
                    background: var(--dropdown-bg);
                    border: 1px solid var(--dropdown-border);
                    border-radius: 18px;
                    box-shadow: 0 20px 60px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.04);
                    overflow: hidden;
                    transform: translateY(8px) scale(0.97);
                    opacity: 0;
                    visibility: hidden;
                    transition: all 0.25s cubic-bezier(0.16,1,0.3,1);
                    z-index: 1080;
                }
                .al-dropdown-show { transform: translateY(0) scale(1); opacity: 1; visibility: visible; }

                .al-dropdown-head {
                    display: flex; align-items: center; gap: 12px;
                    padding: 16px;
                    border-bottom: 1px solid var(--dropdown-border);
                }
                .al-dropdown-name { font-size: 0.9rem; font-weight: 700; color: var(--text); }
                .al-dropdown-email { font-size: 0.75rem; color: var(--text-muted); }

                .al-dropdown-body, .al-dropdown-footer { padding: 8px; }
                .al-dropdown-footer { border-top: 1px solid var(--dropdown-border); }

                .al-dropdown-item {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 10px 12px;
                    border-radius: 10px;
                    font-size: 0.875rem;
                    font-weight: 600;
                    color: var(--text);
                    text-decoration: none !important;
                    transition: all 0.2s ease;
                    cursor: pointer;
                    background: none;
                }
                .al-dropdown-item:hover { background: var(--input-bg); color: #3b82f6; }
                .al-dropdown-item i { width: 18px; color: var(--text-muted); font-size: 0.85rem; }
                .al-dropdown-logout { color: #ef4444 !important; }
                .al-dropdown-logout:hover { background: rgba(239,68,68,0.06) !important; }
                .al-dropdown-logout i { color: #ef4444 !important; }

                /* ═══════════ CONTENT ═══════════ */
                .al-content {
                    flex: 1;
                    padding-top: 28px;
                }

                /* ═══════════ RESPONSIVE ═══════════ */
                @media (max-width: 991.98px) {
                    .al-sidebar { transform: translateX(-100%); }
                    .al-sidebar-open .al-sidebar { transform: translateX(0); }
                    .al-main-wrap { margin-left: 0 !important; }
                    .al-topbar { left: 0 !important; }
                }
            `}</style>
        </div>
    );
}
