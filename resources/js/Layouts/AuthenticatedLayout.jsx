import React, { useState, useEffect } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import axios from 'axios';
import PremiumFooter from '@/Components/PremiumFooter';
import FlashMessages from '@/Components/FlashMessages';

export default function AuthenticatedLayout({ children }) {
    const { auth, global_settings } = usePage().props;
    
    // Permission dynamic helper
    const hasPermission = (permission) => {
        const userRole = auth?.user?.role?.toLowerCase();
        // Super-admins/Admins/FullAdmins get all
        if (auth?.user?.isAdminFull || userRole === 'super-admin' || userRole === 'admin') {
            return true;
        }
        // Guest role never gets special permissions unless explicitly in array
        if (userRole === 'guest') {
            return Array.isArray(auth?.user?.permissions) && auth.user.permissions.includes(permission);
        }
        // Check explicit permissions array
        return Array.isArray(auth?.user?.permissions) && auth.user.permissions.includes(permission);
    };

    // Sidebar State Persistence
    const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('sidebar-open');
            if (saved !== null) return saved === 'true';
            return window.innerWidth > 991; 
        }
        return true;
    });

    useEffect(() => {
        if (typeof window !== 'undefined') {
            localStorage.setItem('sidebar-open', isSidebarOpen);
        }
    }, [isSidebarOpen]);

    // Close sidebar on mobile when route changes
    useEffect(() => {
        if (typeof window !== 'undefined' && window.innerWidth <= 991) {
            setIsSidebarOpen(false);
        }
    }, [usePage().url]);

    // Menu Sections Persistence
    const [openMenus, setOpenMenus] = useState(() => {
        const saved = localStorage.getItem('sidebar-menus');
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch (e) {
                return {};
            }
        }
        return {
            academyCore: true,
            academicOps: false,
            financial: false,
            systemAdmin: false,
            insights: false,
            instructor: true,
            student: true
        };
    });

    useEffect(() => {
        localStorage.setItem('sidebar-menus', JSON.stringify(openMenus));
    }, [openMenus]);

    const siteName = global_settings?.site_name || 'ICT Academy';
    const siteLogo = global_settings?.site_logo || '/img/ictlogo1.png';
    const siteFont = global_settings?.site_font || 'Outfit, Cairo, sans-serif';

    const primaryColor = global_settings?.primary_color || '#0d6efd';
    const buttonHoverColor = global_settings?.button_hover_color || '#0b5ed7';
    
    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
    const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

    // Theme Management
    const [theme, setTheme] = useState(localStorage.getItem('app-theme') || 'light');
    useEffect(() => {
        document.documentElement.setAttribute('data-bs-theme', theme);
        localStorage.setItem('app-theme', theme);
    }, [theme]);
    const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

    // Click outside dropdown
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (!e.target.closest('.profile-dropdown-container')) setIsProfileDropdownOpen(false);
        };
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [showResults, setShowResults] = useState(false);

    // Auto-expand on URL change
    useEffect(() => {
        const activeSections = {
            academyCore: route().current('courses.*') || route().current('subcourses.*') || route().current('students.*') || route().current('teachers.*') || route().current('groups.*'),
            academicOps: route().current('schedules.*') || route().current('assignments.*') || route().current('quiz.attempts.*') || route().current('ratings.*') || route().current('waiting-groups.*') || route().current('bookings.*'),
            financial: route().current('invoices.*') || route().current('salaries.*') || route().current('expenses.*') || route().current('admin.vault.*'),
            systemAdmin: route().current('settings.*') || route().current('users.*') || route().current('pending.students') || route().current('roles.*') || route().current('rooms.*') || route().current('activities.*'),
            insights: route().current('reports.*'),
            instructor: route().current('teacher.*') || route().current('teacher.certificates.*'),
            student: route().current('student.*')
        };
        
        setOpenMenus(prev => {
            const next = { ...prev };
            Object.keys(activeSections).forEach(key => { if (activeSections[key]) next[key] = true; });
            return next;
        });
    }, [usePage().url]);

    const toggleMenu = (menu) => setOpenMenus(prev => ({ ...prev, [menu]: !prev[menu] }));

    return (
        <div className={`premium-lms-v3 ${theme === 'dark' ? 'dark-theme' : 'light-theme'} ${isSidebarOpen ? 'layout-expanded' : 'layout-collapsed'} ${auth?.is_impersonating ? 'has-impersonation-banner' : ''}`}>
            <FlashMessages />
            
            {auth?.is_impersonating && (
                <div className="impersonation-banner-fixed shadow-lg d-flex align-items-center justify-content-between px-4">
                    <div className="d-flex align-items-center gap-3">
                        <div className="pulse-indicator"></div>
                        <span className="fw-bold text-white small">
                            <i className="fas fa-user-secret me-2"></i>
                            إنت الآن تتصفح كـ <span className="text-warning">{auth?.user?.name || auth?.user?.username}</span>
                        </span>
                    </div>
                    <Link 
                        href={route('impersonate.stop')} 
                        method="post" 
                        as="button" 
                        className="btn btn-xs btn-warning rounded-pill px-3 py-1 fw-bold transition-all hover-scale"
                    >
                        <i className="fas fa-power-off me-2"></i> Stop Impersonation
                    </Link>
                </div>
            )}
            
            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div 
                    className="sidebar-overlay d-lg-none" 
                    onClick={() => setIsSidebarOpen(false)}
                    style={{
                        position: 'fixed',
                        top: 0, left: 0, right: 0, bottom: 0,
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        zIndex: 1035,
                        backdropFilter: 'blur(3px)'
                    }}
                ></div>
            )}
            
            <aside className="main-sidebar-v3 shadow-lg">
                <div className="sidebar-blur-bg"></div>
                <div className="sidebar-content-v3">
                    <div className="sidebar-brand-v3 py-4 text-center">
                        <Link href="/" className="d-inline-block p-1 bg-white rounded-circle shadow-sm overflow-hidden" style={{ width: '70px', height: '70px' }}>
                            <img src={siteLogo} alt="Logo" className="w-100 h-100 object-contain" />
                        </Link>
                        <h5 className="mt-3 fs-6 fw-bold text-white opacity-90 text-uppercase tracking-widest">{siteName}</h5>
                    </div>

                    <nav className="sidebar-nav-v3 mt-2 px-3 custom-scrollbar">
                        {hasPermission('view_dashboard') && (
                            <>
                                <div className="nav-section-label">General</div>
                                <Link href={route('dashboard')} className={`nav-link-v3 ${route().current('dashboard') ? 'active' : ''}`}>
                                    <i className="fas fa-th-large"></i> <span>Overview</span>
                                </Link>
                            </>
                        )}

                        {/* Academy Core */}
                        {(hasPermission('view_courses') || hasPermission('view_students') || hasPermission('view_teachers')) && (
                            <>
                                <div className="nav-section-divider"></div>
                                <div className="nav-section-label d-flex justify-content-between cursor-pointer" onClick={() => toggleMenu('academyCore')}>
                                    Academy Core <i className={`fas fa-chevron-down ${openMenus['academyCore'] ? 'rotate-180' : ''}`}></i>
                                </div>
                                <div className={`collapsible-nav ${openMenus['academyCore'] ? 'open' : ''}`}>
                                    {hasPermission('view_courses') && <Link href={route('courses.index')} className={`nav-link-v3 ${route().current('courses.*') ? 'active' : ''}`}><i className="fas fa-book"></i> <span>Courses</span></Link>}
                                    {hasPermission('view_courses') && <Link href={route('subcourses.index')} className={`nav-link-v3 ${route().current('subcourses.*') ? 'active' : ''}`}><i className="fas fa-list-ol"></i> <span>Sub-Courses</span></Link>}
                                    {hasPermission('view_students') && <Link href={route('students.index')} className={`nav-link-v3 ${route().current('students.*') ? 'active' : ''}`}><i className="fas fa-user-graduate"></i> <span>Student Hub</span></Link>}
                                    {hasPermission('view_teachers') && <Link href={route('teachers.index')} className={`nav-link-v3 ${route().current('teachers.*') ? 'active' : ''}`}><i className="fas fa-chalkboard-teacher"></i> <span>Instructors</span></Link>}
                                    {hasPermission('manage_groups') && <Link href={route('groups.index')} className={`nav-link-v3 ${route().current('groups.*') ? 'active' : ''}`}><i className="fas fa-users"></i> <span>Study Groups</span></Link>}
                                </div>
                            </>
                        )}

                        {/* Academic Ops */}
                        {(hasPermission('manage_schedules') || hasPermission('view_assignments')) && (
                            <>
                                <div className="nav-section-divider"></div>
                                <div className="nav-section-label d-flex justify-content-between cursor-pointer" onClick={() => toggleMenu('academicOps')}>
                                    Academic Ops <i className={`fas fa-chevron-down ${openMenus['academicOps'] ? 'rotate-180' : ''}`}></i>
                                </div>
                                <div className={`collapsible-nav ${openMenus['academicOps'] ? 'open' : ''}`}>
                                    {hasPermission('manage_schedules') && <Link href={route('schedules.index')} className={`nav-link-v3 ${route().current('schedules.*') ? 'active' : ''}`}><i className="fas fa-calendar-alt"></i> <span>Timetable</span></Link>}
                                    {hasPermission('view_assignments') && <Link href={route('assignments.index')} className={`nav-link-v3 ${route().current('assignments.*') ? 'active' : ''}`}><i className="fas fa-file-signature"></i> <span>Assignments</span></Link>}
                                </div>
                            </>
                        )}

                        {/* Financials - SECURE */}
                        {(hasPermission('view_financials') || hasPermission('view_vault')) && (
                            <>
                                <div className="nav-section-divider"></div>
                                <div className="nav-section-label d-flex justify-content-between cursor-pointer" onClick={() => toggleMenu('financial')}>
                                    Financials <i className={`fas fa-chevron-down ${openMenus['financial'] ? 'rotate-180' : ''}`}></i>
                                </div>
                                <div className={`collapsible-nav ${openMenus['financial'] ? 'open' : ''}`}>
                                    {hasPermission('view_invoices') && <Link href={route('invoices.index')} className={`nav-link-v3 ${route().current('invoices.*') ? 'active' : ''}`}><i className="fas fa-file-invoice-dollar"></i> <span>Billing</span></Link>}
                                    {hasPermission('view_salaries') && <Link href={route('salaries.index')} className={`nav-link-v3 ${route().current('salaries.*') ? 'active' : ''}`}><i className="fas fa-coins"></i> <span>Salaries</span></Link>}
                                    {hasPermission('view_expenses') && <Link href={route('expenses.index')} className={`nav-link-v3 ${route().current('expenses.*') ? 'active' : ''}`}><i className="fas fa-money-bill-wave"></i> <span>Expenses</span></Link>}
                                    {hasPermission('view_vault') && <Link href={route('admin.vault.index')} className={`nav-link-v3 ${route().current('admin.vault.*') ? 'active' : ''}`}><i className="fas fa-vault"></i> <span>Vault</span></Link>}
                                </div>
                            </>
                        )}

                        {/* System Admin */}
                        {(hasPermission('view_users') || hasPermission('manage_roles') || hasPermission('manage_rooms') || hasPermission('view_logs') || hasPermission('manage_settings')) && (
                            <>
                                <div className="nav-section-divider"></div>
                                <div className="nav-section-label d-flex justify-content-between cursor-pointer" onClick={() => toggleMenu('systemAdmin')}>
                                    System Admin <i className={`fas fa-chevron-down ${openMenus['systemAdmin'] ? 'rotate-180' : ''}`}></i>
                                </div>
                                <div className={`collapsible-nav ${openMenus['systemAdmin'] ? 'open' : ''}`}>
                                    {hasPermission('view_users') && <Link href={route('users.index')} className={`nav-link-v3 ${route().current('users.*') ? 'active' : ''}`}><i className="fas fa-users-cog"></i> <span>Users</span></Link>}
                                    {hasPermission('manage_roles') && <Link href={route('roles.index')} className={`nav-link-v3 ${route().current('roles.*') ? 'active' : ''}`}><i className="fas fa-user-shield"></i> <span>Roles</span></Link>}
                                    {hasPermission('manage_rooms') && <Link href={route('rooms.index')} className={`nav-link-v3 ${route().current('rooms.*') ? 'active' : ''}`}><i className="fas fa-door-open"></i> <span>Rooms</span></Link>}
                                    {hasPermission('view_logs') && <Link href={route('activities.index')} className={`nav-link-v3 ${route().current('activities.*') ? 'active' : ''}`}><i className="fas fa-clipboard-list"></i> <span>Activity Logs</span></Link>}
                                    {hasPermission('manage_settings') && <Link href={route('settings.index')} className={`nav-link-v3 ${route().current('settings.*') ? 'active' : ''}`}><i className="fas fa-cog"></i> <span>Settings</span></Link>}
                                </div>
                            </>
                        )}

                        {/* Insights */}
                        {hasPermission('view_reports') && (
                            <>
                                <div className="nav-section-divider"></div>
                                <div className="nav-section-label d-flex justify-content-between cursor-pointer" onClick={() => toggleMenu('insights')}>
                                    Insights <i className={`fas fa-chevron-down ${openMenus['insights'] ? 'rotate-180' : ''}`}></i>
                                </div>
                                <div className={`collapsible-nav ${openMenus['insights'] ? 'open' : ''}`}>
                                    <Link href={route('reports.index')} className={`nav-link-v3 ${route().current('reports.*') ? 'active' : ''}`}><i className="fas fa-chart-pie"></i> <span>Reports</span></Link>
                                </div>
                            </>
                        )}

                        {/* Teacher Section */}
                        {auth?.user?.role_id === 2 && (
                            <>
                                <div className="nav-section-divider"></div>
                                <div className="nav-section-label">Instructor</div>
                                <Link href={route('teacher.dashboard')} className={`nav-link-v3 ${route().current('teacher.dashboard') ? 'active' : ''}`}><i className="fas fa-chalkboard-teacher"></i> <span>My Classes</span></Link>
                                <Link href={route('assignments.view_submissions')} className={`nav-link-v3 ${route().current('assignments.*') ? 'active' : ''}`}><i className="fas fa-clipboard-check"></i> <span>Marking Hub</span></Link>
                            </>
                        )}

                        {/* Student Section */}
                        {auth?.user?.role_id === 3 && (
                            <>
                                <div className="nav-section-divider"></div>
                                <div className="nav-section-label">My Learning</div>
                                <Link href={route('student.dashboard.index')} className={`nav-link-v3 ${route().current('student.dashboard.*') ? 'active' : ''}`}><i className="fas fa-home"></i> <span>Academy Home</span></Link>
                                <Link href={route('student.quizzes')} className={`nav-link-v3 ${route().current('student.quizzes') ? 'active' : ''}`}><i className="fas fa-brain"></i> <span>My Quizzes</span></Link>
                                <Link href={route('student.materials.index')} className={`nav-link-v3 ${route().current('student.materials.*') ? 'active' : ''}`}><i className="fas fa-folder-open"></i> <span>Resources</span></Link>
                            </>
                        )}

                        <div className="nav-section-divider"></div>
                        <div className="nav-section-label">Account</div>
                        <Link href={route('profile.index')} className={`nav-link-v3 ${route().current('profile.index') ? 'active' : ''}`}><i className="fas fa-user-cog"></i> <span>Account Settings</span></Link>
                    </nav>
                </div>
            </aside>

            <div className="content-container-v3">
                <header className="top-navbar-v3 glass-navbar shadow-sm sticky-top">
                    <div className="container-fluid h-100 d-flex align-items-center justify-content-between px-4">
                        <div className="d-flex align-items-center">
                            <button className="navbar-toggle-btn me-3" onClick={toggleSidebar}><i className={`fas ${isSidebarOpen ? 'fa-align-right' : 'fa-align-left'}`}></i></button>
                        </div>

                        <div className="d-flex align-items-center gap-3">
                            <div className="search-box-v3 d-none d-md-flex">
                                <i className="fas fa-search text-muted opacity-50"></i>
                                <input type="text" placeholder="Search students, invoices, or courses..." className="text-main" />
                            </div>
                        </div>

                        <div className="d-flex align-items-center gap-2 gap-md-3">
                            <button onClick={toggleTheme} className="theme-toggle shadow-sm hover-glow">
                                <i className={`fas fa-${theme === 'dark' ? 'sun text-warning' : 'moon text-indigo'} fs-5 transition-all`}></i>
                            </button>

                            <div className="profile-dropdown-container position-relative">
                                <div className="profile-btn-v3 hover-bg-soft transition-all" onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}>
                                    <div className="d-none d-md-block text-end me-2">
                                        <div className="fw-bold fs-7 text-main">{auth.user?.username || 'User'}</div>
                                        <div className="tiny fw-bold text-muted text-uppercase">{auth.user?.role?.role_name || 'Staff'}</div>
                                    </div>
                                    <div className="avatar bg-primary text-white d-flex align-items-center justify-content-center shadow-sm">
                                        <span className="fw-bold">{auth.user?.username?.charAt(0)?.toUpperCase() || 'U'}</span>
                                    </div>
                                </div>

                                <div className={`premium-dropdown shadow-premium ${isProfileDropdownOpen ? 'show' : ''}`}>
                                    <div className="p-3 border-bottom border-theme">
                                        <div className="fw-bold text-main">{auth.user?.username || 'User'}</div>
                                        <div className="tiny text-muted">{auth.user?.email}</div>
                                    </div>
                                    <div className="p-2">
                                        <Link href={route('profile.index')} className="dropdown-item hover-bg-soft">
                                            <i className="fas fa-user-circle me-2 text-primary"></i> My Profile
                                        </Link>
                                        <Link href={route('settings.index')} className="dropdown-item hover-bg-soft">
                                            <i className="fas fa-cog me-2 text-secondary"></i> Settings
                                        </Link>
                                    </div>
                                    <div className="p-2 border-top border-theme">
                                        <Link href={route('logout')} method="post" as="button" className="dropdown-item text-danger hover-bg-soft w-100 text-start">
                                            <i className="fas fa-sign-out-alt me-2"></i> Secure Logout
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                <main className="main-content-v3">
                    <div className="container-fluid px-4 pb-5">{children}</div>
                </main>
                <PremiumFooter />
            </div>

            <style>{`
                :root { --app-primary-color: ${primaryColor}; --sidebar-v3-width: 280px; --glass-navbar-height: 70px; --glass-blur: 15px; --accent-gradient: linear-gradient(135deg, ${primaryColor} 0%, #0b5ed7 100%); }
                .light-theme { --bg-main: #f4f7fe; --sidebar-bg: #111827; --nav-bg: rgba(255, 255, 255, 0.8); --text-main: #1e293b; --border-color: rgba(0, 0, 0, 0.05); }
                .dark-theme { --bg-main: #0b1120; --sidebar-bg: #0f172a; --nav-bg: rgba(15, 23, 42, 0.8); --text-main: #f8fafc; --border-color: rgba(255, 255, 255, 0.05); }
                .premium-lms-v3 { background: var(--bg-main); color: var(--text-main); min-height: 100vh; font-family: Outfit, Cairo, sans-serif; display: flex; max-width: 100vw; overflow-x: hidden; }
                .main-sidebar-v3 { width: var(--sidebar-v3-width); height: 100vh; position: fixed; left: 0; top: 0; z-index: 1040; background: var(--sidebar-bg); color: #fff; transition: all 0.4s ease; overflow: hidden; }
                .sidebar-blur-bg { position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: radial-gradient(circle at top left, rgba(59, 130, 246, 0.15), transparent 70%); }
                .sidebar-content-v3 { position: relative; height: 100%; display: flex; flex-direction: column; z-index: 2; }
                .sidebar-nav-v3 { flex: 1; overflow-y: auto; padding-bottom: 2rem; }
                .nav-link-v3 { display: flex; align-items: center; padding: 0.8rem 1.25rem; margin: 0.2rem 0; color: rgba(255, 255, 255, 0.6); text-decoration: none !important; border-radius: 12px; transition: all 0.3s ease; font-size: 0.9rem; }
                .nav-link-v3 i { width: 32px; font-size: 1.1rem; opacity: 0.7; }
                .nav-link-v3:hover { color: #fff; background: rgba(255, 255, 255, 0.05); transform: translateX(5px); }
                .nav-link-v3.active { background: var(--accent-gradient); color: #fff; box-shadow: 0 4px 15px rgba(59, 130, 246, 0.3); }
                .nav-section-label { font-size: 0.65rem; text-transform: uppercase; letter-spacing: 1.5px; color: rgba(255, 255, 255, 0.3); font-weight: 800; padding: 1.5rem 1.25rem 0.5rem; }
                .nav-section-divider { height: 1px; background: rgba(255, 255, 255, 0.05); margin: 0.5rem 1.25rem; }
                .collapsible-nav { max-height: 0; transition: max-height 0.4s ease-in-out; overflow: hidden; padding-left: 0.5rem; }
                .collapsible-nav.open { max-height: 800px; }
                .content-container-v3 { flex: 1; min-width: 0; margin-left: var(--sidebar-v3-width); transition: all 0.4s ease; }
                .layout-collapsed .main-sidebar-v3 { transform: translateX(-100%); }
                .layout-collapsed .content-container-v3 { margin-left: 0; }
                .top-navbar-v3 { position: fixed; top: 0; right: 0; left: var(--sidebar-v3-width); height: var(--glass-navbar-height); background: var(--nav-bg); backdrop-filter: blur(15px); border-bottom: 1px solid var(--border-color); z-index: 1030; transition: all 0.4s ease; }
                .layout-collapsed .top-navbar-v3 { left: 0; }
                .navbar-toggle-btn { width: 40px; height: 40px; border: none; background: rgba(13, 110, 253, 0.1); color: var(--app-primary-color); border-radius: 10px; }
                .search-box-v3 { background: rgba(0, 0, 0, 0.05); padding: 0.5rem 1.25rem; border-radius: 50px; width: 300px; display: flex; align-items: center; gap: 10px; }
                .search-box-v3 input { border: none; background: transparent; width: 100%; outline: none; }
                .profile-btn-v3 { display: flex; align-items: center; cursor: pointer; padding: 5px; border-radius: 50px; }
                .profile-btn-v3 .avatar { width: 38px; height: 38px; border-radius: 50%; border: 2px solid #fff; }
                .premium-dropdown { position: absolute; top: calc(100% + 15px); right: 0; background: #fff; border-radius: 15px; min-width: 240px; padding: 10px; border: 1px solid var(--border-color); transform: translateY(10px); opacity: 0; visibility: hidden; transition: all 0.3s ease; z-index: 1080; }
                .premium-dropdown.show { transform: translateY(0); opacity: 1; visibility: visible; }
                .dropdown-item { padding: 10px 15px; border-radius: 10px; text-decoration: none !important; color: inherit; display: block; }
                .theme-toggle { width: 40px; height: 40px; border-radius: 12px; border: none; background: #fff; display: flex; align-items: center; justify-content: center; color: #64748b; }
                .rotate-180 { transform: rotate(180deg); }
                .cursor-pointer { cursor: pointer; }
                .main-content-v3 { padding-top: calc(var(--glass-navbar-height) + 1.5rem); padding-bottom: 2rem; }
                @media (max-width: 991.98px) { .main-sidebar-v3 { transform: translateX(-100%); } .content-container-v3 { margin-left: 0 !important; width: 100%; } .layout-expanded .main-sidebar-v3 { transform: translateX(0); } .top-navbar-v3 { left: 0; } }
                .has-impersonation-banner { padding-top: 40px; }
                .impersonation-banner-fixed {
                    background: linear-gradient(90deg, #dc3545 0%, #a71d2a 100%);
                    z-index: 2000;
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    height: 40px;
                    border-bottom: 2px solid rgba(255,215,0,0.3);
                }
                .has-impersonation-banner .main-sidebar-v3 { top: 40px; height: calc(100vh - 40px); }
                .has-impersonation-banner .top-navbar-v3 { top: 40px !important; }
                
                .pulse-indicator {
                    width: 10px;
                    height: 10px;
                    background: #ffc107;
                    border-radius: 50%;
                    box-shadow: 0 0 0 rgba(255, 193, 7, 0.4);
                    animation: pulse 2s infinite;
                }
                @keyframes pulse {
                    0% { box-shadow: 0 0 0 0 rgba(255, 193, 7, 0.4); }
                    70% { box-shadow: 0 0 0 10px rgba(255, 193, 7, 0); }
                    100% { box-shadow: 0 0 0 0 rgba(255, 193, 7, 0); }
                }
                .btn-xs { padding: 0.25rem 0.5rem; font-size: 0.75rem; }
                .hover-scale:hover { transform: scale(1.05); }
                .layout-expanded .impersonation-banner-global, .layout-collapsed .impersonation-banner-global {
                    transition: all 0.4s ease;
                }
                /* Adjust navbar sticky top when banner is present */
                .impersonation-banner-global + aside + .content-container-v3 .top-navbar-v3,
                .impersonation-banner-global ~ .content-container-v3 .top-navbar-v3 {
                    top: 0; /* Keep it at top if sticky banner is used differently, but here they are siblings or layout-affected */
                }
                /* If banner is inside content-container-v3, it would be easier. Let's move it. */
            `}</style>
        </div>
    );
}
